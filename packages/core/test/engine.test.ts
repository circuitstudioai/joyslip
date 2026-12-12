import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createProfileState,transition,type State} from '../src/engine.ts';
import type {Hobby} from '../src/index.ts';

const library:Hobby[]=Array.from({length:8},(_,i)=>({id:`hobby-${i}`,title:`Quiet shapes ${i}`,family:'make',tags:['drawing'],cost_tier:'free',first_session_minutes:20,min_kid_age_band:'0-2',adult_led_with_kids:false,flags:[],safety_note:'',starter_kit:['Paper','Pencil','A comfortable spot'],why_templates:['A little drawing, fitted to {minutes} minutes.'],first_session:'Draw three shapes.',ten_minutes:'Draw one shape.'}));
const clock='2026-12-06T12:00:00.000Z';
async function call(state:State,name:string,args:unknown={}) {return transition(state,name,args,library,clock);}

test('first card is stable; three swaps allowed and fourth has no mutation',async()=>{
 let s=createProfileState();
 let result=await call(s,'get_card');s=result.state;
 assert.deepEqual((await call(s,'get_card')).value,result.value);
 const ids=[s.cards[0]!.hobby_id];
 for(let i=0;i<3;i++){result=await call(s,'swap');s=result.state;ids.push(s.cards[0]!.hobby_id);}
 assert.equal(new Set(ids).size,4);
 result=await call(s,'swap');assert.equal(result.code,'swap_limit');assert.deepEqual(result.state,s);
});
test('notes need explicit consent; unknown fields and conversation text are rejected',async()=>{
 let s=createProfileState();
 assert.equal((await call(s,'save_note',{text:'A quiet window'})).code,'confirm_required');
 assert.equal((await call(s,'save_note',{text:'A quiet window',user_confirmed:true,transcript:'private'})).code,'invalid_input');
 const r=await call(s,'save_note',{text:'A quiet window',user_confirmed:true});s=r.state;
 assert.equal(s.notes.length,1);
 assert.equal((await call(s,'save_note',{text:'a'.repeat(281),user_confirmed:true})).code,'invalid_input');
 const wrong=await call(s,'delete_note',{id:'another-note'});assert.equal(wrong.code,'not_found');assert.deepEqual(wrong.state,s);
});
test('rest has no numeric score; shelf has no counters',async()=>{
 let s=(await call(createProfileState(),'get_card')).state;
 s=(await call(s,'checkin',{outcome:'none'})).state;
 assert.equal(s.cards[0]!.status,'rest');assert.equal(s.cards[0]!.outcome,'none');
 const r=await call(s,'get_shelf');assert.ok(Array.isArray(r.value));
 assert.equal('score' in s.cards[0]!,false);
});
test('deletion needs confirmation and removes all state',async()=>{
 let s=(await call(createProfileState(),'get_card')).state;
 s=(await call(s,'save_note',{text:'A quiet window',user_confirmed:true})).state;
 assert.equal((await call(s,'delete_all')).code,'confirm_required');
 const deleted=(await call(s,'delete_all',{confirm:true})).state;
 assert.deepEqual(deleted,createProfileState());
});
test('two independent states never share notes or cards and transition is immutable',async()=>{
 const a=createProfileState(),b=createProfileState();
 const updated=await call(a,'save_note',{text:'Only account A',user_confirmed:true});
 assert.equal(updated.state.notes.length,1);assert.equal(a.notes.length,0);assert.equal(b.notes.length,0);
 assert.deepEqual((await call(b,'export')).value,b);
});
test('terminal card cannot be swapped or checked in twice',async()=>{
 const s=(await call((await call(createProfileState(),'get_card')).state,'checkin',{outcome:'loved'})).state;
 assert.equal((await call(s,'swap')).code,'invalid_state');
 assert.equal((await call(s,'checkin',{outcome:'fine'})).code,'invalid_state');
});

test('note ids are not reused after deletion',async()=>{
 let s=(await call(createProfileState(),'save_note',{text:'First fixture',user_confirmed:true})).state;
 const first=s.notes[0]!.id;s=(await call(s,'delete_note',{id:first})).state;
 s=(await call(s,'save_note',{text:'Second fixture',user_confirmed:true})).state;
 assert.notEqual(s.notes[0]!.id,first);
});

test('an old check-in updates its own card rather than the next period',async()=>{
 let s=(await call(createProfileState(),'get_card')).state;const old=s.cards[0]!.id;
 s=(await transition(s,'get_card',{},library,'2026-12-14T12:00:00Z')).state;
 const r=await transition(s,'checkin',{outcome:'none',card_id:old},library,'2026-12-14T12:00:00Z');
 assert.equal(r.code,'ok');assert.equal(r.state.cards[0]!.status,'rest');assert.equal(r.state.cards[1]!.status,'dealt');
});

test('a rest choice preserves the Season step and shrinks the next booking to ten minutes',async()=>{
 const custom=library.map(h=>({...h,season:['Second step','Third step','Fourth step'] as [string,string,string]}));
 let s=(await transition(createProfileState(),'get_card',{},custom,clock)).state;
 s=(await transition(s,'checkin',{outcome:'none'},custom,clock)).state;
 s=(await transition(s,'choose_next',{choice:'same'},custom,clock)).state;
 s=(await transition(s,'get_card',{},custom,'2026-12-14T12:00:00Z')).state;
 const next=s.cards.at(-1)!;assert.equal(next.season_week,1);assert.equal(next.variant,'ten_minutes');
 s=(await transition(s,'accept',{slot_start:'2026-12-14T13:00:00Z'},custom,'2026-12-14T12:00:00Z')).state;
 assert.equal(s.cards.at(-1)?.slot_end,'2026-12-14T13:10:00.000Z');
});
