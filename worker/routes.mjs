const directory=JSON.parse(assets['/vendors.json']);
const meta={version:directory.version,updated:directory.updated,profile_count:directory.profile_count,incident_stub_count:directory.vendors.filter(v=>v.incident_stub).length,incident_count:directory.incident_count,review_date:directory.review_date,coverage:directory.coverage,vendor_count:directory.vendors.length,channel_count:directory.vendors.reduce((n,v)=>n+v.channels.length,0),vendors_with_routes:directory.vendors.filter(v=>v.route_status==='routes_catalogued').length,discovery_only_count:directory.vendors.filter(v=>v.route_status==='needs_review').length,discovery_source_count:directory.discovery_sources.length,schema_url:'/schema.json'};
const types={'.css':'text/css; charset=utf-8','.html':'text/html; charset=utf-8','.json':'application/json; charset=utf-8','.csv':'text/csv; charset=utf-8','.txt':'text/plain; charset=utf-8','.md':'text/markdown; charset=utf-8'};
const typeOf=p=>p.endsWith('/')?types['.html']:types[p.slice(p.lastIndexOf('.'))]||'application/octet-stream';
const headers={...(sourceRevision?{'X-Directory-Revision':sourceRevision}:{}),'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Link':'</llms.txt>; rel="describedby", </index.md>; rel="alternate"; type="text/markdown", </vendors.json>; rel="alternate"; type="application/json"'};
const respond=(body,code=200,type='application/json; charset=utf-8',extra={})=>new Response(body,{status:code,headers:{...headers,'Content-Type':type,...extra}});
const json=(obj,code=200)=>respond(JSON.stringify(obj),code);
const norm=x=>String(x??'').trim().toLowerCase();
const supplierIdentityScope=q=>/^(?:td[ -]+synnex|tech[ -]+data)(?:[ -]|$)/.test(q)?'td-synnex':/^synnex (?:australia|au)(?:[ -]|$)/.test(q)?'synnex-australia':/^synnex (?:new zealand|nz)(?:[ -]|$)/.test(q)?'synnex-new-zealand':null;

const plainObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
const known=(input,keys)=>{if(!plainObj(input)||Object.keys(input).some(k=>!keys.includes(k))) throw new Error('Invalid arguments.');return input;};
const textArg=(value,name,max=160)=>{if(value===undefined||value===null)return '';if(typeof value!=='string'||value.length>max)throw new Error(name+' must be text under '+max+' characters.');return value.trim()};
const matchById=id=>directory.vendors.find(v=>v.vendor_id===norm(id));
const search=(input={})=>{
 const o=known(input,['query','category','scope','limit','offset','verification','hosting']);
 const q=norm(textArg(o.query,'query')),category=norm(textArg(o.category,'category')),scope=norm(textArg(o.scope,'scope'));
 const limit=o.limit??100, offset=o.offset??0, verification=norm(textArg(o.verification,'verification'));if(!Number.isInteger(offset)||offset<0||offset>100000)throw new Error('offset must be a nonnegative integer up to 100000.');if(verification&&!['routes_catalogued','needs_review'].includes(verification))throw new Error('Unknown verification filter.');
 if(!Number.isInteger(limit)||limit<1||limit>100)throw new Error('limit must be an integer from 1 to 100.');
 if(category&&!directory.vendors.some(v=>norm(v.category)===category))throw new Error('Unknown category.');
 if(scope&&!['security bulletin / incident','service status','trust / support'].includes(scope))throw new Error('Unknown notification scope.');
 const hosting=o.hosting
 if(hosting!==undefined&&!['cloud','self-hosted','both'].includes(hosting))throw new Error('Invalid hosting filter.')
 const identityScope=supplierIdentityScope(q);
 const matches=directory.vendors.flatMap(v=>{
  if(identityScope&&v.vendor_id!==identityScope)return [];
  if(hosting && !(hosting==='both'?v.profile?.hosting.length===2:v.profile?.hosting.includes(hosting)))return [];
  if(category&&norm(v.category)!==category)return [];if(verification&&v.route_status!==verification)return [];
  let channels=v.channels.filter(c=>!scope||norm(c.scope)===scope);
  let vm=[v.vendor,v.vendor_id,v.products,v.category,...v.aliases,...(v.csp_provider?['Microsoft CSP distributor indirect provider Tier 2 T2',v.csp_provider.status,v.csp_provider.regions]:[]),...(v.password_manager?['Password manager password vault credential vault',v.password_manager.kind,v.password_manager.status,v.password_manager.products]:[])].some(value=>norm(value).includes(q));
  if(q&&!vm)channels=channels.filter(c=>norm([c.label,c.url,c.scope,c.method,c.note,c.recipient].join(' ')).includes(q));
  if(v.route_status==='needs_review')return !scope&&(!q||vm)?[{...v,channels:[]}]:[];return channels.length?[{...v,channels}]:[];
 }).sort((a,b)=>a.vendor.localeCompare(b.vendor));
 const page=matches.slice(offset,offset+limit);return {...meta,total_matching_vendors:matches.length,returned_vendors:page.length,offset,next_offset:offset+page.length<matches.length?offset+page.length:null,truncated:offset+page.length<matches.length,vendors:page};
};
function vendorNames(value,optional=false){if(value===undefined&&optional)return [];if(!Array.isArray(value)||value.length>50||value.length===0&&!optional)throw new Error('vendors must contain 1–50 vendor names.');if(value.some(v=>typeof v!=='string'||!v.trim()||v.length>100))throw new Error('Each vendor name must be a nonempty string of at most 100 characters.');return value.map(v=>v.trim());}
function matchStack(names){
 return names.map(name=>{
  const n=norm(name);
  const direct=directory.vendors.filter(v=>norm(v.vendor)===n||norm(v.vendor_id)===n);
  const exact=direct.length?direct:directory.vendors.filter(v=>v.aliases.some(k=>norm(k)===n));
  // Match within a field, not across adjacent alias/name fields. Explicit TD/Tech Data descriptions cannot fall back to the unrelated Synnex distributor.
  const identityScope=supplierIdentityScope(n);
  const candidates=exact.length?exact:directory.vendors.filter(v=>(!identityScope||v.vendor_id===identityScope)&&[v.vendor,v.vendor_id,v.products,...v.aliases].some(value=>norm(value).includes(n))).slice(0,8);
  return {input:name,status:exact.length===1?'exact':candidates.length?'candidate':'unknown',matches:candidates,explanation:exact.length===1?'Exact directory name or alias. Confirm the product and applicable route; needs_review or empty channels means no reviewed route yet.':candidates.length?'Possible matches only; verify before monitoring.':'No matching vendor. Do not infer that no notification route exists.'};
 });
}
const string=(description,maxLength=160)=>({type:'string',description,maxLength});
const arr={type:'array',items:{type:'string',maxLength:100,minLength:1},minItems:1,maxItems:50};
const tool=(name,description,properties,required=[])=>({name,description,inputSchema:{type:'object',properties,required,additionalProperties:false},annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}});
const tools=[
 tool('search_vendor_sources','Find MSP vendor names and reviewed notification sources. Discovery-only entries have no reviewed routes. Distinguish status, security and trust/support routes. Paginate using offset. Read-only.',{query:string('Vendor name, product, alias, or method'),category:string('Exact category'),hosting:{type:'string',enum:['cloud','self-hosted','both'],description:'Filter reviewed products by available hosting. Both requires both options across the portfolio.'},scope:{type:'string',enum:['Security bulletin / incident','Service status','Trust / support']},limit:{type:'integer',minimum:1,maximum:100},offset:{type:'integer',minimum:0,maximum:100000},verification:{type:'string',enum:['routes_catalogued','needs_review']}}),
 tool('get_vendor_sources','Return a vendor record by stable ID with official routes, sources and a researched profile when available. Missing history or routes are coverage gaps.',{vendor_id:string('Stable vendor id, for example connectwise',100)},['vendor_id']),
 tool('match_vendor_stack','Match up to 50 vendor/product names to directory entries. Returns exact, candidate or unknown status and sources. No client identifiers or secrets.',{vendors:arr},['vendors']),
 tool('get_monitoring_prompt','Return a copy-ready monitoring-plan prompt, optionally tailored to a supplied list of vendor names. Does not create schedules or subscribe.',{vendors:arr})
];
function runTool(name,input={}){
 if(name==='search_vendor_sources')return search(input);
 if(name==='get_vendor_sources'){const a=known(input,['vendor_id']);const id=textArg(a.vendor_id,'vendor_id',100);if(!id)throw new Error('vendor_id required');const vendor=matchById(id);if(!vendor)throw new Error('Vendor ID not found. Use search_vendor_sources.');return {...meta,vendor};}
 if(name==='match_vendor_stack'){const a=known(input,['vendors']);return {...meta,matches:matchStack(vendorNames(a.vendors))};}
 if(name==='get_monitoring_prompt'){const a=known(input,['vendors']);const names=vendorNames(a.vendors,true);return {prompt:assets['/monitoring-prompt.txt'].trim()+(names.length?'\n\nMy vendor stack: '+names.join(', '):''),actions_authorised:false,resources:['/llms.txt','/vendors.json','/agent-guide.md']};}
 throw new Error('Unknown tool');
}
function rpcError(id,code,message){return json({jsonrpc:'2.0',id:id??null,error:{code,message}})}
async function mcp(req){
 if(req.method!=='POST')return respond('POST only',405,'text/plain; charset=utf-8',{Allow:'POST'});
 let input;try{if(Number(req.headers.get('content-length')||0)>65536)return json({error:'Request too large'},413);const body=await req.text();if(body.length>65536)return json({error:'Request too large'},413);input=JSON.parse(body);}catch{return rpcError(null,-32700,'Parse error');}
 if(!plainObj(input)||input.jsonrpc!=='2.0'||typeof input.method!=='string')return rpcError(input?.id,-32600,'Invalid request');
 const {method,id,params}=input;
 if(id===undefined&&method.startsWith('notifications/'))return new Response(null,{status:202});
 let result;
 if(method==='server/discover'){result={supportedVersions:['2026-07-28'],capabilities:{tools:{}}};}
 else if(method==='initialize'){result={protocolVersion:params?.protocolVersion||'2026-07-28',capabilities:{tools:{}},serverInfo:{name:'msp-security-notices',version:directory.version}};}
 else if(method==='ping'){result={};}
 else if(method==='tools/list'){result={tools};}
 else if(method==='tools/call'){
   try{const args=params??{};if(!plainObj(args)||typeof args.name!=='string')throw new Error('Tool name required.');/* Protocol envelope metadata, including _meta, is not a tool argument. Validate only arguments against each tool schema. */const output=runTool(args.name,args.arguments??{});result={content:[{type:'text',text:JSON.stringify(output)}],isError:false};}
   catch(e){result={isError:true,content:[{type:'text',text:e.message||'Invalid arguments'}]};}
 }
 else return rpcError(id,-32601,'Method not found');
 return json({jsonrpc:'2.0',id:id??null,result});
}
const incidentList=JSON.parse(assets['/incidents.json']);
const incidentParams=JSON.parse(assets['/openapi.json']).paths['/api/v1/incidents'].get.parameters;
function filterIncidents(params) {
  const filters={};
  for (const [name,value] of params){
    const spec=incidentParams.find(p=>p.name===name);
    if(!spec)throw new Error('Unknown filter.');
    if(Object.hasOwn(filters,name))throw new Error('Duplicate filter.');
    if(!value.trim()||spec.schema.enum&&!spec.schema.enum.includes(value))throw new Error('Invalid '+name+'.');
    filters[name]=value;
  }
  const vendor=filters.vendor_id&&matchById(filters.vendor_id);
  if(filters.vendor_id&&!vendor)return json({error:'Vendor not found'},404);
  const incidents=incidentList.incidents.filter(e=>
    (!vendor||(vendor.profile||vendor.incident_stub)&&Object.hasOwn(e.affects,vendor.vendor_id))&&
    (!filters.hosting||filters.hosting===e.hosting||e.hosting==='both'&&['self-hosted','cloud'].includes(filters.hosting))&&
    (!filters.severity||filters.severity===e.severity)&&(!filters.status||filters.status===e.status));
  return json({...incidentList,incidents,total_matching_incidents:incidents.length,
    ...(vendor?{vendor_id:vendor.vendor_id,profile_reviewed:!!vendor.profile}:{})});
}
export default {async fetch(req){
 const url=new URL(req.url);const path=url.pathname;
 if(path==='/mcp')return mcp(req);
 if(!['GET','HEAD'].includes(req.method))return respond('Read-only resource',405,'text/plain; charset=utf-8',{Allow:'GET, HEAD'});
 let res;
 try{
 if(path==='/api/v1/vendors'){
   const a={};for(const [key,value] of url.searchParams){const k=key==='q'?'query':key;if(!['query','category','scope','limit','offset','verification','hosting'].includes(k))throw new Error('Unknown filter.');if(Object.hasOwn(a,k))throw new Error('Duplicate filter.');a[k]=['limit','offset'].includes(k)?Number(value):value;}
   res=json(search(a));
 }else if(path.startsWith('/api/v1/vendors/')){
   const id=decodeURIComponent(path.slice('/api/v1/vendors/'.length));const v=matchById(id);res=v?json({...meta,vendor:v}):json({error:'Vendor not found'},404);
 }else if(path==='/api/v1/incidents')res=filterIncidents(url.searchParams);
 else if(path==='/api/v1/meta')res=json(meta);
 else if(path==='/api/v1/monitoring-prompt')res=respond(assets['/monitoring-prompt.txt'],200,'text/plain; charset=utf-8');
 else {
   const file=path==='/' ? '/index.html' : path;
   if (Object.hasOwn(assets,file)) {
     const vendor = /^\/vendors\/([a-z0-9-]+)\/$/.exec(file);
     const links=file==='/research/'?{Link:'</llm.txt>; rel="alternate"; type="text/plain"'}:
       file==='/coverage/'?{Link:'</coverage.json>; rel="alternate"; type="application/json"'}:
       file==='/compare/'?{Link:'</compare.md>; rel="alternate"; type="text/markdown", </compare.json>; rel="alternate"; type="application/json"'}:
       vendor?{Link:'</vendors/'+vendor[1]+'.md>; rel="alternate"; type="text/markdown", </api/v1/vendors/'+vendor[1]+'>; rel="alternate"; type="application/json"'}:{};
     res=respond(assets[file],200,typeOf(file),links);
   } else if (!file.endsWith('/') && Object.hasOwn(assets,file+'/')) {
     res=respond('',308,'text/plain; charset=utf-8',{Location:file+'/'+url.search});
   } else res=respond('Not found',404,'text/plain; charset=utf-8');
 }
 }catch(e){res=json({error:e.message||'Invalid arguments'},400)}
 return req.method==='HEAD'?new Response(null,{status:res.status,headers:res.headers}):res;
}};
