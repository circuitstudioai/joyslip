import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
test('the offline shell never stores a sign-in-link URL or its response',async()=>{
 const listeners=new Map<string,(event:unknown)=>void>(),writes:string[]=[];
 runInNewContext(readFileSync(new URL('../../../apps/web/public/sw.js',import.meta.url),'utf8'),{
  self:{location:{origin:'https://joyslip.example.test'},addEventListener:(name:string,fn:(event:unknown)=>void)=>listeners.set(name,fn)},
  URL,Response,fetch:async()=>new Response('public shell'),caches:{open:async()=>({put:async(request:{url:string})=>{writes.push(request.url);}})}
 });
 let response:Promise<Response>|undefined;
 listeners.get('fetch')!({request:{url:'https://joyslip.example.test/?code=fictional-single-use-code',method:'GET',mode:'navigate'},respondWith:(value:Promise<Response>)=>{response=value;}});
 if(response)await response;
 await Promise.resolve();
 assert.deepEqual(writes,[]);
});
