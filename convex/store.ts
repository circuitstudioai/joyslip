import {ConvexError} from 'convex/values';
import type {MutationCtx} from './_generated/server.js';
import type {Id} from './_generated/dataModel.js';
import {createProfileState,type State} from '../packages/core/src/engine.ts';
import type {Store} from '../packages/core/src/store.ts';

/** Bound to a verified owner inside a single Convex mutation's atomic transaction. */
export class ConvexStore implements Store{
 constructor(private ctx:MutationCtx,private owner:string,private userId:Id<'users'>){}
 async transact<T>(owner:string,fn:(state:State)=>Promise<{state:State;result:T;remove?:boolean;skipWrite?:boolean}>):Promise<T>{
  if(owner!==this.owner)throw new ConvexError('Store owner mismatch');
  const existing=await this.ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',owner)).unique();
  const before=existing?structuredClone(existing.state as State):createProfileState();
  const after=await fn(before);
  if(after.remove){if(existing)await this.ctx.db.delete(existing._id);}
  else if(!after.skipWrite){if(existing)await this.ctx.db.patch(existing._id,{state:after.state});else await this.ctx.db.insert('profiles',{owner,auth_user_id:this.userId,state:after.state});}
  return after.result;
 }
 close(){} // The enclosing Convex mutation owns commit, rollback and retries.
}
