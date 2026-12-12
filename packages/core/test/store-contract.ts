import assert from 'node:assert/strict';
import type {Store} from '../src/store.ts';
export async function storeContract(store:Store){
 const read=(owner:string)=>store.transact(owner,async state=>({state,result:state,skipWrite:true}));
 await store.transact('fixture-a',async state=>{state.notes.push({id:'one',text:'Saved fixture'});return {state,result:null};});
 assert.equal((await read('fixture-a')).notes[0]?.text,'Saved fixture');
 assert.equal((await read('fixture-b')).notes.length,0);
 await assert.rejects(store.transact('fixture-a',async state=>{state.notes.push({id:'bad',text:'Rollback fixture'});throw new Error('Simulated failure');}));
 assert.equal((await read('fixture-a')).notes.length,1);
 await store.transact('fixture-a',async state=>{state.notes=[];return {state,result:null,skipWrite:true};});
 assert.equal((await read('fixture-a')).notes.length,1);
 await store.transact('fixture-a',async state=>({state,result:null,remove:true}));
 assert.equal((await read('fixture-a')).notes.length,0);
}
