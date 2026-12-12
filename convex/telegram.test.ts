import {test,expect} from 'vitest';
import {convexTest} from 'convex-test';
import {makeFunctionReference} from 'convex/server';
import schema from './schema.ts';
import {hashCode} from './pairing.ts';
const modules=import.meta.glob('./**/*.ts');
const run=makeFunctionReference<'mutation'>('joyslip:run'),read=makeFunctionReference<'query'>('joyslip:read'),pair=makeFunctionReference<'mutation'>('pairing:create'),receive=makeFunctionReference<'mutation'>('telegram:receive');
async function setup(){const t=convexTest(schema,modules);const user=await t.run(async ctx=>{const email='owner@example.test';const user=await ctx.db.insert('users',{email,emailVerificationTime:Date.now()});await ctx.db.insert('betaInvites',{email,expires_at:Date.now()+86400_000,revoked:false});const session=await ctx.db.insert('authSessions',{userId:user,expirationTime:Date.now()+86400_000});return {user,session};});const a=t.withIdentity({subject:user.user+'|'+user.session,issuer:'https://fixture.example.test'});return {t,a,user};}
test('pair code is hashed, expires in 15min and is single-use; bot shares the browser profile',async()=>{
 const {t,a}=await setup();await a.mutation(run,{tool:'get_card',input:{}});
 const response=await a.mutation(pair,{code:'ABCDEFGH'});expect(response.expires_at-Date.now()).toBeGreaterThan(14*60_000);
 const stored=await t.run(ctx=>ctx.db.query('linkCodes').unique());expect(stored?.code_hash).toBe(await hashCode('ABCDEFGH'));expect(JSON.stringify(stored)).not.toContain('ABCDEFGH');
 await t.mutation(receive,{chatId:'1234',text:'/start ABCDEFGH',updateId:1});
 await t.mutation(receive,{chatId:'1234',text:'consent',updateId:2});
 await t.mutation(receive,{chatId:'1234',text:'/save Fictional linked note',updateId:3});
 expect((await a.query(read,{})).notes[0].text).toBe('Fictional linked note');
 const reused=await t.mutation(receive,{chatId:'5678',text:'/start ABCDEFGH',updateId:4});expect(reused[0].text).toContain('choose');
 expect(await t.run(ctx=>ctx.db.query('channels').collect())).toHaveLength(1);
});
test('expired pairing cannot link or merge profiles',async()=>{
 const {t,a}=await setup();await a.mutation(pair,{code:'ABCDEFGH'});
 await t.run(async ctx=>{const row=await ctx.db.query('linkCodes').unique();await ctx.db.patch(row!._id,{expires_at:Date.now()-1});});
 await t.mutation(receive,{chatId:'1234',text:'/start ABCDEFGH',updateId:1});
 expect(await t.run(ctx=>ctx.db.query('channels').collect())).toHaveLength(0);
});
test('webhook replay is idempotent and a forged delete callback cannot clear data',async()=>{
 const {t,a}=await setup();await a.mutation(run,{tool:'get_card',input:{}});await a.mutation(pair,{code:'ABCDEFGH'});
 for(const [i,text] of ['/start ABCDEFGH','consent','interest:next','minutes:20','household:solo','budget:free','nudges:no','/save Fictional note'].entries())await t.mutation(receive,{chatId:'1234',text,updateId:i});
 await t.mutation(receive,{chatId:'1234',text:'/save Fictional note',updateId:7});
 await t.mutation(receive,{chatId:'1234',text:'delete:confirm',updateId:8});
 const row=await t.run(async ctx=>{const channel=await ctx.db.query('channels').withIndex('by_chat',q=>q.eq('chat_id','1234')).unique();return ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',channel!.owner)).unique();});expect(row?.state.notes).toHaveLength(1);
});
test('bot deletion removes linked application and auth data',async()=>{
 const {t,a,user}=await setup();await a.mutation(run,{tool:'get_card',input:{}});await a.mutation(pair,{code:'ABCDEFGH'});
 for(const [i,text] of ['/start ABCDEFGH','consent','/delete','delete:confirm'].entries())await t.mutation(receive,{chatId:'1234',text,updateId:i});
 expect(await t.run(ctx=>ctx.db.get(user.user))).toBe(null);expect(await t.run(ctx=>ctx.db.query('channels').collect())).toHaveLength(0);expect(await t.run(ctx=>ctx.db.query('profiles').collect())).toHaveLength(0);
});
test('failed webhook replies can be retried without repeating actions; ack and deletion remove payloads',async()=>{
 const {t,a}=await setup();await a.mutation(run,{tool:'get_card',input:{}});await a.mutation(pair,{code:'ABCDEFGH'});
 for(const [i,text] of ['/start ABCDEFGH','consent','interest:next','minutes:20','household:solo','budget:free','nudges:no'].entries())await t.mutation(receive,{chatId:'1234',text,updateId:i});
 const args={chatId:'1234',text:'/save Fictional retry note',updateId:10,retryResponses:true};
 const first=await t.mutation(receive,args);expect(await t.mutation(receive,args)).toEqual(first);
 let row=await t.run(async ctx=>{const channel=await ctx.db.query('channels').withIndex('by_chat',q=>q.eq('chat_id','1234')).unique();return ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',channel!.owner)).unique();});expect(row?.state.notes).toHaveLength(1);
 await t.mutation(makeFunctionReference<'mutation'>('telegram:delivered'),{updateId:10});expect(await t.mutation(receive,args)).toEqual([]);
 await t.mutation(receive,{chatId:'1234',text:'/saved',updateId:11,retryResponses:true});
 await t.mutation(receive,{chatId:'1234',text:'/delete',updateId:12});await t.mutation(receive,{chatId:'1234',text:'delete:confirm',updateId:13});
 const receipts=await t.run(ctx=>ctx.db.query('processedUpdates').collect());expect(JSON.stringify(receipts)).not.toContain('Fictional retry note');
});
