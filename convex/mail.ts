// Only transactional sign-in mail. No marketing, inbox or provider response bodies in logs.
export function siteOrigin(){
 const value=process.env.SITE_URL;
 if(!value)throw new Error('Email sign-in is not configured');
 const url=new URL(value);
 if(url.username||url.password||url.search||url.hash||url.pathname!=='/'||(url.protocol!=='https:'&&!(url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname))))throw new Error('SITE_URL must be an exact HTTPS origin');
 return url.origin;
}
export async function sendSignInEmail({identifier,url,token}:{identifier:string;url:string;token:string}){
 const key=process.env.RESEND_API_KEY,from=process.env.SENDER_EMAIL;
 if(!key||!from||! /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(from))throw new Error('Email sign-in is not configured');
 const link=new URL(url);
 if(link.origin!==siteOrigin()||link.pathname!=='/')throw new Error('Unexpected sign-in origin');
 const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)))].map(b=>b.toString(16).padStart(2,'0')).join('');
 // The token is high-entropy and comes from Convex Auth, never from email HTML input.
 const escaped=url.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 for(let attempt=0;attempt<3;attempt++){
  let response:Response;
  try{response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json','Idempotency-Key':`joyslip-signin-${digest}`},body:JSON.stringify({from:`Joyslip <${from}>`,to:[identifier],subject:'Your Joyslip sign-in link',text:`Sign in to Joyslip: ${url}\nThis link expires in 15 minutes and works once. If you did not request it, ignore this email.`,html:`<h1>Your Joyslip sign-in link</h1><p><a href="${escaped}">Sign in to Joyslip</a></p><p>This link expires in 15 minutes and works once. If you did not request it, ignore this email.</p>`})});}
  catch{if(attempt===2)throw new Error('Email delivery did not complete');await new Promise(resolve=>setTimeout(resolve,250*(attempt+1)));continue;}
  if(response.ok){const result=await response.json();if(typeof result.id==='string')return;throw new Error('Email delivery did not complete');}
  if(attempt===2||(response.status!==429&&response.status<500))throw new Error('Email delivery did not complete');
  const retryAfter=response.headers.get('retry-after');
  const delay=retryAfter?(Number.isFinite(Number(retryAfter))?Number(retryAfter)*1000:Date.parse(retryAfter)-Date.now()):250*(attempt+1);
  // Do not immediately retry a long provider throttle; let the user retry later.
  if(!Number.isFinite(delay)||delay>2000)throw new Error('Email delivery is temporarily limited');
  await new Promise(resolve=>setTimeout(resolve,Math.max(0,delay)));
 }
}
