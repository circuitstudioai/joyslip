import {copy} from './copy.generated.ts';
import type {Card} from './engine.ts';
import type {Hobby} from './index.ts';
export interface Message {kind:'card'|'reminder'|'checkin'|'reply'|'followup'|'info';text:string;plain_text:string;buttons:{id:string;label:string}[];card_id:string|null;}
export function message(text:string,buttons:Message['buttons']=[],kind:Message['kind']='reply',cardId:string|null=null):Message{
 const plain_text=text+(buttons.length?'\nReply '+buttons.map((b,i)=>`${i+1} for ${b.label}`).join(', '):'');
 if(text.length>600||buttons.length>3||buttons.some(b=>b.label.length>20))throw new Error('Message contract exceeded');
 return {kind,text,plain_text,buttons,card_id:cardId};
}
export const cardButtons=[{id:'accept',label:copy.accept},{id:'swap',label:copy.swap},{id:'not_this_week',label:copy.rest}];
export function cardMessage(card:Card,hobby:Hobby):Message{
 const why=hobby.why_templates[0]!.replaceAll('{interest}',hobby.tags[0]??hobby.family).replaceAll('{minutes}',String(card.variant==='ten_minutes'?10:hobby.first_session_minutes));
 return message(`${hobby.title}\n${card.variant==='ten_minutes'?10:hobby.first_session_minutes} min · ${hobby.cost_tier==='free'?'No cost':'A little'}\n${why}\n${new Date(card.suggested_slot).toISOString().slice(0,16).replace('T',' ')} UTC`,cardButtons.map(b=>({...b,id:`${b.id}:${card.id}`})),'card',card.id);
}
export function checkinMessage(card:Card,hobby:Hobby){return message(copy.checkin.replace('{hobby}',hobby.title),[{id:`checkin:loved:${card.id}`,label:copy.loved},{id:`checkin:fine:${card.id}`,label:copy.fine},{id:`checkin:none:${card.id}`,label:copy.none}],'checkin',card.id);}
