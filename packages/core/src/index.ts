import {z} from 'zod';

export const families = ['make','move','outdoors','music','brain','calm','social','play'] as const;
export const ageBands = ['none','0-2','3-5','6-9','10-12','13+'] as const;
const timezone = z.string().max(80).refine(value => {try {new Intl.DateTimeFormat('en',{timeZone:value});return true;}catch{return false;}},'Unknown timezone');
export const profileSchema = z.strictObject({
 nickname:z.string().trim().max(40).nullable().default(null),
 timezone:timezone.default('UTC'),household:z.enum(['solo','kids']).default('solo'),
 kid_age_bands:z.array(z.enum(ageBands)).max(6).default([]),
 budget:z.enum(['free','low','flex']).default('low'),
 window:z.strictObject({part_of_day:z.enum(['early_morning','nap_time','after_bedtime','weekend','varies']),weekday:z.number().int().min(0).max(6),minutes:z.union([z.literal(20),z.literal(45),z.literal(90)])}).default({part_of_day:'weekend',weekday:6,minutes:45}),
 interests:z.array(z.string().regex(/^[a-z][a-z0-9-]*$/).max(60)).max(3).default([]),
 quiet_start:z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/).default('21:00'),quiet_end:z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/).default('08:00'),
 card_day:z.number().int().min(0).max(6).default(6),card_time:z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/).default('18:00')
}).refine(p=>p.quiet_start!==p.quiet_end,'Quiet hours must have different start and end times').refine(p => !(p.kid_age_bands.includes('none') && p.kid_age_bands.length>1),'No kids is exclusive');
export type Profile = z.infer<typeof profileSchema>;

export const hobbySchema = z.strictObject({
 id:z.string().regex(/^[a-z][a-z0-9-]*$/).max(60),title:z.string().min(1).max(40),family:z.enum(families),
 tags:z.array(z.string().regex(/^[a-z][a-z0-9-]*$/).max(40)).min(1).max(12),
 cost_tier:z.enum(['free','low','medium']),first_session_minutes:z.number().int().min(1).max(90),
 min_kid_age_band:z.enum(['0-2','3-5','6-9','10-12','13+','adult-only']),adult_led_with_kids:z.boolean(),
 flags:z.array(z.enum(['needs_outdoors','heat','blades','water','small_parts'])),safety_note:z.string().max(500),
 starter_kit:z.tuple([z.string().min(1),z.string().min(1),z.string().min(1)]),
 why_templates:z.array(z.string().min(1).max(160)).min(1).max(5),
 season:z.tuple([z.string().min(1),z.string().min(1),z.string().min(1)]).optional(),
 first_session:z.string().min(1).max(1500),ten_minutes:z.string().min(1).max(600)
}).refine(h => !(h.adult_led_with_kids || h.flags.some(f => ['heat','blades','water','small_parts'].includes(f))) || h.safety_note.trim().length>0,'Safety note required');
export type Hobby = z.infer<typeof hobbySchema>;
export interface History {hobby_id:string;family:Hobby['family'];period_start:string;outcome:'loved'|'fine'|'none'|null;}
export interface RankInput {profileId:string;periodStart:string;profile:Profile;history:History[];never:string[];}
export type Relaxation = 'recent'|'cost'|'minutes';
const costRank = {free:0,low:1,medium:2,flex:2};

async function tieBreak(profileId:string,period:string,hobby:string):Promise<bigint>{
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(`${profileId}|${period}|${hobby}`));
 return new DataView(digest).getBigUint64(0,false);
}
/** Pure selection: all time and identity inputs are explicit. Never relax safety or never-show filters. */
export async function rankHobbies(library:readonly Hobby[],input:RankInput){
 const {profile,history}=input;
 const recent=[...history].sort((a,b)=>b.period_start.localeCompare(a.period_start));
 const periods=[...new Set(recent.map(h=>h.period_start))].slice(0,8);
 const recentIds=new Set(recent.filter(h=>periods.includes(h.period_start)).map(h=>h.hobby_id));
 const interests=library.filter(h=>profile.interests.includes(h.id));
 const interestTags=new Set(interests.flatMap(h=>h.tags));
 const lovedTags=new Set(library.filter(h=>history.some(p=>p.hobby_id===h.id&&p.outcome==='loved')).flatMap(h=>h.tags));
 const bands=profile.kid_age_bands.filter(b=>b!=='none');
 const youngest=bands.length?Math.min(...bands.map(b=>ageBands.indexOf(b))):null;
 const safe=library.filter(h=>!input.never.includes(h.id) && (youngest===null || (h.min_kid_age_band!=='adult-only' && ageBands.indexOf(h.min_kid_age_band)<=youngest)));
 let candidates:Hobby[]=[];
 const relaxed:Relaxation[]=[];
 for(let level=0;level<4;level++){
   candidates=safe.filter(h=>(level>=1 || !recentIds.has(h.id)) && costRank[h.cost_tier]<=Math.min(2,costRank[profile.budget]+(level>=2?1:0)) && h.first_session_minutes<=profile.window.minutes+(level>=3?15:0));
   if(candidates.length)break;
   const next=(['recent','cost','minutes'] as const)[level];
   if(next)relaxed.push(next);
 }
 const ranked=await Promise.all(candidates.map(async hobby=>({hobby,relaxed:[...relaxed],score:
  (profile.interests.includes(hobby.id)?3:0)+Math.min(6,hobby.tags.filter(t=>interestTags.has(t)).length*2)+
  (recent[0]?.family!==hobby.family?1:0)+(hobby.first_session_minutes<=profile.window.minutes*.8?1:0)+
  Math.min(3,hobby.tags.filter(t=>lovedTags.has(t)).length),tie:await tieBreak(input.profileId,input.periodStart,hobby.id)})));
 ranked.sort((a,b)=>b.score-a.score || (a.tie<b.tie?-1:a.tie>b.tie?1:a.hobby.id.localeCompare(b.hobby.id)));
 return ranked.map(({tie:_,...result})=>result);
}
