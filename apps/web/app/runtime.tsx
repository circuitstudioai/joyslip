'use client';
import {createContext,useContext,useState,useMemo,useEffect,useCallback} from 'react';
import {ConvexAuthProvider,useAuthActions,useAuthToken} from '@convex-dev/auth/react';
import {ConvexReactClient,useConvexAuth,useMutation,useQuery} from 'convex/react';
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
const mutate=makeFunctionReference<'mutation',{tool:string;input:unknown},Result>('joyslip:run');
function Cloud({children,landing}:{children:React.ReactNode;landing:(start:()=>void,busy:boolean)=>React.ReactNode}){
 const {isAuthenticated,isLoading}=useConvexAuth();
 const token=useAuthToken();
 const {signIn,signOut}=useAuthActions();
 const [connecting,setConnecting]=useState(false),[error,setError]=useState(false);
 const [offline,setOffline]=useState(false);
 const [cached,setCached]=useState<{key:string;state:State}|null>(null);
 const state=useQuery(read,isAuthenticated?{}:'skip');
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
 const revoked=state===null;
 useEffect(()=>{if(revoked)void logout().catch(()=>setError(true));},[revoked,logout]);
 useEffect(()=>{
  if(isAuthenticated&&state&&cacheKey){
   try{localStorage.setItem(cacheKey,JSON.stringify(state));setCached({key:cacheKey,state});}catch{}
  }
 },[isAuthenticated,state,cacheKey]);
 if((offline||isLoading||state===undefined)&&cacheKey&&cached?.key===cacheKey){
  const run=async(tool:string):Promise<Result>=>['export','list_saved'].includes(tool)
   ?{code:'ok',value:cached.state}:{code:'offline'};
  return <Context.Provider value={{state:cached.state,cloud:true,ready:true,run}}>{children}</Context.Provider>;
 }
 if(!isAuthenticated){
  const start=()=>{
   setConnecting(true);setError(false);
   void signIn('anonymous').catch(()=>setError(true)).finally(()=>setConnecting(false));
  };
  return <>{landing(start,connecting||isLoading)}{error&&<p role="alert">{c.connection_error}</p>}</>;
 }
 if(!state)return <div className="loading" role="status">{c.working}</div>;
 const pair=async()=>{
  const alphabet='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const bytes=crypto.getRandomValues(new Uint8Array(8));
  const code=[...bytes].map(b=>alphabet[b%alphabet.length]).join('');
  return {code,...await createPair({code})};
 };
 return <Context.Provider value={{state,run:(tool,input={})=>mutation({tool,input}),cloud:true,ready:true,pair,signOut:logout}}>{children}</Context.Provider>;
}
export function RuntimeProvider({children,landing}:{children:React.ReactNode;landing:(start:()=>void,busy:boolean)=>React.ReactNode}){
 const url=process.env.NEXT_PUBLIC_CONVEX_URL;
 const client=useMemo(()=>url?new ConvexReactClient(url):null,[url]);
 return client
  ?<ConvexAuthProvider client={client}><Cloud landing={landing}>{children}</Cloud></ConvexAuthProvider>
  :<Local>{children}</Local>;
}
