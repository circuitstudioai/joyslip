import {Bot,InlineKeyboard,InputFile,type BotConfig,type Context} from 'grammy';
import type {Store} from '../../../packages/core/src/store.ts';
import {handleBot} from '../../../packages/core/src/bot.ts';
import {library} from '../../../packages/core/src/library.generated.ts';
export function createBot(token:string,store:Store,botInfo?:BotConfig<Context>['botInfo']){
 const bot=new Bot(token,botInfo?{botInfo}:{});
 // Parent preferences belong in a private conversation, not a group.
 bot.use(async(ctx,next)=>{if(ctx.chat?.type==='private')await next();});
 bot.on(['message:text','callback_query:data'],async ctx=>{
   const text=ctx.callbackQuery?.data??ctx.message?.text;
   if(!text||!ctx.chat||text.length>2000)return;
   if(ctx.callbackQuery){await ctx.answerCallbackQuery();await ctx.editMessageReplyMarkup({reply_markup:undefined}).catch(()=>{});}
   const replies=await store.transact(`telegram:${ctx.chat.id}`,async state=>{
     const result=await handleBot(state,text,library,new Date().toISOString(),`telegram:${ctx.chat!.id}`);
     return {state:result.state,result:result.replies,remove:text==='delete:confirm'&&state.bot.stage==='delete'};
   });
   for(const reply of replies){
     if(reply.document){await ctx.replyWithDocument(new InputFile(new TextEncoder().encode(reply.document.content),reply.document.name));continue;}
     const keyboard=new InlineKeyboard();for(const button of reply.buttons)keyboard.text(button.label,button.id).row();
     await ctx.reply(reply.text,{reply_markup:reply.buttons.length?keyboard:undefined});
   }
 });
 bot.catch(()=>{process.stderr.write('Telegram request did not complete.\n');});
 return bot;
}
