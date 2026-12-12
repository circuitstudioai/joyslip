import {convexTest} from 'convex-test';
import {makeFunctionReference} from 'convex/server';
import {test,expect,vi} from 'vitest';
import schema from './schema.ts';
const modules=import.meta.glob('./**/*.ts');
const ref=(name:string)=>makeFunctionReference<'mutation'>(name);
const read=makeFunctionReference<'query'>('joyslip:read');
async function setup(){
 const t=convexTest(schema,modules);
 const identity=async(email?:string,verified=true)=>{
  const ids=await t.run(async ctx=>{const user=await ctx.db.insert('users',email?{email,...(verified?{emailVerificationTime:Date.now()}:{} )}:{isAnonymous:true});const session=await ctx.db.insert('authSessions',{userId:user,expirationTime:Date.now()+86400_000});return {user,session};});
  return {...ids,client:t.withIdentity({subject:ids.user+'|'+ids.session,issuer:'https://fixture.example.test'})};
 };
 return {t,identity};
}
test('hosted beta denies anonymous, unverified and uninvited users, but permits explicit active grants',async()=>{
 const {t,identity}=await setup();
 const anon=await identity(),unverified=await identity('invited@example.test',false),invited=await identity('invited@example.test'),outsider=await identity('other@example.test');
 expect(await outsider.client.query(read,{})).toBe(null);
 await t.mutation(ref('accounts:grant'),{email:'INVITED@example.test',expiresAt:Date.now()+86400_000});
 for(const user of [anon,unverified,outsider]){
  expect(await user.client.query(read,{})).toBe(null);
  await expect(user.client.mutation(ref('joyslip:run'),{tool:'get_card',input:{}})).rejects.toThrow('Beta invitation required');
 }
 expect(await invited.client.query(read,{})).toHaveProperty('cards',[]);
 await t.mutation(ref('accounts:revoke'),{email:'invited@example.test'});
 expect(await invited.client.query(read,{})).toBe(null);
 expect(await invited.client.mutation(ref('joyslip:run'),{tool:'export',input:{}})).toHaveProperty('code','ok');
 expect(await invited.client.mutation(ref('joyslip:run'),{tool:'delete_all',input:{confirm:true}})).toHaveProperty('code','ok');
});
test('email recovery transfers the original profile and Telegram link once, then revokes the anonymous sessions',async()=>{
 const {t,identity}=await setup();const source=await identity(),target=await identity('owner@example.test'),wrong=await identity('wrong@example.test');
 for(const email of ['owner@example.test','wrong@example.test'])await t.mutation(ref('accounts:grant'),{email,expiresAt:Date.now()+86400_000});
 const owner='https://fixture.example.test|'+source.user,token='a'.repeat(64);
 await t.run(async ctx=>{
  const {createProfileState}=await import('../packages/core/src/engine.ts');
  const state=createProfileState();state.notes=[{id:'note-1',text:'A deliberately saved fixture'}];
  await ctx.db.insert('profiles',{owner,auth_user_id:source.user,state});
  await ctx.db.insert('channels',{owner,chat_id:'12345'});
 });
 expect(await source.client.mutation(ref('accounts:prepareRecovery'),{email:' OWNER@example.test ',token})).toEqual({prepared:true});
 await expect(wrong.client.mutation(ref('accounts:finishRecovery'),{token})).rejects.toThrow('does not match');
 await expect(target.client.mutation(ref('accounts:finishRecovery'),{token:'b'.repeat(64)})).rejects.toThrow('expired');
 expect(await target.client.mutation(ref('accounts:finishRecovery'),{token})).toEqual({linked:true});
 expect((await target.client.query(read,{})).notes[0].text).toBe('A deliberately saved fixture');
 expect(await t.run(async ctx=>({source:await ctx.db.get(source.user),session:await ctx.db.get(source.session),links:await ctx.db.query('recoveryLinks').collect(),channel:await ctx.db.query('channels').first()}))).toMatchObject({source:null,session:null,links:[],channel:{owner:'https://fixture.example.test|'+target.user}});
 expect(await target.client.mutation(ref('accounts:finishRecovery'),{token})).toEqual({linked:true});
 await expect(wrong.client.mutation(ref('accounts:finishRecovery'),{token})).rejects.toThrow('expired');
});
test('recovery refuses to overwrite an existing email profile and expires without changing either owner',async()=>{
 const {t,identity}=await setup();const source=await identity(),target=await identity('owner@example.test');
 await t.mutation(ref('accounts:grant'),{email:'owner@example.test',expiresAt:Date.now()+86400_000});
 const token='c'.repeat(64);
 await t.run(async ctx=>{const {createProfileState}=await import('../packages/core/src/engine.ts');for(const user of [source.user,target.user])await ctx.db.insert('profiles',{owner:'https://fixture.example.test|'+user,auth_user_id:user,state:createProfileState()});});
 await source.client.mutation(ref('accounts:prepareRecovery'),{email:'owner@example.test',token});
 await expect(target.client.mutation(ref('accounts:finishRecovery'),{token})).rejects.toThrow('Both profiles are preserved');
 await t.run(async ctx=>{const link=(await ctx.db.query('recoveryLinks').first())!;await ctx.db.patch(link._id,{expires_at:Date.now()-1});});
 await expect(target.client.mutation(ref('accounts:finishRecovery'),{token})).rejects.toThrow('expired');
 expect(await t.run(ctx=>ctx.db.query('profiles').collect())).toHaveLength(2);
});
test('expired grants deny pairing and do not enable hosted Telegram as a bypass',async()=>{
 const {t,identity}=await setup();const user=await identity('owner@example.test');
 await t.run(ctx=>ctx.db.insert('betaInvites',{email:'owner@example.test',expires_at:Date.now()-1,revoked:false}));
 await expect(user.client.mutation(ref('pairing:create'),{code:'ABCDEFGH'})).rejects.toThrow('Beta invitation required');
 const replies=await t.mutation(ref('telegram:receive'),{chatId:'777',text:'/start',updateId:777});
 expect(replies[0].text).toContain('invitation');
 expect(await t.run(ctx=>ctx.db.query('profiles').collect())).toHaveLength(0);
});
test('expired recovery capabilities are pruned even before a Telegram bot is configured',async()=>{
 const {t,identity}=await setup(),user=await identity();
 await t.run(async ctx=>{
  await ctx.db.insert('betaInvites',{email:'expired@example.test',expires_at:Date.now()-1,revoked:false});
  await ctx.db.insert('recoveryLinks',{token_hash:'expired',source_user:user.user,source_owner:'fixture',email:'owner@example.test',expires_at:Date.now()-1});
  await ctx.db.insert('recoveryReceipts',{token_hash:'expired',user_id:user.user,expires_at:Date.now()-1});
 });
 vi.stubEnv('TELEGRAM_BOT_TOKEN','');
 try{await t.action(makeFunctionReference<'action'>('delivery:tick'),{});}finally{vi.unstubAllEnvs();}
 expect(await t.run(ctx=>ctx.db.query('recoveryLinks').collect())).toEqual([]);
 expect(await t.run(ctx=>ctx.db.query('recoveryReceipts').collect())).toEqual([]);
 expect((await t.run(ctx=>ctx.db.query('betaInvites').first()))?.revoked).toBe(true);
});
