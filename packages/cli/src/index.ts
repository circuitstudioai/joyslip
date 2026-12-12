import {mkdir} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {SqliteStore} from '../../store-sqlite/src/index.ts';
import {createService} from '../../core/src/service.ts';
import {library} from '../../core/src/library.generated.ts';

const folder=process.env.JOYSLIP_HOME??join(homedir(),'.joyslip');
await mkdir(folder,{recursive:true,mode:0o700});
const store=new SqliteStore(join(folder,'joyslip.sqlite'));
try{
 const [tool='get_card',raw='{}']=process.argv.slice(2);
 const run=createService(store,'local',library);
 const result=await run(tool,JSON.parse(raw));
 process.stdout.write(JSON.stringify(result,null,2)+'\n');
 if(result.code!=='ok')process.exitCode=1;
}catch{process.stderr.write('Unable to complete that request. Check the tool name and JSON input.\n');process.exitCode=1;}
finally{store.close();}
