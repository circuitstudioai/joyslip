import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {SqliteStore} from '../../store-sqlite/src/index.ts';
import {createService} from '../src/service.ts';
import {library} from '../src/library.generated.ts';
import type {State} from '../src/engine.ts';

test('SQLite owner isolation, persistence, concurrent updates and deletion',async()=>{
 const folder=await mkdtemp(join(tmpdir(),'joyslip-test-'));const file=join(folder,'test.sqlite');let store=new SqliteStore(file);
 try{
 const a=createService(store,'fixture-a',library),b=createService(store,'fixture-b',library);
 await Promise.all(Array.from({length:8},(_,i)=>a('save_note',{text:`Fixture ${i}`,user_confirmed:true})));
 const saved=(await a('export',{})).value as State;assert.equal(saved.notes.length,8);assert.equal(new Set(saved.notes.map(n=>n.id)).size,8);
 assert.equal(((await b('export',{})).value as State).notes.length,0);
 assert.equal((await b('delete_note',{id:saved.notes[0]!.id})).code,'not_found');
 store.close();store=new SqliteStore(file);
 const reopened=createService(store,'fixture-a',library);assert.equal(((await reopened('export',{})).value as State).notes.length,8);
 await reopened('delete_all',{confirm:true});assert.equal(((await reopened('export',{})).value as State).notes.length,0);
 }finally{store.close();await rm(folder,{recursive:true,force:true});}
});
test('a rejected transaction rolls back and does not poison the next transaction',async()=>{
 const store=new SqliteStore(':memory:');
 try{
 await assert.rejects(store.transact('fixture',async state=>{state.notes.push({id:'bad',text:'Fixture'});throw new Error('simulated');}));
 const service=createService(store,'fixture',library);assert.equal(((await service('export',{})).value as State).notes.length,0);
 }finally{store.close();}
});
