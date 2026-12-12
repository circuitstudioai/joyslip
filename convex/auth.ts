import {Anonymous} from '@convex-dev/auth/providers/Anonymous';
import {Email} from '@convex-dev/auth/providers/Email';
import {convexAuth} from '@convex-dev/auth/server';
import {ConvexError} from 'convex/values';
import {invitationFor,normalizeEmail,requireBetaAccess} from './accounts.ts';
import {sendSignInEmail,siteOrigin} from './mail.ts';

export const {auth,signIn,signOut,store,isAuthenticated}=convexAuth({
 providers:[Anonymous,Email({id:'resend',maxAge:15*60,authorize:undefined,sendVerificationRequest:sendSignInEmail})],
 callbacks:{
  async redirect(){return siteOrigin()+'/';},
  async afterUserCreatedOrUpdated(ctx,args){
   if(args.provider.type!=='email')return;
   const email=args.profile.email&&normalizeEmail(args.profile.email);
   const grant=email&&await invitationFor(ctx,email);
   if(!grant||email!==args.profile.email)throw new ConvexError('Unable to sign in. Check your invitation and try again.');
   if(args.type==='email'){
    if(grant.last_requested_at!==undefined&&Date.now()-grant.last_requested_at<60_000)throw new ConvexError('Please wait a minute before requesting another link.');
    await ctx.db.patch(grant._id,{last_requested_at:Date.now()});
   }
  },
  async beforeSessionCreation(ctx,{userId}){
   const user=await ctx.db.get(userId);
   if(!user?.isAnonymous)await requireBetaAccess(ctx,userId);
  }
 }
});
