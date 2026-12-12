'use client';
import {createContext,useContext,useState,useMemo,useEffect,useCallback,useRef} from 'react';
import {ConvexAuthProvider,useAuthActions,useAuthToken} from '@convex-dev/auth/react';
import {ConvexReactClient,useConvexAuth,useMutation,useQuery,useConvex} from 'convex/react';
import {makeFunctionReference} from 'convex/server';
import {copy as c} from '../../../packages/core/src/copy.generated.ts';
import {createProfileState,transition,type State} from '../../../packages/core/src/engine.ts';
import {library} from '../../../packages/core/src/library.generated.ts';

type Result={code:string;value?:unknown};
type Runtime={
 state:State;
 run:(tool:string,input?:unknown)=>Promise<Result>;
 cloud:boolean;
 ready:boolean;
 pair?:()=>Promise<{code:string;expires_at:number}>;
 signOut?:()=>Promise<void>;
 account?:React.ReactNode;
};
const Context=createContext<Runtime|null>(null);
export function useRuntime(){
 const context=useContext(Context);
 if(!context)throw new Error('Runtime unavailable');
 return context;
}
function Local({children}:{children:React.ReactNode}){
 const [state,setState]=useState(createProfileState);
 // Serialize transitions so a quick double-tap cannot overwrite a newer state.
 const holder=useMemo(()=>({current:createProfileState(),tail:Promise.resolve()}),[]);
 const run=(tool:string,input:unknown={})=>{
  const task=holder.tail.then(async()=>{
   const r=await transition(holder.current,tool,input,library,new Date().toISOString(),'local-preview');
   holder.current=r.state;
   setState(r.state);
   return {code:r.code,value:r.value};
  });
  holder.tail=task.then(()=>{},()=>{});
  return task;
 };
 return <Context.Provider value={{state,run,cloud:false,ready:true}}>{children}</Context.Provider>;
}
const read=makeFunctionReference<'query',Record<string,never>,State|null>('joyslip:read');
const pairing=makeFunctionReference<'mutation',{code:string},{expires_at:number}>('pairing:create');
type Account={email:string|null;anonymous:boolean;eligible:boolean};
const accountStatus=makeFunctionReference<'query',Record<string,never>,Account|null>('accounts:status');
const prepareRecovery=makeFunctionReference<'mutation',{email:string;token:string},{prepared:boolean}>('accounts:prepareRecovery');
const finishRecovery=makeFunctionReference<'mutation',{token:string},{linked:boolean}>('accounts:finishRecovery');
const recoveryExport=makeFunctionReference<'query',{token:string},State|null>('accounts:recoveryExport');
const pendingKey='joyslip:recovery:'+process.env.NEXT_PUBLIC_CONVEX_URL;
const mutate=makeFunctionReference<'mutation',{tool:string;input:unknown},Result>('joyslip:run');
function Cloud({children,landing}:{children:React.ReactNode;landing:(start:()=>void,busy:boolean)=>React.ReactNode}){
 const {isAuthenticated,isLoading}=useConvexAuth();
 const token=useAuthToken();
 const {signIn,signOut}=useAuthActions();
 const [connecting,setConnecting]=useState(false),[error,setError]=useState(false);
 const [email,setEmail]=useState(''),[sent,setSent]=useState(false),[showLogin,setShowLogin]=useState(false);
 const [pending,setPending]=useState<string|null>(null),[pendingLoaded,setPendingLoaded]=useState(false),[linkError,setLinkError]=useState(false);
 const status=useQuery(accountStatus,isAuthenticated?{}:'skip');
 const finishing=useRef<string|null>(null),emailInput=useRef<HTMLInputElement>(null);
 useEffect(()=>{if(showLogin){emailInput.current?.focus();document.getElementById('account-entry')?.scrollIntoView({block:'center'});}},[showLogin]);
 const prepare=useMutation(prepareRecovery),finish=useMutation(finishRecovery),convex=useConvex();
 useEffect(()=>{try{setPending(sessionStorage.getItem(pendingKey));setShowLogin(new URLSearchParams(window.location.search).get('signin')==='1');}catch{}setPendingLoaded(true);},[]);
 useEffect(()=>{
  if(!status?.eligible||!pending||linkError||finishing.current===pending)return;
  finishing.current=pending;
  void finish({token:pending}).then(()=>{try{const oldCache=sessionStorage.getItem(pendingKey+':source');if(oldCache?.startsWith('joyslip:offline:'+process.env.NEXT_PUBLIC_CONVEX_URL+':'))localStorage.removeItem(oldCache);sessionStorage.removeItem(pendingKey+':source');sessionStorage.removeItem(pendingKey);}catch{}setPending(null);}).catch(()=>setLinkError(true));
 },[status?.eligible,pending,finish,linkError]);
 const [offline,setOffline]=useState(false);
 const [cached,setCached]=useState<{key:string;state:State}|null>(null);
 const state=useQuery(read,isAuthenticated&&status?.eligible&&pendingLoaded&&!pending?{}:'skip');
 const mutation=useMutation(mutate),createPair=useMutation(pairing);
 // Decoding only selects a local cache namespace. The backend verifies every JWT.
 const cacheKey=useMemo(()=>{
  try{
   if(!token)return null;
   const payload=JSON.parse(atob(token.split('.')[1]!.replaceAll('-','+').replaceAll('_','/')));
   if(typeof payload.sub!=='string')return null;
   return 'joyslip:offline:'+process.env.NEXT_PUBLIC_CONVEX_URL+':'+payload.sub.split('|')[0];
  }catch{return null;}
 },[token]);
 const logout=useCallback(async()=>{
  if(cacheKey)localStorage.removeItem(cacheKey);
  await signOut();
 },[cacheKey,signOut]);
 useEffect(()=>{
  const change=()=>setOffline(!navigator.onLine);
  change();
  window.addEventListener('online',change);
  window.addEventListener('offline',change);
  return()=>{window.removeEventListener('online',change);window.removeEventListener('offline',change);};
 },[]);
 useEffect(()=>{
  if(!cacheKey){setCached(null);return;}
  try{
   const raw=localStorage.getItem(cacheKey);
   setCached(raw?{key:cacheKey,state:JSON.parse(raw)}:null);
  }catch{setCached(null);}
 },[cacheKey]);
 const revoked=status===null;
 useEffect(()=>{if(status&&!status.eligible&&!status.anonymous&&cacheKey){try{localStorage.removeItem(cacheKey);}catch{}setCached(null);}},[status?.eligible,status?.anonymous,cacheKey]);
 useEffect(()=>{if(revoked)void logout().catch(()=>setError(true));},[revoked,logout]);
 useEffect(()=>{
  if(isAuthenticated&&status?.eligible&&state&&cacheKey){
   try{localStorage.setItem(cacheKey,JSON.stringify(state));setCached({key:cacheKey,state});}catch{}
  }
 },[isAuthenticated,status?.eligible,state,cacheKey]);
 if(offline&&cacheKey&&cached?.key===cacheKey){
  const run=async(tool:string):Promise<Result>=>['export','list_saved'].includes(tool)
   ?{code:'ok',value:cached.state}:{code:'offline'};
  return <Context.Provider value={{state:cached.state,cloud:true,ready:true,run}}>{children}</Context.Provider>;
 }
 const requestLink=async(event:React.FormEvent)=>{
  event.preventDefault();setConnecting(true);setError(false);setSent(false);
  const address=email.trim().toLowerCase();
  try{
   if(status?.anonymous){
    const requestToken=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
    const result=await prepare({email:address,token:requestToken});
    if(result.prepared){sessionStorage.setItem(pendingKey+':source',cacheKey??'');sessionStorage.setItem(pendingKey,requestToken);setPending(requestToken);setLinkError(false);}
   }
   await signIn('resend',{email:address});setSent(true);
  }catch{setError(true);}finally{setConnecting(false);}
 };
 const account=<section id="account-entry" className="preferences account-entry" aria-label="Joyslip account"><h2>{status?.email?'Your account':'Save your account'}</h2>
  {status?.email?<p>Signed in as {status.email}. Your cards and notes stay with this account.</p>:<><p>Free invite-only beta. Use your invited email to return to your cards and notes on another device.</p>
  <form onSubmit={requestLink}><label>Email address<input ref={emailInput} type="email" required autoComplete="email" maxLength={254} value={email} onChange={event=>setEmail(event.target.value)}/></label><button className="primary" disabled={connecting||!email.trim()}>{connecting?'Sending…':'Send sign-in link'}</button></form>
  {sent&&<p role="status">Check your inbox. The link works once and expires in 15 minutes. To keep an existing anonymous profile, open it in this browser.</p>}</>}
  {error&&<p role="alert">We could not send a link. Check your beta invitation, wait a minute, then try again.</p>}
 </section>;
 if(!isAuthenticated){
  return <>{landing(()=>window.location.assign('/demo'),isLoading)}<p className="centered"><button className="text-button" onClick={()=>setShowLogin(true)}>Sign in to beta</button></p>{showLogin&&account}<p className="centered"><a href="/demo">Try a demo without an account</a></p></>;
 }
 if(status===null)return <div role="status">Signing out…</div>;
 if(status===undefined||!pendingLoaded)return <div className="loading" role="status">{c.working}</div>;
 if(!status.eligible)return <main className="workspace"><h1>Joyslip beta</h1>{account}<p>This account does not currently have beta access.</p><button onClick={()=>void logout()}>Sign out</button><button onClick={async()=>{const result=await mutation({tool:'export',input:{}});downloadRecovery(result.value);}}>Export saved data</button><button onClick={async()=>{if(window.confirm('Delete this account and all its saved Joyslip data?')){await mutation({tool:'delete_all',input:{confirm:true}});await logout();}}}>Delete account and saved data</button><p><a href="/demo">Try the demo</a></p></main>;
 if(pending)return <main className="workspace"><h1>Keep your saved cards</h1>{linkError?<><p role="alert">We could not transfer your anonymous profile. Neither profile has been overwritten. The request may have expired, or this email already has a profile.</p><button onClick={async()=>{try{downloadRecovery(await convex.query(recoveryExport,{token:pending}));}catch{setError(true);}}}>Export original profile</button><button onClick={()=>{finishing.current=null;setLinkError(false);}}>Retry transfer</button><button onClick={()=>{if(window.confirm('Continue with this email account without transferring the original profile? Export the original first.')){sessionStorage.removeItem(pendingKey);setPending(null);setLinkError(false);}}}>Continue without transferring</button>{error&&<p role="alert">The original profile could not be exported. Keep this browser open and contact support.</p>}</>:<p role="status">Transferring your cards and notes…</p>}</main>;
 if(!state)return <div className="loading" role="status">{c.working}</div>;
 const pair=async()=>{
  const alphabet='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes=crypto.getRandomValues(new Uint8Array(8));
  const code=[...bytes].map(b=>alphabet[b%alphabet.length]).join('');
  return {code,...await createPair({code})};
 };
 return <Context.Provider value={{state,run:(tool,input={})=>mutation({tool,input}),cloud:true,ready:true,pair,signOut:logout,account}}>{children}</Context.Provider>;
}
function downloadRecovery(value:unknown){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:"application/json"}));const link=document.createElement("a");link.href=url;link.download="joyslip-recovery.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function RuntimeProvider({children,landing,demo=false}:{children:React.ReactNode;landing:(start:()=>void,busy:boolean)=>React.ReactNode;demo?:boolean}){
 const url=demo?undefined:process.env.NEXT_PUBLIC_CONVEX_URL;
 const client=useMemo(()=>url?new ConvexReactClient(url):null,[url]);
 return client
  ?<ConvexAuthProvider client={client}><Cloud landing={landing}>{children}</Cloud></ConvexAuthProvider>
  :<Local>{children}</Local>;
}
