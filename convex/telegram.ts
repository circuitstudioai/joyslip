import {hasBetaAccess} from './accounts.ts';
import {internalMutation as internalMutationGeneric,internalQuery as internalQueryGeneric} from './_generated/server.js';
import {v} from 'convex/values';
import {handleBot,type BotReply} from '../packages/core/src/bot.ts';
import {createProfileState,transition,type State} from '../packages/core/src/engine.ts';
import {library} from '../packages/core/src/library.generated.ts';
import {copy} from '../packages/core/src/copy.generated.ts';
import {hashCode} from './pairing.ts';
import {deleteAuthentication} from './identity.ts';
export const receive=internalMutationGeneric({args:{chatId:v.string(),text:v.string(),updateId:v.number(),retryResponses:v.optional(v.boolean())},handler:async(ctx,args)=>{
 if(!/^\d{1,20}$/.test(args.chatId)||args.text.length>2000)return [];
 const priorUpdate=await ctx.db.query('processedUpdates').withIndex('by_update',q=>q.eq('update_id',args.updateId)).unique();
 if(priorUpdate){const priorOwner=priorUpdate.owner;const profile=priorOwner?await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',priorOwner)).unique():null;if(!profile?.auth_user_id||!await hasBetaAccess(ctx,profile.auth_user_id))return [];return args.retryResponses&&priorUpdate.chat_id===args.chatId&&Date.now()-priorUpdate.at<15*60_000?priorUpdate.replies??[]:[];}
 let channel=await ctx.db.query('channels').withIndex('by_chat',q=>q.eq('chat_id',args.chatId)).unique();
 let owner=channel?.owner??`telegram:${args.chatId}`;
 let text=args.text;
 const finish=async(replies:BotReply[])=>{await ctx.db.insert('processedUpdates',{update_id:args.updateId,at:Date.now(),owner,chat_id:args.chatId,...(args.retryResponses?{replies}:{})});return replies;};
 if(/^\/start [A-HJ-NP-Z2-9]{8}$/.test(text)){
   const code_hash=await hashCode(text.slice(7));
   const code=await ctx.db.query('linkCodes').withIndex('by_hash',q=>q.eq('code_hash',code_hash)).unique();
   if(!code||code.expires_at<Date.now())return finish([{text:copy.invalid,buttons:[]}]);
   const linkedProfile=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',code.owner)).unique();
   if(!linkedProfile?.auth_user_id||!await hasBetaAccess(ctx,linkedProfile.auth_user_id))return finish([{text:'A beta invitation and verified web account are required. Connect Telegram from Joyslip settings.',buttons:[]}]);
   // Pairing never merges or silently discards an existing bot profile.
   const prior=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',owner)).unique();
   if(owner!==code.owner&&(prior?.state.cards.length||prior?.state.notes.length||JSON.stringify(prior?.state.profile??createProfileState().profile)!==JSON.stringify(createProfileState().profile)))return finish([{text:copy.pair_existing,buttons:[]}]);
   owner=code.owner;
   if(channel)await ctx.db.patch(channel._id,{owner});
   if(!channel){await ctx.db.insert('channels',{chat_id:args.chatId,owner});channel=await ctx.db.query('channels').withIndex('by_chat',q=>q.eq('chat_id',args.chatId)).unique();}
   await ctx.db.delete(code._id);text='/start';
 }
 const existing=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',owner)).unique();
 if((!existing?.auth_user_id||!await hasBetaAccess(ctx,existing.auth_user_id))&&!['/stop','/export','/delete','delete:confirm'].includes(text))return finish([{text:'A beta invitation and verified web account are required. Connect Telegram from Joyslip settings.',buttons:[]}]);
 if(!existing&&['/stop','/export','/delete','delete:confirm'].includes(text))return finish([{text:'There is no saved profile for this chat.',buttons:[]}]);
 const before=(existing?.state as State|undefined)??createProfileState();
 const result=await handleBot(before,text,library,new Date().toISOString(),owner);
 if(text==='delete:confirm'&&before.bot.stage==='delete'){
   for(const receipt of await ctx.db.query('processedUpdates').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(receipt._id);
   if(existing){await ctx.db.delete(existing._id);if(existing.auth_user_id)await deleteAuthentication(ctx,existing.auth_user_id);}
   for(const link of await ctx.db.query('channels').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(link._id);
   for(const code of await ctx.db.query('linkCodes').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(code._id);
 }else{
   if(existing)await ctx.db.patch(existing._id,{state:result.state});else await ctx.db.insert('profiles',{owner,state:result.state});
   if(!channel)await ctx.db.insert('channels',{chat_id:args.chatId,owner});
 }
 return finish(result.replies);
}});
export const delivered=internalMutationGeneric({args:{updateId:v.number()},handler:async(ctx,args)=>{const row=await ctx.db.query('processedUpdates').withIndex('by_update',q=>q.eq('update_id',args.updateId)).unique();if(row)await ctx.db.patch(row._id,{replies:undefined});}});
export const channels=internalQueryGeneric({args:{},handler:async ctx=>ctx.db.query('channels').take(200)});
export const due=internalMutationGeneric({args:{owner:v.string(),ack:v.optional(v.string())},handler:async(ctx,args)=>{
 const doc=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',args.owner)).unique();
 if(!doc||!doc.auth_user_id||!await hasBetaAccess(ctx,doc.auth_user_id))return [];
 const result=await transition(doc.state as State,args.ack?'ack':'due',args.ack?{id:args.ack}:{},library,new Date().toISOString(),args.owner);
 if(result.code==='ok')await ctx.db.patch(doc._id,{state:result.state});return args.ack?[]:result.value??[];
}});
export const prune=internalMutationGeneric({args:{},handler:async ctx=>{
 // A database write also invalidates reactive reads when wall-clock expiry is reached.
 for(const row of await ctx.db.query('betaInvites').withIndex('by_status_expiry',q=>q.eq('revoked',false).lt('expires_at',Date.now())).take(500))await ctx.db.patch(row._id,{revoked:true});
 for(const row of await ctx.db.query('processedUpdates').withIndex('by_at',q=>q.lt('at',Date.now()-15*60_000)).take(500)){if(row.at<Date.now()-86400_000)await ctx.db.delete(row._id);else if(row.replies)await ctx.db.patch(row._id,{replies:undefined});}
 for(const row of await ctx.db.query('recoveryReceipts').withIndex('by_expiry',q=>q.lt('expires_at',Date.now())).take(500))await ctx.db.delete(row._id);
 for(const row of await ctx.db.query('recoveryLinks').withIndex('by_expiry',q=>q.lt('expires_at',Date.now())).take(500))await ctx.db.delete(row._id);
 for(const row of await ctx.db.query('linkCodes').take(500))if(row.expires_at<Date.now())await ctx.db.delete(row._id);
}});
