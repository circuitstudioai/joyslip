import {convexTest} from 'convex-test';
import {makeFunctionReference} from 'convex/server';
import {test,expect} from 'vitest';
import schema from './schema.ts';
import type {State} from '../packages/core/src/engine.ts';
const modules=import.meta.glob('./**/*.ts');
const run=makeFunctionReference<'mutation',{tool:string;input:unknown},{code:string;value?:unknown}>('joyslip:run');
const read=makeFunctionReference<'query',Record<string,never>,State>('joyslip:read');
async function setup(){
 const t=convexTest(schema,modules);
 const make=async()=>t.run(async ctx=>{const email=crypto.randomUUID()+'@example.test';const user=await ctx.db.insert('users',{email,emailVerificationTime:Date.now()});await ctx.db.insert('betaInvites',{email,expires_at:Date.now()+86400_000,revoked:false});const session=await ctx.db.insert('authSessions',{userId:user,expirationTime:Date.now()+86400_000});return {user,session};});
 const aId=await make(),bId=await make();
 const a=t.withIdentity({subject:aId.user+'|'+aId.session,issuer:'https://fixture.example.test'}),b=t.withIdentity({subject:bId.user+'|'+bId.session,issuer:'https://fixture.example.test'});
 return {t,a,b,aId,bId};
}
test('unauthenticated callers cannot read or write profiles',async()=>{
 const {t}=await setup();
 await expect(t.query(read,{})).rejects.toThrow('Authentication required');
 await expect(t.mutation(run,{tool:'save_note',input:{text:'fixture',user_confirmed:true}})).rejects.toThrow('Authentication required');
});
test('two identities cannot read, alter or delete each other',async()=>{
 const {a,b}=await setup();
 await a.mutation(run,{tool:'save_note',input:{text:'Private fixture A',user_confirmed:true}});
 const card=await a.mutation(run,{tool:'get_card',input:{}});expect(card.code).toBe('ok');
 expect((await b.query(read,{})).notes).toHaveLength(0);
 expect((await b.mutation(run,{tool:'delete_note',input:{id:'note-1'}})).code).toBe('not_found');
 await b.mutation(run,{tool:'delete_all',input:{confirm:true}});
 expect((await a.query(read,{})).notes[0]?.text).toBe('Private fixture A');
 expect((await a.query(read,{})).cards).toHaveLength(1);
});
test('caller cannot inject a target identity through tool input',async()=>{
 const {a}=await setup();
 expect((await a.mutation(run,{tool:'save_note',input:{profile_id:'fixture-b',text:'fixture',user_confirmed:true}})).code).toBe('invalid_input');
 expect((await a.query(read,{})).notes).toHaveLength(0);
});
test('same subject at another issuer is a different identity',async()=>{
 const {t,a,aId}=await setup();
 await a.mutation(run,{tool:'save_note',input:{text:'Fixture A',user_confirmed:true}});
 const other=t.withIdentity({subject:aId.user+'|'+aId.session,issuer:'https://other.example.test'});
 expect((await other.query(read,{})).notes).toHaveLength(0);
});
test('delete all physically removes the owner document',async()=>{
 const {a,t}=await setup();
 await a.mutation(run,{tool:'save_note',input:{text:'Fixture A',user_confirmed:true}});
 await a.mutation(run,{tool:'delete_all',input:{confirm:true}});
 expect(await t.run(ctx=>ctx.db.query('profiles').collect())).toEqual([]);
 expect(await a.query(read,{})).toBe(null);
});
