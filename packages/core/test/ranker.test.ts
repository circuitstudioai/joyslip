import {test} from 'node:test';
import assert from 'node:assert/strict';
import {rankHobbies, profileSchema, type Hobby} from '../src/index.ts';

const hobby = (id: string, patch: Partial<Hobby> = {}): Hobby => ({id,title:id,family:'make',tags:['drawing'],cost_tier:'free',first_session_minutes:20,min_kid_age_band:'0-2',adult_led_with_kids:false,flags:[],safety_note:'',starter_kit:['Paper','Pencil','A comfortable spot'],why_templates:['A little drawing, fitted to {minutes} minutes.'],first_session:'Draw three shapes.',ten_minutes:'Draw one shape.',...patch});
const profile = profileSchema.parse({});

test('fixed inputs produce deterministic selection without mutating the library', async () => {
 const library = [hobby('b'),hobby('a'),hobby('c')];
 const input = {profileId:'fixture-one',periodStart:'2026-12-06',profile,history:[],never:[]};
 const first = await rankHobbies(library,input);
 assert.deepEqual(first,await rankHobbies([...library].reverse(),input));
 assert.deepEqual(library.map(h=>h.id),['b','a','c']);
});
test('never-show and child suitability cannot be relaxed', async () => {
 const p = profileSchema.parse({household:'kids',kid_age_bands:['0-2'],budget:'free',window:{part_of_day:'weekend',weekday:6,minutes:20}});
 const result = await rankHobbies([hobby('blocked'),hobby('older',{min_kid_age_band:'6-9'}),hobby('adult',{min_kid_age_band:'adult-only'}),hobby('eligible',{first_session_minutes:30})],{profileId:'fixture',periodStart:'2026-12-06',profile:p,history:[],never:['blocked']});
 assert.deepEqual(result.map(x=>x.hobby.id),['eligible']);
 assert.deepEqual(result[0]?.relaxed,['recent','cost','minutes']);
});
test('strict candidates prevent budget or time relaxation',async()=>{
 const result=await rankHobbies([hobby('fits'),hobby('expensive',{cost_tier:'medium'})],{profileId:'fixture',periodStart:'2026-12-06',profile:profileSchema.parse({budget:'free'}),history:[],never:[]});
 assert.deepEqual(result.map(x=>x.hobby.id),['fits']);
 assert.deepEqual(result[0]?.relaxed,[]);
});
test('interest id gets priority when candidates otherwise match',async()=>{
 const result=await rankHobbies([hobby('a'),hobby('wanted')],{profileId:'fixture',periodStart:'2026-12-06',profile:profileSchema.parse({interests:['wanted']}),history:[],never:[]});
 assert.equal(result[0]?.hobby.id,'wanted');
});
test('profile rejects hidden data, invalid zones and contradictory age bands',async()=>{
 for(const patch of [{child_name:'fixture'},{timezone:'Not/AZone'},{kid_age_bands:['none','0-2']},{window:{part_of_day:'weekend',weekday:8,minutes:20}}])assert.equal(profileSchema.safeParse(patch).success,false);
});
