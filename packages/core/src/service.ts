import type {Store} from './store.ts';
import type {Hobby} from './index.ts';
import {transition} from './engine.ts';

/** Trusted adapter supplies owner. Transport input cannot override it. */
export function createService(store:Store,owner:string,library:readonly Hobby[],clock:()=>string=()=>new Date().toISOString()){
 return async(tool:string,input:unknown)=>store.transact(owner,async state=>{
   const outcome=await transition(state,tool.replace(/^joyslip_/,''),input,library,clock(),owner);
   return {state:outcome.state,result:{code:outcome.code,...(outcome.value===undefined?{}:{value:outcome.value})},skipWrite:outcome.code!=='ok'||['get_tiles','get_shelf','get_ics','list_saved','export','share_stats','health'].includes(tool.replace(/^joyslip_/,'')),remove:tool.replace(/^joyslip_/,'')==='delete_all'&&outcome.code==='ok'};
 });
}
