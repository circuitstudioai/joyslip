import {DatabaseSync} from 'node:sqlite';
import {createProfileState,type State} from '../../core/src/engine.ts';
import type {Store} from '../../core/src/store.ts';

/** Every lookup and write binds owner server-side; no global read API exists. */
export class SqliteStore implements Store {
 private db:DatabaseSync;
 private pending:Promise<unknown>=Promise.resolve();
 constructor(filename:string){
   this.db=new DatabaseSync(filename);
   this.db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS profiles (owner TEXT PRIMARY KEY, state TEXT NOT NULL)');
 }
 transact<T>(owner:string,fn:(state:State)=>Promise<{state:State;result:T;remove?:boolean;skipWrite?:boolean}>):Promise<T>{
   const execute=async()=>{
     this.db.exec('BEGIN IMMEDIATE');
     try{
       const row=this.db.prepare('SELECT state FROM profiles WHERE owner=?').get(owner) as {state:string}|undefined;
       const before:State=row?JSON.parse(row.state):createProfileState();
       const after=await fn(before);
       if(after.remove)this.db.prepare('DELETE FROM profiles WHERE owner=?').run(owner);
       else if(!after.skipWrite)this.db.prepare('INSERT INTO profiles(owner,state) VALUES (?,?) ON CONFLICT(owner) DO UPDATE SET state=excluded.state').run(owner,JSON.stringify(after.state));
       this.db.exec('COMMIT');return after.result;
     }catch(error){this.db.exec('ROLLBACK');throw error;}
   };
   const work=this.pending.then(execute);this.pending=work.catch(()=>{});return work;
 }
 owners(prefix:string){return (this.db.prepare('SELECT owner FROM profiles WHERE substr(owner,1,?)=?').all(prefix.length,prefix) as {owner:string}[]).map(row=>row.owner);}
 close(){this.db.close();}
}
