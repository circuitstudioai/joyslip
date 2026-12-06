import {test,expect,vi,afterEach} from 'vitest';
import {acknowledgeCallback,sendTelegram} from './delivery.ts';
afterEach(()=>{vi.unstubAllGlobals();vi.unstubAllEnvs();});
test('Telegram callback acknowledges the spinner and removes the used keyboard',async()=>{
 vi.stubEnv('TELEGRAM_BOT_TOKEN','fictional-token');const calls:{url:string;body:Record<string,unknown>}[]=[];
 vi.stubGlobal('fetch',vi.fn(async(url:string,options:RequestInit)=>{calls.push({url,body:JSON.parse(String(options.body))});return Response.json({ok:true});}));
 await acknowledgeCallback('fixture-callback','1234',7);
 expect(calls.map(c=>c.url.split('/').at(-1))).toEqual(['answerCallbackQuery','editMessageReplyMarkup']);expect(calls[1]!.body.reply_markup).toEqual({inline_keyboard:[]});
});
test('Telegram delivery rejects provider-level failures even with HTTP 200',async()=>{
 vi.stubEnv('TELEGRAM_BOT_TOKEN','fictional-token');vi.stubGlobal('fetch',vi.fn(async()=>Response.json({ok:false})));
 await expect(sendTelegram('1234',{text:'Fictional fixture',buttons:[]})).rejects.toThrow('did not complete');
});
