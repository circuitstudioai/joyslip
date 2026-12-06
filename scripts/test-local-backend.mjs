import {ConvexHttpClient} from 'convex/browser';
import {makeFunctionReference} from 'convex/server';
const url='http://127.0.0.1:3210';
const signIn=makeFunctionReference('auth:signIn'),run=makeFunctionReference('joyslip:run'),read=makeFunctionReference('joyslip:read'),signOut=makeFunctionReference('auth:signOut');
const check=(condition,label)=>{if(!condition)throw new Error(label);};
async function anonymous(){const client=new ConvexHttpClient(url);const response=await client.action(signIn,{provider:'anonymous'});check(Boolean(response.tokens?.token),'Anonymous sign-in did not return an access token');client.setAuth(response.tokens.token);return {client,tokens:response.tokens};}
const a=await anonymous(),b=await anonymous();
try{
 check((await a.client.mutation(run,{tool:'save_note',input:{text:'Local acceptance fixture',user_confirmed:true}})).code==='ok','Could not save fixture');
 check((await b.client.query(read,{})).notes.length===0,'Tenant isolation did not hold');
 check((await a.client.mutation(run,{tool:'get_card',input:{}})).code==='ok','Could not deal a card');
 check((await a.client.query(read,{})).notes.length===1,'Saved note did not persist');
 const refreshed=await a.client.action(signIn,{refreshToken:a.tokens.refreshToken});
 check(Boolean(refreshed.tokens?.token),'Token refresh did not complete');
 a.client.setAuth(refreshed.tokens.token);
 check((await a.client.query(read,{})).notes.length===1,'Session refresh lost the owner profile');
 check((await b.client.mutation(run,{tool:'delete_all',input:{confirm:true}})).code==='ok','Delete fixture B did not complete');
 check((await a.client.query(read,{})).notes.length===1,'Another tenant deleted fixture A');
 check((await a.client.mutation(run,{tool:'delete_all',input:{confirm:true}})).code==='ok','Delete fixture A did not complete');
 await a.client.action(signOut,{});a.client.clearAuth();
 let rejected=false;try{await a.client.query(read,{});}catch{rejected=true;}
 check(rejected,'Signed-out query was accepted');
 console.log('Local Convex acceptance passed: anonymous sign-in, two identities, persistence, token refresh, deletion and signed-out rejection.');
}finally{
 // Best-effort cleanup of fictional application and associated authentication records.
 for(const item of [a,b])try{await item.client.mutation(run,{tool:'delete_all',input:{confirm:true}});}catch{}
}
