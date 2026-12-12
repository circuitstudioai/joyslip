import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js';
import {createMcpServer} from '../../mcp/src/server.ts';
import {SqliteStore} from '../../store-sqlite/src/index.ts';
import {createService} from '../src/service.ts';
import {library} from '../src/library.generated.ts';
import {toolSchemas} from '../src/engine.ts';
test('MCP advertises static schemas and executes the same core as the CLI',async()=>{
 const store=new SqliteStore(':memory:');
 const run=createService(store,'fixture',library,()=> '2026-12-06T12:00:00Z');
 const server=createMcpServer(run),client=new Client({name:'fixture',version:'1'});
 const [a,b]=InMemoryTransport.createLinkedPair();
 try{
 await server.connect(a);await client.connect(b);
 const listed=await client.listTools();assert.equal(listed.tools.length,Object.keys(toolSchemas).length);
 for(const tool of listed.tools){assert.ok(tool.title);assert.equal(typeof tool.annotations?.readOnlyHint,'boolean');assert.equal(typeof tool.inputSchema,'object');}
 const result=await client.callTool({name:'joyslip_get_card',arguments:{}});
 assert.deepEqual(JSON.parse((result.content as {text:string}[])[0]!.text),await run('get_card',{}));
 const deleted=await client.callTool({name:'joyslip_delete_all',arguments:{confirm:true}});assert.equal(deleted.isError,false);
 }finally{await client.close();await server.close();store.close();}
});
