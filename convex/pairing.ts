import {requireBetaAccess} from './accounts.ts';
import {v,ConvexError} from 'convex/values';
import {mutation} from './_generated/server.js';
import {requireIdentity} from './identity.ts';
export async function hashCode(code:string){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code)))].map(b=>b.toString(16).padStart(2,'0')).join('');}
export const create=mutation({args:{code:v.string()},handler:async(ctx,{code})=>{
 const {owner,userId}=await requireIdentity(ctx);
 await requireBetaAccess(ctx,userId);
 if(!/^[A-HJ-NP-Z2-9]{8}$/.test(code))throw new ConvexError('Invalid pairing code');
 const code_hash=await hashCode(code);
 if(await ctx.db.query('linkCodes').withIndex('by_hash',q=>q.eq('code_hash',code_hash)).unique())throw new ConvexError('Try a new pairing code');
 for(const old of await ctx.db.query('linkCodes').withIndex('by_owner',q=>q.eq('owner',owner)).collect())await ctx.db.delete(old._id);
 const expires_at=Date.now()+15*60_000;
 await ctx.db.insert('linkCodes',{code_hash,owner,expires_at});return {expires_at};
}});
