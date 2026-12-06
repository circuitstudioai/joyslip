import {Anonymous} from '@convex-dev/auth/providers/Anonymous';
import {convexAuth} from '@convex-dev/auth/server';
// v1-latest remains security-maintained and supports the PRD's anonymous-first flow.
// v2's anonymous method is not public yet. Do not use the private v2 component.
export const {auth,signIn,signOut,store,isAuthenticated}=convexAuth({providers:[Anonymous]});
