// Synthetic acceptance only. Never issue fixture codes or grants on a hosted deployment.
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {ConvexHttpClient} from 'convex/browser';
import {makeFunctionReference} from 'convex/server';
function localOnly(){
 const env=readFileSync(new URL('../.env.local',import.meta.url),'utf8');
 if(!/^CONVEX_DEPLOYMENT=anonymous:/m.test(env)||!/^CONVEX_URL=http:\/\/127\.0\.0\.1:3210\s*$/m.test(env))throw new Error('Acceptance fixtures require the anonymous local backend');
}
function runLocal(name,args){
 localOnly();
 const result=spawnSync('npx',['convex','run',name,JSON.stringify(args)],{cwd:new URL('..',import.meta.url),encoding:'utf8'});
 if(result.status!==0)throw new Error(`Local fixture setup failed at ${name}; credentials and code omitted`);
}
export function revokeLocalInvitation(email){runLocal('accounts:revoke',{email});}
export async function localAccountFixture(){
 localOnly();
 const email=`fixture-${randomBytes(12).toString('hex')}@example.test`,code=randomBytes(32).toString('hex');
 runLocal('accounts:grant',{email,expiresAt:Date.now()+2*3600_000});
 // Exercises real Convex Auth verification; bypasses only email delivery, which requires Resend access.
 runLocal('auth:store',{args:{type:'createVerificationCode',provider:'resend',email,code,expirationTime:Date.now()+15*60_000,allowExtraProviders:false}});
 return {email,code};
}
export async function localClientFromCode(code){
 const client=new ConvexHttpClient('http://127.0.0.1:3210');
 const result=await client.action(makeFunctionReference('auth:signIn'),{provider:'resend',params:{code}});
 client.setAuth(result.tokens.token);
 return {client,tokens:result.tokens};
}
