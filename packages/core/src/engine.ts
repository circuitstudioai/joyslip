import {z} from 'zod';
import {profileSchema,rankHobbies,type Hobby,type Profile} from './index.ts';
import {localDate,atLocal,shiftDay,nextPeriodEnd,quiet,suggestedSlot} from './time.ts';
import {message,cardMessage,checkinMessage,type Message} from './messages.ts';
import {copy} from './copy.generated.ts';

export interface Card {id:string;dealt_at:string;suggested_slot:string;period_start:string;period_end:string;hobby_id:string;status:'dealt'|'planned'|'done'|'rest';outcome:'loved'|'fine'|'none'|null;swap_count:number;swapped:string[];season_week:number;variant:'standard'|'ten_minutes';relaxed:string[];slot_start:string|null;slot_end:string|null;reminder:boolean;}
export interface State {note_sequence:number;bot:{consented:boolean;stage:string|null;pending:string[]};profile:Profile;cards:Card[];notes:{id:string;text:string}[];never:string[];paused_until:string|null;next:'same'|'fresh'|null;nudges:{enabled:boolean;consented_at:string|null};outbox:{id:string;card_id:string;kind:'card'|'reminder'|'checkin'|'followup';sent_at:string}[];}
export function createProfileState():State{return {note_sequence:0,bot:{consented:false,stage:null,pending:[]},profile:profileSchema.parse({}),cards:[],notes:[],never:[],paused_until:null,next:null,nudges:{enabled:false,consented_at:null},outbox:[]};}
const empty=z.strictObject({});
const id=z.string().min(1).max(100);
const date=z.iso.datetime({offset:true});
const schemas={
 get_card:empty,save_profile:profileSchema,get_tiles:empty,accept:z.strictObject({card_id:id.optional(),slot_start:date.optional(),reminder:z.boolean().default(false)}),swap:z.strictObject({card_id:id.optional()}),not_this_week:z.strictObject({card_id:id.optional()}),
 get_ics:empty,health:empty,share_stats:empty,due:empty,ack:z.strictObject({id}),set_nudges:z.strictObject({enabled:z.boolean()}),
 checkin:z.strictObject({outcome:z.enum(['loved','fine','none']),card_id:id.optional()}),get_shelf:empty,
 save_note:z.strictObject({text:z.string().trim().min(1).max(280),user_confirmed:z.literal(true)}),
 delete_note:z.strictObject({id}),delete_all:z.strictObject({confirm:z.literal(true)}),export:empty,list_saved:empty,
 never_show:z.strictObject({hobby_id:id}),start_now:z.strictObject({card_id:id.optional()}),
 set_slot:z.strictObject({card_id:id.optional(),slot_start:date,reminder:z.boolean().default(false)}),
 choose_next:z.strictObject({choice:z.enum(['same','fresh','pause','resume']),weeks:z.union([z.literal(1),z.literal(2),z.literal(4)]).optional()})
};
export type ToolName=keyof typeof schemas;
export const toolSchemas=schemas;
export interface Result {state:State;code:string;value?:unknown;}

