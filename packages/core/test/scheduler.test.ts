import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createProfileState,transition,type State} from '../src/engine.ts';
import {library} from '../src/library.generated.ts';
import type {Message} from '../src/messages.ts';
const start='2026-12-06T18:00:00.000Z';
const run=(s:State,tool:string,args:unknown={},now=start)=>transition(s,tool,args,library,now,'fixture');
type Due={id:string;message:Message}[];

test('no scheduled messages without consent or while paused',async()=>{
 let s=(await run(createProfileState(),'get_card')).state;
 assert.deepEqual((await run(s,'due')).value,[]);
 s=(await run(s,'set_nudges',{enabled:true})).state;
 s=(await run(s,'choose_next',{choice:'pause',weeks:1})).state;
 assert.deepEqual((await run(s,'due')).value,[]);
});
test('repeated ticks return stable ids until ack; duplicate ack has no effect',async()=>{
 let s=(await run(createProfileState(),'set_nudges',{enabled:true})).state;
 let r=await run(s,'due');s=r.state;const due=r.value as Due;
 assert.equal(due.length,1);assert.equal(due[0]!.message.kind,'card');
 assert.deepEqual((await run(s,'due')).value,due);
 s=(await run(s,'ack',{id:due[0]!.id})).state;
 assert.deepEqual((await run(s,'due')).value,[]);
 assert.deepEqual((await run(s,'ack',{id:due[0]!.id})).state,s);
});
test('quiet hours use the profile timezone, including daylight saving',async()=>{
 let s=(await run(createProfileState(),'save_profile',{timezone:'America/Toronto'})).state;
 s=(await run(s,'set_nudges',{enabled:true})).state;
 s=(await run(s,'get_card',{},'2026-12-06T23:00:00Z')).state;
 assert.deepEqual((await run(s,'due',{},'2026-12-07T03:00:00Z')).value,[]);
 assert.equal(((await run(s,'due',{},'2026-12-07T13:00:00Z')).value as Due)[0]?.message.kind,'card');
});
test('four-message cap: card, reminder, checkin, one followup and then quiet',async()=>{
 let s=(await run(createProfileState(),'set_nudges',{enabled:true})).state;
 s=(await run(s,'get_card')).state;
 async function ackAll(now:string){const r=await run(s,'due',{},now);s=r.state;const items=r.value as Due;for(const item of items)s=(await run(s,'ack',{id:item.id},now)).state;return items;}
 await ackAll(start);
 s=(await run(s,'accept',{slot_start:'2026-12-07T12:00:00Z',reminder:true})).state;
 assert.equal((await ackAll('2026-12-07T11:30:00Z'))[0]?.message.kind,'reminder');
 assert.equal((await ackAll('2026-12-07T14:20:00Z'))[0]?.message.kind,'checkin');
 assert.equal((await ackAll('2026-12-08T14:20:00Z'))[0]?.message.kind,'followup');
 assert.deepEqual(await ackAll('2026-12-09T14:20:00Z'),[]);assert.equal(s.outbox.length,4);
});
test('stopping messages suppresses pending items immediately',async()=>{
 let s=(await run(createProfileState(),'set_nudges',{enabled:true})).state;
 s=(await run(s,'get_card')).state;
 s=(await run(s,'set_nudges',{enabled:false})).state;
 assert.deepEqual((await run(s,'due')).value,[]);
});
test('calendar export contains UTC dates and an escaped title',async()=>{
 let s=(await run(createProfileState(),'get_card')).state;
 s=(await run(s,'accept',{slot_start:'2026-12-07T12:00:00Z'})).state;
 const text=(await run(s,'get_ics')).value as string;
 assert.ok(text.includes('DTSTART:20261207T120000Z\r\n'));assert.ok(text.endsWith('END:VCALENDAR\r\n'));
});

test('after downtime a Monday tick deals the scheduled Sunday period, not a new Monday period',async()=>{
 let s=(await run(createProfileState(),'set_nudges',{enabled:true})).state;
 s=(await run(s,'get_card')).state;
 const result=await run(s,'due',{},'2026-12-14T12:00:00Z');
 assert.equal(result.state.cards.at(-1)?.period_start,'2026-12-13');
 assert.equal(result.state.cards.at(-1)?.period_end,'2026-12-20');
 assert.ok((result.value as Due).some(item=>item.id==='card:2026-12-13'));
});
test('a late check-in survives period rollover for up to seven days',async()=>{
 let s=(await run(createProfileState(),'set_nudges',{enabled:true})).state;
 s=(await run(s,'get_card')).state;
 const result=await run(s,'due',{},'2026-12-14T12:00:00Z');
 assert.ok((result.value as Due).some(item=>item.id==='checkin:2026-12-06'));
});
test('custom quiet hours suppress scheduled delivery until their minute boundary',async()=>{
 let s=(await run(createProfileState(),'save_profile',{timezone:'UTC',quiet_start:'18:30',quiet_end:'10:15'})).state;
 s=(await run(s,'set_nudges',{enabled:true})).state;
 s=(await run(s,'get_card')).state;
 assert.deepEqual((await run(s,'due',{},'2026-12-06T18:30:00Z')).value,[]);
 assert.deepEqual((await run(s,'due',{},'2026-12-07T10:14:00Z')).value,[]);
 assert.ok(((await run(s,'due',{},'2026-12-07T10:15:00Z')).value as Due).length>0);
 assert.equal((await run(s,'save_profile',{quiet_start:'10:00',quiet_end:'10:00'})).code,'invalid_input');
});
