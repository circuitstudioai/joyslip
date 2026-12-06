import {internalActionGeneric,makeFunctionReference} from 'convex/server';
import type {BotReply} from '../packages/core/src/bot.ts';
export async function acknowledgeCallback(id:string,chatId:string,messageId:number){
 const token=process.env.TELEGRAM_BOT_TOKEN;if(!token)return;
 // Expired callback acknowledgements must not prevent the durable core action.
 for(const [method,body] of [['answerCallbackQuery',{callback_query_id:id}],['editMessageReplyMarkup',{chat_id:chatId,message_id:messageId,reply_markup:{inline_keyboard:[]}}]] as const){
  try{await fetch(`https://api.telegram.org/bot${token}/${method}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});}catch{console.warn('Telegram callback acknowledgement did not complete.');}
 }
}
export async function sendTelegram(chatId:string,reply:BotReply){
 const token=process.env.TELEGRAM_BOT_TOKEN;if(!token)throw new Error('Telegram is not configured');
 if(reply.document){
  const form=new FormData();form.set('chat_id',chatId);form.set('document',new Blob([reply.document.content],{type:'application/json'}),reply.document.name);
  const response=await fetch(`https://api.telegram.org/bot${token}/sendDocument`,{method:'POST',body:form});
  if(!response.ok||!(await response.json()).ok)throw new Error('Telegram delivery did not complete');return;
 }
 const response=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:chatId,text:reply.text,reply_markup:{inline_keyboard:reply.buttons.map(b=>[{text:b.label,callback_data:b.id}])}})});
 if(!response.ok||!(await response.json()).ok)throw new Error('Telegram delivery did not complete');
}
export const tick=internalActionGeneric({args:{},handler:async ctx=>{
 if(!process.env.TELEGRAM_BOT_TOKEN)return;
 const links=await ctx.runQuery(makeFunctionReference<'query'>('telegram:channels'),{});
 for(const link of links){
   const due=await ctx.runMutation(makeFunctionReference<'mutation'>('telegram:due'),{owner:link.owner});
   for(const item of due as {id:string;message:BotReply}[]){
     try{await sendTelegram(link.chat_id,item.message);await ctx.runMutation(makeFunctionReference<'mutation'>('telegram:due'),{owner:link.owner,ack:item.id});}
     catch{console.warn('Scheduled Telegram delivery did not complete.');}
   }
 }
 await ctx.runMutation(makeFunctionReference<'mutation'>('telegram:prune'),{});
}});
