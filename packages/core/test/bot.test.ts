import {test} from 'node:test';
import assert from 'node:assert/strict';
import {handleBot} from '../src/bot.ts';
import {createProfileState} from '../src/engine.ts';
import {library} from '../src/library.generated.ts';
const now='2026-12-06T18:00:00Z';
test('Telegram consent precedes onboarding; ordinary chat is not retained',async()=>{
 let s=createProfileState();let r=await handleBot(s,'/start',library,now,'fixture');s=r.state;
 assert.equal(r.replies.length,1);assert.equal(r.replies[0]!.buttons[0]!.id,'consent');
 r=await handleBot(s,'private message not to store',library,now,'fixture');assert.equal(JSON.stringify(r.state).includes('private message'),false);
 s=(await handleBot(s,'consent',library,now,'fixture')).state;
 for(const text of ['interest:next','minutes:20','household:solo','budget:free'])s=(await handleBot(s,text,library,now,'fixture')).state;
 assert.equal(s.cards.length,1);assert.equal(s.nudges.enabled,false);
 s=(await handleBot(s,'nudges:yes',library,now,'fixture')).state;assert.equal(s.nudges.enabled,true);
 s=(await handleBot(s,'/stop',library,now,'fixture')).state;assert.equal(s.nudges.enabled,false);
});
test('Telegram deletion requires confirmation and clears state',async()=>{
 let s=createProfileState();s.bot.consented=true;
 s=(await handleBot(s,'/save Explicit fixture note',library,now,'fixture')).state;
 assert.equal(s.notes.length,1);
 s=(await handleBot(s,'/delete',library,now,'fixture')).state;assert.equal(s.notes.length,1);
 s=(await handleBot(s,'delete:confirm',library,now,'fixture')).state;assert.equal(s.notes.length,0);
});
test('large note collections use a document and acceptance buttons stay tied to their card',async()=>{
 let s=createProfileState();s.bot.consented=true;
 for(let i=0;i<4;i++)s=(await handleBot(s,'/save '+String(i)+'x'.repeat(250),library,now,'fixture')).state;
 let r=await handleBot(s,'/saved',library,now,'fixture');assert.ok(r.replies[0]!.document);assert.equal(JSON.parse(r.replies[0]!.document!.content).length,4);
 s=(await handleBot(s,'/card',library,now,'fixture')).state;
 r=await handleBot(s,'accept:'+s.cards[0]!.id,library,now,'fixture');
 assert.ok(r.replies[0]!.buttons.every(button=>button.id.endsWith(':'+s.cards[0]!.id)));
});
