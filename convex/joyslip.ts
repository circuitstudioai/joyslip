import {mutation,query} from './_generated/server.js';
import {requireIdentity,deleteAuthentication} from './identity.ts';
import {v,ConvexError} from 'convex/values';
import {createProfileState,transition,type State} from '../packages/core/src/engine.ts';
import {library} from '../packages/core/src/library.generated.ts';

// No caller-supplied profile id. The identity comes only from a verified JWT.
export const run=mutation({
 args:{tool:v.string(),input:v.any()},
 handler:async(ctx,args)=>{
   const {owner,userId}=await requireIdentity(ctx);
   const existing=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',owner)).unique();
   const before=(existing?.state as State|undefined)??createProfileState();
   if(args.tool==='set_nudges'&&args.input?.enabled===true&&!await ctx.db.query('channels').withIndex('by_owner',q=>q.eq('owner',owner)).first())return {code:'channel_required'};
   if(args.tool.length>60||JSON.stringify(args.input).length>8192)throw new ConvexError('Input too large');
   const result=await transition(before,args.tool,args.input,library,new Date().toISOString(),owner);
   if(result.code==='ok'){
     if(args.tool==='delete_all'){for(const receipt of await ctx.db.query('processedUpdates').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(receipt._id);if(existing)await ctx.db.delete(existing._id);for(const row of await ctx.db.query('channels').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(row._id);for(const row of await ctx.db.query('linkCodes').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(row._id);await deleteAuthentication(ctx,userId);}
     else if(!['get_tiles','get_shelf','get_ics','export','list_saved','health','share_stats'].includes(args.tool)){
       if(existing)await ctx.db.patch(existing._id,{state:result.state});
       else await ctx.db.insert('profiles',{owner,auth_user_id:userId,state:result.state});
     }
   }
   if(result.code==='ok'&&['export','list_saved'].includes(args.tool)){
     const connections=await ctx.db.query('channels').withIndex('by_owner',q=>q.eq('owner',owner)).collect();
     return {code:'ok',value:{...result.state,connections:connections.map(c=>({kind:'telegram',chat_id:c.chat_id}))}};
   }
   // Never return a storage identifier or another identity's data.
   return {code:result.code,...(result.value===undefined?{}:{value:result.value})};
 }
});
export const read=query({
 args:{},
 handler:async(ctx)=>{
   if(!await ctx.auth.getUserIdentity())throw new ConvexError('Authentication required');
   let owner:string;
   try{owner=(await requireIdentity(ctx)).owner;}catch(error){if(error instanceof ConvexError&&error.data==='Authentication required')return null;throw error;}
   const existing=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',owner)).unique();
   return (existing?.state as State|undefined)??createProfileState();
 }
});
