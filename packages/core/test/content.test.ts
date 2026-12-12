import {test} from 'node:test';
import assert from 'node:assert/strict';
import {library} from '../src/library.generated.ts';
import {copy} from '../src/copy.generated.ts';
import {families,hobbySchema} from '../src/index.ts';
import {cardMessage} from '../src/messages.ts';
import {createProfileState,transition} from '../src/engine.ts';
const banned=/\b(missed|failed|failure|streak|behind|lazy|overdue|you should|you must|don't forget|in a row|falling off|back on track|goal crushing|productive|that's allowed|count against|fine counts)\b|again\?|only \d+ of \d+/i;
test('library covers eight families and content obeys the tone contract',()=>{
 assert.equal(new Set(library.map(h=>h.family)).size,families.length);
 for(const h of library){assert.equal(hobbySchema.safeParse(h).success,true);assert.equal(banned.test(JSON.stringify(h)),false,h.id);}
 for(const [key,text] of Object.entries(copy))assert.equal(banned.test(text),false,key);
});
test('rendered card has three equal actions and a compact plain text fallback',async()=>{
 const r=await transition(createProfileState(),'get_card',{},library,'2026-12-06T12:00:00Z');
 const card=r.state.cards[0]!;const msg=cardMessage(card,library.find(h=>h.id===card.hobby_id)!);
 assert.equal(msg.buttons.length,3);assert.ok(msg.text.length<=600);assert.ok(msg.plain_text.length<=320);
 assert.equal(banned.test(msg.text),false);assert.ok(msg.buttons.every(b=>b.label.length<=20));
});
