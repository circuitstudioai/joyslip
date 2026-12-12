import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createBot} from '../../../apps/bot/src/bot.ts';
import {SqliteStore} from '../../store-sqlite/src/index.ts';
import {copy} from '../src/copy.generated.ts';
import type {BotConfig,Context} from 'grammy';
test('grammY adapter sends consent in private chats and ignores group chat data',async()=>{
 const store=new SqliteStore(':memory:');
 const info={id:100,is_bot:true,first_name:'Fixture',username:'fixture_bot',can_join_groups:false,can_read_all_group_messages:false,supports_inline_queries:false} as NonNullable<BotConfig<Context>['botInfo']>;
 const bot=createBot('0:fixture',store,info);const calls:{method:string;payload:unknown}[]=[];
 bot.api.config.use(async(_previous,method,payload)=>{calls.push({method,payload});return {ok:true,result:{} as never};});
 try{
 await bot.handleUpdate({update_id:1,message:{message_id:1,date:0,chat:{id:123,type:'private',first_name:'Fixture'},from:{id:123,is_bot:false,first_name:'Fixture'},text:'/start'}});
 assert.equal(calls.length,1);assert.equal((calls[0]!.payload as {text:string}).text,copy.consent);
 await bot.handleUpdate({update_id:2,message:{message_id:2,date:0,chat:{id:-123,type:'group',title:'Fixture group'},from:{id:123,is_bot:false,first_name:'Fixture'},text:'do not store this'}});
 assert.equal(calls.length,1);assert.deepEqual(store.owners('telegram:'),['telegram:123']);
 }finally{store.close();}
});
