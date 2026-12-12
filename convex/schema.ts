import {defineSchema,defineTable} from 'convex/server';
import {v} from 'convex/values';
import {authTables} from '@convex-dev/auth/server';
export default defineSchema({
 ...authTables,
 betaInvites:defineTable({email:v.string(),expires_at:v.number(),revoked:v.boolean(),last_requested_at:v.optional(v.number())}).index('by_email',['email']).index('by_status_expiry',['revoked','expires_at']),
 recoveryReceipts:defineTable({token_hash:v.string(),user_id:v.id('users'),expires_at:v.number()}).index('by_hash',['token_hash']).index('by_user',['user_id']).index('by_expiry',['expires_at']),
 recoveryLinks:defineTable({token_hash:v.string(),source_user:v.id('users'),source_owner:v.string(),email:v.string(),expires_at:v.number()}).index('by_hash',['token_hash']).index('by_user',['source_user']).index('by_expiry',['expires_at']),
 authVerifiers:authTables.authVerifiers.index("sessionId",["sessionId"]),
 profiles:defineTable({owner:v.string(),auth_user_id:v.optional(v.id('users')),state:v.any()}).index('by_owner',['owner']),
 channels:defineTable({chat_id:v.string(),owner:v.string()}).index('by_chat',['chat_id']).index('by_owner',['owner']),
 linkCodes:defineTable({code_hash:v.string(),owner:v.string(),expires_at:v.number()}).index('by_hash',['code_hash']).index('by_owner',['owner']),
 processedUpdates:defineTable({update_id:v.number(),at:v.number(),owner:v.optional(v.string()),chat_id:v.optional(v.string()),replies:v.optional(v.any())}).index('by_update',['update_id']).index('by_at',['at']).index('by_owner',['owner'])
});
