import {httpRouter,httpActionGeneric,makeFunctionReference} from 'convex/server';
import {auth} from './auth.ts';
import {sendTelegram,acknowledgeCallback} from './delivery.ts';
import type {BotReply} from '../packages/core/src/bot.ts';
const http=httpRouter();auth.addHttpRoutes(http);
http.route({path:'/healthz',method:'GET',handler:httpActionGeneric(async()=>Response.json({status:'ok',version:'0.0.0',content_status:'draft'}))});
async function equalSecret(a:string,b:string){
 const digest=async(value:string)=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value)));
 const [left,right]=await Promise.all([digest(a),digest(b)]);let diff=0;for(let i=0;i<left.length;i++)diff|=left[i]!^right[i]!;return diff===0;
}
http.route({path:'/telegram',method:'POST',handler:httpActionGeneric(async(ctx,request)=>{
 const secret=process.env.TELEGRAM_WEBHOOK_SECRET;
 const provided=request.headers.get('X-Telegram-Bot-Api-Secret-Token')??'';
 if(!secret||provided.length>256||!await equalSecret(secret,provided))return new Response('Unauthorized',{status:401});
 const body=await request.text();if(body.length>32_768)return new Response('Too large',{status:413});
 let update;try{update=JSON.parse(body);}catch{return new Response('Invalid update',{status:400});}
 const msg=update.callback_query?.message??update.message;
 const text=update.callback_query?.data??update.message?.text;
 if(msg?.chat?.type!=='private'||typeof text!=='string'||!Number.isSafeInteger(update.update_id))return new Response('ok');
 try{
   if(update.callback_query?.id&&Number.isSafeInteger(msg.message_id))await acknowledgeCallback(String(update.callback_query.id),String(msg.chat.id),msg.message_id);
   const replies=await ctx.runMutation(makeFunctionReference<'mutation'>('telegram:receive'),{chatId:String(msg.chat.id),text,updateId:update.update_id,retryResponses:true}) as BotReply[];
   for(const reply of replies)await sendTelegram(String(msg.chat.id),reply);
   await ctx.runMutation(makeFunctionReference<'mutation'>('telegram:delivered'),{updateId:update.update_id});
   return new Response('ok');
 }catch{return new Response('Delivery unavailable',{status:503});}
})});
export default http;
