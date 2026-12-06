import {getAuthUserId,getAuthSessionId} from '@convex-dev/auth/server';
import {ConvexError} from 'convex/values';
import type {QueryCtx,MutationCtx} from './_generated/server.js';
export async function requireIdentity(ctx:QueryCtx){
 const identity=await ctx.auth.getUserIdentity(),userId=await getAuthUserId(ctx),sessionId=await getAuthSessionId(ctx);
 if(!identity||!userId||!sessionId)throw new ConvexError('Authentication required');
 const user=await ctx.db.get(userId),session=await ctx.db.get(sessionId);
 if(!user||!session||session.userId!==userId||session.expirationTime<=Date.now())throw new ConvexError('Authentication required');
 return {owner:identity.issuer+'|'+userId,userId};
}
export async function deleteAuthentication(ctx:MutationCtx,userId:Awaited<ReturnType<typeof requireIdentity>>['userId']){
 const sessions=await ctx.db.query('authSessions').withIndex('userId',q=>q.eq('userId',userId)).collect();
 for(const session of sessions){
   for(const token of await ctx.db.query('authRefreshTokens').withIndex('sessionId',q=>q.eq('sessionId',session._id)).collect())await ctx.db.delete(token._id);
   for(const verifier of await ctx.db.query('authVerifiers').withIndex('sessionId',q=>q.eq('sessionId',session._id)).collect())await ctx.db.delete(verifier._id);
   await ctx.db.delete(session._id);
 }
 for(const account of await ctx.db.query('authAccounts').withIndex('userIdAndProvider',q=>q.eq('userId',userId)).collect()){
   for(const code of await ctx.db.query('authVerificationCodes').withIndex('accountId',q=>q.eq('accountId',account._id)).collect())await ctx.db.delete(code._id);
   await ctx.db.delete(account._id);
 }
 await ctx.db.delete(userId);
}
