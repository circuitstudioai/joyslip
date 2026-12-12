import {ConvexHttpClient} from 'convex/browser';
import {makeFunctionReference} from 'convex/server';
const times=[];
for(let i=0;i<10;i++){
 const client=new ConvexHttpClient('http://127.0.0.1:3210');
 const signed=await client.action(makeFunctionReference('auth:signIn'),{provider:'anonymous'});client.setAuth(signed.tokens.token);
 const start=performance.now();const result=await client.mutation(makeFunctionReference('joyslip:run'),{tool:'get_card',input:{}});
 if(result.code!=='ok')throw new Error('Card selection rejected');times.push(Math.round(performance.now()-start));
 await client.mutation(makeFunctionReference('joyslip:run'),{tool:'delete_all',input:{confirm:true}});
}
console.log(JSON.stringify({local_get_card_ms:times,max_ms:Math.max(...times)}));
