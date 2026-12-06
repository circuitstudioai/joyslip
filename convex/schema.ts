import {defineSchema,defineTable} from 'convex/server';
import {v} from 'convex/values';
import {authTables} from '@convex-dev/auth/server';
export default defineSchema({
 ...authTables,
 authVerifiers:authTables.authVerifiers.index("sessionId",["sessionId"]),
 profiles:defineTable({owner:v.string(),auth_user_id:v.optional(v.id('users')),state:v.any()}).index('by_owner',['owner']),
 channels:defineTable({chat_id:v.string(),owner:v.string()}).index('by_chat',['chat_id']).index('by_owner',['owner']),
 linkCodes:defineTable({code_hash:v.string(),owner:v.string(),expires_at:v.number()}).index('by_hash',['code_hash']).index('by_owner',['owner']),
 processedUpdates:defineTable({update_id:v.number(),at:v.number(),owner:v.optional(v.string()),chat_id:v.optional(v.string()),replies:v.optional(v.any())}).index('by_update',['update_id']).index('by_at',['at']).index('by_owner',['owner'])
});
