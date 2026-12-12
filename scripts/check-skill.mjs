import {readFileSync,readdirSync} from 'node:fs';
const files=readdirSync('skill/joyslip',{recursive:true});
if(files.some(path=>String(path).split('/').includes('scripts')))throw new Error('Skill must not contain scripts.');
const text=readFileSync('skill/joyslip/SKILL.md','utf8');
if(!text.startsWith('---\n')||!text.includes('name: joyslip'))throw new Error('Skill metadata missing.');
if(/\b(curl|wget|npm install|pip install)\b|https?:\/\/\S+\.(zip|tar|gz)\b/i.test(text))throw new Error('Skill contains downloads or install commands.');
console.log('Instructions-only skill boundary checked. Host installation remains separately verified.');
