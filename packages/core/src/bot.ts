import {createProfileState,transition,type State} from './engine.ts';
import {families,type Hobby} from './index.ts';
import {copy as c} from './copy.generated.ts';
import {cardMessage,message} from './messages.ts';
export type BotReply={text:string;buttons:{id:string;label:string}[];document?:{name:string;content:string}};
const reply=(text:string,buttons:BotReply['buttons']=[]):BotReply=>({text,buttons});
/** This router sees one message at a time. Raw text is never retained in state. */
export async function handleBot(previous:State,text:string,library:readonly Hobby[],now:string,owner:string):Promise<{state:State;replies:BotReply[]}>{
 let state=structuredClone(previous);
 const invoke=async(tool:string,input:unknown={})=>{const r=await transition(state,tool,input,library,now,owner);state=r.state;return r;};
 const card=()=>{const current=[...state.cards].sort((a,b)=>b.period_start.localeCompare(a.period_start))[0];const hobby=library.find(h=>h.id===current?.hobby_id);return current&&hobby?cardMessage(current,hobby):message(c.no_match);};
 const done=(...replies:BotReply[])=>{const last=replies.at(-1);if(last?.buttons.length)state.bot.pending=last.buttons.map(b=>b.id);return {state,replies};};
 if(/^\d{1,2}$/.test(text)){const chosen=state.bot.pending?.[Number(text)-1];if(chosen)text=chosen;}
 const tiles=()=>reply(c.q1,[...families.map(f=>({id:`interest:${library.find(h=>h.family===f)!.id}`,label:c[f]})),{id:'interest:next',label:c.next}]);
 const words:Record<string,string>={"i'm in":'accept','swap it':'swap','not this week':'not_this_week','loved it':'checkin:loved','it was fine':'checkin:fine',"didn't happen":'checkin:none','same card':'choose:same','fresh card':'choose:fresh'};
 if(/^\/pause [124]$/.test(text))text='pause:'+text.slice(7);
 const word=words[text.trim().toLowerCase()];if(word)text=state.bot.pending?.find(id=>id===word||id.startsWith(word+':'))??word;
 if(text==='/start'){state.bot={consented:false,stage:'consent',pending:[]};return done(reply(c.consent,[{id:'consent',label:c.consent_button}]));}
 if(text==='/stop'){await invoke('set_nudges',{enabled:false});state.bot.stage=null;return done(reply(c.paused));}
 if(text==='/delete'){state.bot.stage='delete';return done(reply(c.delete_body,[{id:'delete:confirm',label:c.delete_all},{id:'cancel',label:c.cancel}]));}
 if(text==='delete:confirm'&&state.bot.stage==='delete'){state=createProfileState();return done(reply(c.deleted));}
 if(text==='/export')return done({text:c.export,buttons:[],document:{name:'joyslip-export.json',content:JSON.stringify(state,null,2)}});
 if(text==='/saved'){const text=state.notes.map(n=>`${n.id}: ${n.text}`).join('\n');return done(text.length>600?{text:c.notes,buttons:[],document:{name:'joyslip-notes.json',content:JSON.stringify(state.notes,null,2)}}:reply(text||c.no_notes));}
 if(text==='/forget'){state.bot.stage='forget';return done(reply(c.notes,state.notes.slice(0,8).map(n=>({id:`forget:${n.id}`,label:n.id})).concat([{id:'cancel',label:c.cancel}])));}
 if(text.startsWith('forget:')&&state.bot.stage==='forget'){await invoke('delete_note',{id:text.slice(7)});state.bot.stage=null;return done(reply(c.note_deleted));}
 if(text==='cancel'){state.bot.stage=null;return done(reply(c.got_it));}
 if(!state.bot.consented){if(text!=='consent')return done(reply(c.consent,[{id:'consent',label:c.consent_button}]));state.bot.consented=true;if(state.cards.length){state.bot.stage='nudges';return done(card(),reply(c.q4,[{id:'nudges:yes',label:c.weekly_yes},{id:'nudges:no',label:c.not_now}]));}state.bot.stage='interests';return done(tiles());}
 if(state.bot.stage==='interests'){
   if(text==='interest:next'){state.bot.stage='minutes';return done(reply(c.q2,[20,45,90].map(m=>({id:`minutes:${m}`,label:`${m} ${c.minutes}`}))));}
   const id=text.startsWith('interest:')?text.slice(9):null;
   if(id&&library.some(h=>h.id===id)){
     const current=state.profile.interests;
     if(current.includes(id))state.profile.interests=current.filter(h=>h!==id);
     else if(current.length<3)state.profile.interests.push(id);
   }
   return done(tiles());
 }
 if(state.bot.stage==='minutes'&&/^minutes:(20|45|90)$/.test(text)){state.profile.window.minutes=Number(text.slice(8)) as 20|45|90;state.bot.stage='household';return done(reply(c.household,[{id:'household:solo',label:c.solo},{id:'household:kids',label:c.kids}]));}
 if(state.bot.stage==='household'&&/^household:(solo|kids)$/.test(text)){
   state.profile.household=text.slice(10) as 'solo'|'kids';
   if(state.profile.household==='kids'){state.bot.stage='age';return done(reply(c.age_prompt,['0-2','3-5','6-9','10-12','13+'].map(b=>({id:`age:${b}`,label:b}))));}
   state.profile.kid_age_bands=[];state.bot.stage='budget';return done(reply(c.budget,[{id:'budget:free',label:c.free},{id:'budget:low',label:c.low},{id:'budget:flex',label:c.flex}]));
 }
 if(state.bot.stage==='age'&&['0-2','3-5','6-9','10-12','13+'].includes(text.slice(4))&&text.startsWith('age:')){state.profile.kid_age_bands=[text.slice(4) as State['profile']['kid_age_bands'][number]];state.bot.stage='budget';return done(reply(c.budget,[{id:'budget:free',label:c.free},{id:'budget:low',label:c.low},{id:'budget:flex',label:c.flex}]));}
 if(state.bot.stage==='budget'&&/^budget:(free|low|flex)$/.test(text)){state.profile.budget=text.slice(7) as 'free'|'low'|'flex';state.bot.stage='nudges';await invoke('get_card');return done(card(),reply(c.q4,[{id:'nudges:yes',label:c.weekly_yes},{id:'nudges:no',label:c.not_now}]));}
 if(text==='nudges:yes'||text==='nudges:no'){await invoke('set_nudges',{enabled:text==='nudges:yes'});state.bot.stage=null;return done(reply(c.got_it));}
 if(text==='/pause'||text==='choose:pause')return done(reply(c.pause_description,[1,2,4].map(weeks=>({id:`pause:${weeks}`,label:`${weeks} ${c.pause_week}`}))));
 if(/^pause:(1|2|4)$/.test(text)){await invoke('choose_next',{choice:'pause',weeks:Number(text.slice(6))});return done(reply(c.paused));}
 if(text==='/resume'){await invoke('choose_next',{choice:'resume'});return done(reply(c.got_it));}
 if(text==='/shelf'){const text=state.cards.map(item=>`${item.period_start}: ${item.status==='rest'?c.rest_stamp:library.find(h=>h.id===item.hobby_id)?.title??''}`).join('\n');return done(text.length>600?{text:c.shelf,buttons:[],document:{name:'joyslip-shelf.json',content:JSON.stringify(state.cards,null,2)}}:reply(text||c.empty_shelf));}
 if(text==='/card'){await invoke('get_card');return done(card());}
 const direct=text.match(/^(accept|swap|not_this_week)(?::(\d{4}-\d{2}-\d{2}))?$/);
 const action=direct?.[1],cardId=direct?.[2];
 if(action){
   const r=await invoke(action,cardId?{card_id:cardId}:{});
   if(r.code!=='ok')return done(reply(r.code==='swap_limit'?c.swap_limit:c.invalid));
   if(action==='swap')return done(card());
   const actedCard=state.cards.find(item=>item.id===(cardId??state.cards.at(-1)?.id));
   const suffix=actedCard?':'+actedCard.id:'';
   return done(reply(action==='accept'?c.accepted:c.rest_reply,action==='accept'?[{id:'checkin:loved'+suffix,label:c.loved},{id:'checkin:fine'+suffix,label:c.fine},{id:'checkin:none'+suffix,label:c.none}]:[{id:'choose:same',label:c.same},{id:'choose:fresh',label:c.fresh},{id:'choose:pause',label:c.pause}]));
 }
 const check=text.match(/^checkin:(loved|fine|none)(?::(\d{4}-\d{2}-\d{2}))?$/);
 if(check){const r=await invoke('checkin',{outcome:check[1],...(check[2]?{card_id:check[2]}:{})});if(r.code!=='ok')return done(reply(c.invalid));return done(reply(check[1]==='none'?c.rest_reply:check[1]==='loved'?c.loved_reply:c.fine_reply,[{id:'choose:same',label:c.same},{id:'choose:fresh',label:c.fresh},{id:'choose:pause',label:c.pause}]));}
 if(text==='choose:same'||text==='choose:fresh'){await invoke('choose_next',{choice:text.slice(7)});return done(reply(c.got_it));}
 // Only a deliberate /save command persists free text. Ordinary chat is discarded.
 if(text.startsWith('/save ')){const r=await invoke('save_note',{text:text.slice(6),user_confirmed:true});return done(reply(r.code==='ok'?c.saved:c.invalid));}
 return done(reply(c.help));
}
