import {test,expect} from 'vitest';
import {convexTest} from 'convex-test';
import schema from './schema.ts';
import {ConvexStore} from './store.ts';
import {SqliteStore} from '../packages/store-sqlite/src/index.ts';
import {storeContract} from '../packages/core/test/store-contract.ts';
const modules=import.meta.glob('./**/*.ts');
test('SQLite and Convex satisfy the same isolation, rollback, read-only and deletion contract',async()=>{
 const sqlite=new SqliteStore(':memory:');try{await storeContract(sqlite);}finally{sqlite.close();}
 const t=convexTest(schema,modules),user=await t.run(ctx=>ctx.db.insert('users',{isAnonymous:true}));
 await storeContract({transact:(owner,fn)=>t.run(ctx=>new ConvexStore(ctx,owner,user).transact(owner,fn)),close(){}});
 await expect(t.run(ctx=>new ConvexStore(ctx,'fixture-a',user).transact('fixture-b',async state=>({state,result:null})))).rejects.toThrow('Store owner mismatch');
 expect(await t.run(ctx=>ctx.db.query('profiles').collect())).toHaveLength(0);
});
