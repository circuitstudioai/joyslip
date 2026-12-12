import {mkdir} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {SqliteStore} from '../../../packages/store-sqlite/src/index.ts';
import {createService} from '../../../packages/core/src/service.ts';
import {library} from '../../../packages/core/src/library.generated.ts';
import {createBot} from './bot.ts';
const token=process.env.TELEGRAM_BOT_TOKEN;
if(!token)throw new Error('Set TELEGRAM_BOT_TOKEN through private environment configuration.');
const folder=process.env.JOYSLIP_HOME??join(homedir(),'.joyslip');await mkdir(folder,{recursive:true,mode:0o700});
const store=new SqliteStore(join(folder,'joyslip.sqlite'));const bot=createBot(token,store);
let ticking=false;
const timer=setInterval(async()=>{
 if(ticking)return;ticking=true;
 try{for(const owner of store.owners('telegram:')){
   const chat=owner.slice(9);if(!/^\d+$/.test(chat))continue;
   const run=createService(store,owner,library);const due=await run('due',{});
   for(const item of (due.value??[]) as {id:string;message:{text:string;buttons:{id:string;label:string}[]}}[]){
     try{await bot.api.sendMessage(Number(chat),item.message.text,{reply_markup:{inline_keyboard:item.message.buttons.map(b=>[{text:b.label,callback_data:b.id}])}});await run('ack',{id:item.id});}
     catch{process.stderr.write('Scheduled delivery did not complete.\n');}
   }
 }}finally{ticking=false;}
},60_000);
for(const signal of ['SIGINT','SIGTERM'] as const)process.on(signal,()=>{clearInterval(timer);bot.stop();});
try{await bot.start();}finally{clearInterval(timer);store.close();}
