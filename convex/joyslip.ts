import {ConvexStore} from './store.ts';
import {requireBetaAccess,hasBetaAccess} from './accounts.ts';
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
   if(!['export','list_saved','delete_all'].includes(args.tool))await requireBetaAccess(ctx,userId);
   if(args.tool==='set_nudges'&&args.input?.enabled===true&&!await ctx.db.query('channels').withIndex('by_owner',q=>q.eq('owner',owner)).first())return {code:'channel_required'};
   if(args.tool.length>60||JSON.stringify(args.input).length>8192)throw new ConvexError('Input too large');
   const result=await new ConvexStore(ctx,owner,userId).transact(owner,async before=>{
    const result=await transition(before,args.tool,args.input,library,new Date().toISOString(),owner);
    return {state:result.state,result,remove:result.code==='ok'&&args.tool==='delete_all',skipWrite:result.code!=='ok'||['get_tiles','get_shelf','get_ics','export','list_saved','health','share_stats'].includes(args.tool)};
   });
   if(result.code==='ok'){
     if(args.tool==='delete_all'){for(const receipt of await ctx.db.query('processedUpdates').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(receipt._id);for(const row of await ctx.db.query('channels').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(row._id);for(const row of await ctx.db.query('linkCodes').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(row._id);await deleteAuthentication(ctx,userId);}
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
   try{const identity=await requireIdentity(ctx);if(!await hasBetaAccess(ctx,identity.userId))return null;owner=identity.owner;}catch(error){if(error instanceof ConvexError&&error.data==='Authentication required')return null;throw error;}
   const existing=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',owner)).unique();
   return (existing?.state as State|undefined)??createProfileState();
 }
});
