import {ConvexError,v} from 'convex/values';
import {internalMutation,mutation,query} from './_generated/server.js';
import type {QueryCtx} from './_generated/server.js';
import type {Id} from './_generated/dataModel.js';
import {requireIdentity,deleteAuthentication} from './identity.ts';

export function normalizeEmail(value:string){
 const email=value.trim().toLowerCase();
 if(email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new ConvexError('Enter a valid email address');
 return email;
}
export async function invitationFor(ctx:Pick<QueryCtx,'db'>,email:string){
 const grant=await ctx.db.query('betaInvites').withIndex('by_email',q=>q.eq('email',normalizeEmail(email))).unique();
 return grant&&!grant.revoked&&grant.expires_at>Date.now()?grant:null;
}
export async function hasBetaAccess(ctx:Pick<QueryCtx,'db'>,userId:Id<'users'>){
 const user=await ctx.db.get(userId);
 return !!(user?.email&&user.emailVerificationTime!==undefined&&await invitationFor(ctx,user.email));
}
export async function requireBetaAccess(ctx:Pick<QueryCtx,'db'>,userId:Id<'users'>){
 if(!await hasBetaAccess(ctx,userId))throw new ConvexError('Beta invitation required');
}
// Operator-only functions: there is no public endpoint for granting access.
export const grant=internalMutation({args:{email:v.string(),expiresAt:v.number()},handler:async(ctx,args)=>{
 const email=normalizeEmail(args.email);
 if(!Number.isFinite(args.expiresAt)||args.expiresAt<=Date.now())throw new ConvexError('Invitation must expire in the future');
 const prior=await ctx.db.query('betaInvites').withIndex('by_email',q=>q.eq('email',email)).unique();
 if(prior)await ctx.db.patch(prior._id,{expires_at:args.expiresAt,revoked:false});
 else await ctx.db.insert('betaInvites',{email,expires_at:args.expiresAt,revoked:false});
}});
export const revoke=internalMutation({args:{email:v.string()},handler:async(ctx,{email})=>{
 const prior=await ctx.db.query('betaInvites').withIndex('by_email',q=>q.eq('email',normalizeEmail(email))).unique();
 if(prior)await ctx.db.patch(prior._id,{revoked:true});
}});
export const status=query({args:{},handler:async ctx=>{
 let userId:Id<'users'>;try{userId=(await requireIdentity(ctx)).userId;}catch(error){if(error instanceof ConvexError&&error.data==='Authentication required')return null;throw error;}
 const user=await ctx.db.get(userId);
 return {email:user?.emailVerificationTime!==undefined?user.email??null:null,anonymous:!!user?.isAnonymous,eligible:await hasBetaAccess(ctx,userId)};
}});
// Only hashes are persisted; the browser retains a 256-bit capability until recovery.
export async function hashRecovery(token:string){
 if(!/^[a-f0-9]{64}$/.test(token))throw new ConvexError('Invalid recovery request');
 return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))].map(b=>b.toString(16).padStart(2,'0')).join('');
}
export const prepareRecovery=mutation({args:{email:v.string(),token:v.string()},handler:async(ctx,args)=>{
 const {userId,owner}=await requireIdentity(ctx),user=await ctx.db.get(userId);
 if(!user?.isAnonymous)throw new ConvexError('Only an anonymous profile can be linked');
 const email=normalizeEmail(args.email);
 if(!await invitationFor(ctx,email))throw new ConvexError('Beta invitation required');
 const token_hash=await hashRecovery(args.token);
 const profile=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',owner)).unique();
 if(!profile)return {prepared:false};
 const collision=await ctx.db.query('recoveryLinks').withIndex('by_hash',q=>q.eq('token_hash',token_hash)).unique();
 if(collision)throw new ConvexError('Use a new recovery request');
 for(const old of await ctx.db.query('recoveryLinks').withIndex('by_user',q=>q.eq('source_user',userId)).collect())await ctx.db.delete(old._id);
 await ctx.db.insert('recoveryLinks',{token_hash,source_user:userId,source_owner:owner,email,expires_at:Date.now()+30*60_000});
 return {prepared:true};
}});
export const finishRecovery=mutation({args:{token:v.string()},handler:async(ctx,{token})=>{
 const {userId,owner}=await requireIdentity(ctx);
 await requireBetaAccess(ctx,userId);
 const user=await ctx.db.get(userId),token_hash=await hashRecovery(token);
 const receipt=await ctx.db.query('recoveryReceipts').withIndex('by_hash',q=>q.eq('token_hash',token_hash)).unique();
 if(receipt?.user_id===userId&&receipt.expires_at>Date.now())return {linked:true};
 const link=await ctx.db.query('recoveryLinks').withIndex('by_hash',q=>q.eq('token_hash',token_hash)).unique();
 if(!link||link.expires_at<=Date.now()||link.email!==user?.email||link.source_user===userId)throw new ConvexError('Recovery request is expired or does not match this account');
 const source=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',link.source_owner)).unique();
 if(!source||source.auth_user_id!==link.source_user)throw new ConvexError('Original profile is unavailable');
 // Never silently overwrite another profile or attempt an ambiguous merge.
 const target=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',owner)).unique();
 if(target)throw new ConvexError('This email already has a profile. Both profiles are preserved; export them before continuing.');
 await ctx.db.patch(source._id,{owner,auth_user_id:userId});
 for(const table of ['channels','linkCodes','processedUpdates'] as const){
  for(const row of await ctx.db.query(table).withIndex('by_owner',q=>q.eq('owner',link.source_owner)).collect())await ctx.db.patch(row._id,{owner});
 }
 for(const pending of await ctx.db.query('recoveryLinks').withIndex('by_user',q=>q.eq('source_user',link.source_user)).collect())await ctx.db.delete(pending._id);
 // Revoke every anonymous session/account after the atomic data transfer.
 await ctx.db.insert('recoveryReceipts',{token_hash,user_id:userId,expires_at:link.expires_at});
 await deleteAuthentication(ctx,link.source_user);
 return {linked:true};
}});
// Recovery conflict path: the verified recipient can export the original without overwriting either profile.
export const recoveryExport=query({args:{token:v.string()},handler:async(ctx,{token})=>{
 const {userId}=await requireIdentity(ctx),user=await ctx.db.get(userId);
 const token_hash=await hashRecovery(token);
 const link=await ctx.db.query('recoveryLinks').withIndex('by_hash',q=>q.eq('token_hash',token_hash)).unique();
 if(!link||link.expires_at<=Date.now()||user?.emailVerificationTime===undefined||user.email!==link.email)throw new ConvexError('Recovery request is expired or does not match this account');
 const source=await ctx.db.query('profiles').withIndex('by_owner',q=>q.eq('owner',link.source_owner)).unique();
 return source?.state??null;
}});