/** Domain transition only. The adapter binds the profile identity and atomically stores the returned state. */
export async function transition(previous:State,tool:string,input:unknown,library:readonly Hobby[],now:string,profileId='local'):Promise<Result>{
 const schema=schemas[tool as ToolName];
 if(!schema)return {state:previous,code:'unknown_tool'};
 const parsed=schema.safeParse(input);
 if(!parsed.success){
   const a=input as Record<string,unknown>|null;
   const confirmationMissing=(tool==='save_note'&&a?.user_confirmed!==true)||(tool==='delete_all'&&a?.confirm!==true);
   return {state:previous,code:confirmationMissing?'confirm_required':'invalid_input'};
 }
 if(!Number.isFinite(Date.parse(now)))return {state:previous,code:'invalid_clock'};
 const s=structuredClone(previous),today=localDate(now,s.profile.timezone);
 const args=parsed.data as Record<string,unknown>;
 const current=(c:Card)=>c.period_start<=today&&Date.parse(now)<Date.parse(atLocal(c.period_end,s.profile.card_time,s.profile.timezone));
 let card=args.card_id?s.cards.find(c=>c.id===args.card_id):s.cards.find(current);
 const ok=(value?:unknown):Result=>({state:s,code:'ok',...(value===undefined?{}:{value})});
 const stop=(code:string):Result=>({state:previous,code});
 const hobby=(hobbyId:string)=>library.find(h=>h.id===hobbyId);
 switch(tool){
 case 'health':return ok({version:'0.0.0',library_size:library.length,mode:'template',content_status:'draft'});
 case 'share_stats':return ok({cards:s.cards.length,tries:s.cards.filter(c=>c.status==='done').length});
 case 'set_nudges':s.nudges={enabled:args.enabled as boolean,consented_at:args.enabled?now:null};return ok();
 case 'due':{
   if(!s.nudges.enabled||(s.paused_until&&Date.parse(s.paused_until)>Date.parse(now))||quiet(now,s.profile.timezone,s.profile.quiet_start,s.profile.quiet_end))return ok([]);
   const dayIndex=(new Date(`${today}T12:00:00Z`).getUTCDay()+6)%7;
   const firstDue=dayIndex===s.profile.card_day&&Date.parse(now)>=Date.parse(atLocal(today,s.profile.card_time,s.profile.timezone));
   if(!card&&(s.cards.length>0||firstDue)){
     const result=await transition(s,'get_card',{},library,now,profileId);
     if(result.code==='ok')return transition(result.state,'due',{},library,now,profileId);
     if(!['between_cards','no_match'].includes(result.code))return result;
   }
   const items:{id:string;message:Message}[]=[];
   for(const scheduledCard of s.cards){
     const currentCard=scheduledCard;
     const sent=s.outbox.filter(o=>o.card_id===currentCard.id);
     if(sent.length>=4)continue;
     const h=hobby(currentCard.hobby_id);if(!h)continue;
     const cardItems:{id:string;message:Message}[]=[];
     const add=(kind:State['outbox'][number]['kind'],dueAt:string,maxLate:number,msg:Message)=>{
       const lateness=Date.parse(now)-Date.parse(dueAt),id=`${kind}:${currentCard.id}`;
       if(lateness>=0&&lateness<=maxLate&&!sent.some(o=>o.id===id))cardItems.push({id,message:msg});
     };
     if(Date.parse(now)<Date.parse(atLocal(currentCard.period_end,s.profile.card_time,s.profile.timezone)))add('card',atLocal(currentCard.period_start,s.profile.card_time,s.profile.timezone),Infinity,cardMessage(currentCard,h));
     if(!['done','rest'].includes(currentCard.status)){
       if(currentCard.reminder&&currentCard.slot_start)add('reminder',new Date(Date.parse(currentCard.slot_start)-30*60_000).toISOString(),2*3600_000,message(copy.reminder.replace('{hobby}',h.title),[],'reminder',currentCard.id));
       const checkAt=currentCard.slot_end?new Date(Date.parse(currentCard.slot_end)+2*3600_000).toISOString():atLocal(shiftDay(currentCard.period_start,4),'19:00',s.profile.timezone);
       add('checkin',checkAt,7*86400_000,checkinMessage(currentCard,h));
       const checkSent=sent.find(o=>o.kind==='checkin');
       if(checkSent)add('followup',new Date(Date.parse(checkSent.sent_at)+86400_000).toISOString(),7*86400_000,message(copy.followup,[{id:'choose:same',label:copy.same},{id:'choose:fresh',label:copy.fresh},{id:`checkin:none:${currentCard.id}`,label:copy.rest}],'followup',currentCard.id));
     }
     items.push(...cardItems.slice(0,4-sent.length));
   }
   return ok(items.slice(0,4));
 }
 case 'ack':{
   if(s.outbox.some(o=>o.id===args.id))return ok();
   const due=await transition(s,'due',{},library,now,profileId);
   const item=(due.value as {id:string;message:Message}[]|undefined)?.find(i=>i.id===args.id);
   if(!item?.message.card_id)return stop('not_found');
   const next=due.state;
   next.outbox.push({id:item.id,card_id:item.message.card_id,kind:item.message.kind as State['outbox'][number]['kind'],sent_at:now});return {state:next,code:'ok'};
 }
 case 'get_ics':{
   if(!card?.slot_start||!card.slot_end)return stop('invalid_state');
   const h=hobby(card.hobby_id);if(!h)return stop('not_found');
   const stamp=(value:string)=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
   const title=h.title.replace(/[\r\n]/g,' ').replaceAll('\\','\\\\').replaceAll(';','\\;').replaceAll(',','\\,');
   return ok(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Joyslip//EN','BEGIN:VEVENT',`UID:${card.id}@joyslip.local`,`DTSTAMP:${stamp(now)}`,`DTSTART:${stamp(card.slot_start)}`,`DTEND:${stamp(card.slot_end)}`,`SUMMARY:${title}`,'END:VEVENT','END:VCALENDAR',''].join('\r\n'));
 }
 case 'get_tiles':return ok([...new Set(library.map(h=>h.family))].map(f=>library.find(h=>h.family===f)!));
 case 'save_profile':s.profile=parsed.data as Profile;return ok(s.profile);
 case 'get_card':{
   if(card)return ok(card);
   if(s.paused_until&&Date.parse(s.paused_until)>Date.parse(now))return stop('paused');
   const history=s.cards.flatMap(c=>[c.hobby_id,...c.swapped].flatMap(id=>{const h=hobby(id);return h?[{hobby_id:id,family:h.family,period_start:c.period_start,outcome:id===c.hobby_id?c.outcome:null}]:[];}));
   const last=[...s.cards].sort((a,b)=>b.period_start.localeCompare(a.period_start))[0];
   let dealDay=today;
   if(last){
     dealDay=last.period_end;
     while(shiftDay(dealDay,7)<=today)dealDay=shiftDay(dealDay,7);
     if(dealDay>today||Date.parse(now)<Date.parse(atLocal(dealDay,s.profile.card_time,s.profile.timezone)))return stop('between_cards');
   }
   const ranked=await rankHobbies(library,{profileId,periodStart:dealDay,profile:s.profile,history,never:[...s.never,...(last&&s.next==='fresh'?[last.hobby_id]:[])]});
   const safeRepeat=last&&s.next==='same'?await rankHobbies(library.filter(h=>h.id===last.hobby_id),{profileId,periodStart:today,profile:s.profile,history:[],never:s.never}):[];
   const candidateRepeat=safeRepeat[0]?.hobby;
   const repeated=candidateRepeat&&(!candidateRepeat.season||!last||last.status==='rest'||last.season_week<4)?candidateRepeat:undefined;
   const selected=repeated??ranked[0]?.hobby;
   if(!selected)return stop('no_match');
   card={id:dealDay,dealt_at:now,suggested_slot:suggestedSlot(s.profile,now),period_start:dealDay,period_end:last?shiftDay(dealDay,7):nextPeriodEnd(dealDay,s.profile.card_day),hobby_id:selected.id,status:'dealt',outcome:null,swap_count:0,swapped:[],season_week:repeated?.season&&last?(last.outcome==='loved'?Math.min(4,last.season_week+1):last.season_week):1,variant:last?.status==='rest'?'ten_minutes':'standard',relaxed:repeated?[]:ranked[0]!.relaxed,slot_start:null,slot_end:null,reminder:false};
   s.cards.push(card);s.next=null;return ok(card);
 }
 case 'swap':{
   if(!card||card.status!=='dealt'||!current(card))return stop('invalid_state');
   if(card.swap_count>=3)return stop('swap_limit');
   const excluded=[...s.never,...card.swapped,card.hobby_id];
   const history=s.cards.flatMap(c=>{const h=hobby(c.hobby_id);return h?[{hobby_id:c.hobby_id,family:h.family,period_start:c.period_start,outcome:c.outcome}]:[];});
   const ranked=await rankHobbies(library,{profileId,periodStart:card.period_start,profile:s.profile,history,never:excluded});
   if(!ranked[0])return stop('no_match');
   card.swapped.push(card.hobby_id);card.hobby_id=ranked[0].hobby.id;card.relaxed=ranked[0].relaxed;card.swap_count++;return ok(card);
 }
 case 'checkin':{
   if(!card||Date.parse(now)>Date.parse(card.period_end+'T23:59:59Z')+7*86400_000||['done','rest'].includes(card.status))return stop('invalid_state');
   card.outcome=args.outcome as Card['outcome'];card.status=args.outcome==='none'?'rest':'done';return ok(card);
 }
 case 'not_this_week':if(!card||!current(card)||['done','rest'].includes(card.status))return stop('invalid_state');card.status='rest';card.outcome='none';return ok(card);
 case 'accept':case 'set_slot':case 'start_now':{
   if(!card||!current(card)||['done','rest'].includes(card.status))return stop('invalid_state');
   const h=hobby(card.hobby_id);if(!h)return stop('not_found');
   const start=tool==='start_now'?now:(args.slot_start as string|undefined)??suggestedSlot(s.profile,now);
   if(Date.parse(start)<Date.parse(now)-60_000||Date.parse(start)>Date.parse(now)+31*86400_000)return stop('invalid_input');
   card.status='planned';card.slot_start=start;
   card.slot_end=new Date(Date.parse(start)+(tool==='start_now'||card.variant==='ten_minutes'?10:h.first_session_minutes)*60_000).toISOString();
   card.reminder=tool!=='start_now'&&Boolean(args.reminder);if(tool==='start_now')card.variant='ten_minutes';return ok(card);
 }
 case 'choose_next':{
   const choice=args.choice;
   if(choice==='pause'){if(!args.weeks)return stop('invalid_input');s.paused_until=new Date(Date.parse(now)+(args.weeks as number)*7*86400_000).toISOString();}
   else if(choice==='resume')s.paused_until=null;
   else s.next=choice as 'same'|'fresh';return ok();
 }
 case 'never_show':if(!hobby(args.hobby_id as string))return stop('not_found');if(!s.never.includes(args.hobby_id as string))s.never.push(args.hobby_id as string);return ok();
 case 'get_shelf':return ok(s.cards.map(c=>({period_start:c.period_start,hobby_id:c.hobby_id,status:c.status})));
 case 'save_note':{
   // The adapter transaction may retry; derive the id from existing state rather than random data.
   if(s.notes.length>=100)return stop('note_limit');
   const number=(s.note_sequence??0)+1;s.note_sequence=number;
   s.notes.push({id:`note-${number}`,text:args.text as string});return ok(s.notes.at(-1));
 }
 case 'delete_note':if(!s.notes.some(n=>n.id===args.id))return stop('not_found');s.notes=s.notes.filter(n=>n.id!==args.id);return ok();
 case 'export':case 'list_saved':return ok(structuredClone(s));
 case 'delete_all':return {state:createProfileState(),code:'ok'};
 default:return stop('unknown_tool');
 }
}
