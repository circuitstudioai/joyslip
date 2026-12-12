// Development only. Generate keys in memory and send them directly to the local backend.
import {generateKeyPairSync} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
const env=readFileSync('.env.local','utf8');
if(!env.includes('CONVEX_URL=http://127.0.0.1:'))throw new Error('This helper only configures a local backend.');
const {privateKey,publicKey}=generateKeyPairSync('rsa',{modulusLength:2048});
const pem=privateKey.export({format:'pem',type:'pkcs8'});
const jwk=publicKey.export({format:'jwk'});
for(const [name,value] of Object.entries({JWT_PRIVATE_KEY:pem,JWKS:JSON.stringify({keys:[{...jwk,use:'sig',alg:'RS256'}]}),SITE_URL:'http://127.0.0.1:4210'})){
 const result=spawnSync('npx',['convex','env','set',name],{input:value,encoding:'utf8',env:{...process.env,CONVEX_AGENT_MODE:'anonymous'}});
 if(result.status!==0)throw new Error(`Unable to set ${name}; value was not logged.`);
 console.log(`Configured ${name} on the local backend.`);
}
