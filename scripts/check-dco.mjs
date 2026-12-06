import {execFileSync} from 'node:child_process';
const base=process.argv[2];
if(!base||!/^[a-f0-9]{40,64}$/.test(base))throw new Error('Supply the pull request base commit SHA.');
const commits=execFileSync('git',['rev-list',`${base}..HEAD`],{encoding:'utf8'}).trim().split('\n').filter(Boolean);
for(const commit of commits){
 const body=execFileSync('git',['show','-s','--format=%B',commit],{encoding:'utf8'});
 if(!/^Signed-off-by: .+ <[^<>\s]+@[^<>\s]+>$/m.test(body))throw new Error(`DCO sign-off missing on ${commit}`);
}
console.log(`DCO trailers checked on ${commits.length} commits.`);
