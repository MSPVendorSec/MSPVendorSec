import assert from 'node:assert/strict';
import app from '../dist/server/index.js';

const host='https://example.test';
const get=async(p,method='GET')=>app.fetch(new Request(host+p,{method}));
const post=async(method,params={})=>{const r=await app.fetch(new Request(host+'/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})}));assert.equal(r.status,200);return r.json()};
const routes=['/','/llms.txt','/llm.txt','/llms-full.txt','/index.md','/agent-guide.md','/vendors.json','/discovery-sources.json','/vendors.csv','/schema.json','/monitoring-prompt.txt','/openapi.json','/api/v1/meta','/api/v1/vendors','/api/v1/monitoring-prompt'];
for(const path of routes){const r=await get(path);assert.equal(r.status,200,path);assert((await r.text()).length>0,path)}
const d=await (await get('/vendors.json')).json();const stats=await (await get('/api/v1/meta')).json();
assert.equal(d.vendors.length,stats.vendor_count);
assert.equal(d.vendors.filter(v=>v.route_status==='needs_review').length,stats.discovery_only_count);
assert.equal(d.vendors.filter(v=>v.route_status==='routes_catalogued').length,stats.vendors_with_routes);
assert.equal(d.discovery_sources.length,stats.discovery_source_count);
assert(d.vendors.filter(v=>v.route_status==="needs_review").every(v=>v.channels.length===0&&v.checked===null&&v.discovery_sources.length));assert.equal(d.vendors.reduce((n,v)=>n+v.channels.length,0),stats.channel_count);
assert.equal(new Set(d.vendors.map(v=>v.vendor_id)).size,stats.vendor_count);assert.equal(new Set(d.vendors.flatMap(v=>v.channels.map(c=>c.channel_id))).size,stats.channel_count);
assert.deepEqual((await (await get('/api/v1/vendors/connectwise')).json()).vendor,d.vendors.find(v=>v.vendor_id==='connectwise'));
const filtered=await (await get('/api/v1/vendors?q=ConnectWise&scope=Security%20bulletin%20%2F%20incident')).json();assert(filtered.vendors.every(v=>v.channels.every(c=>c.scope==='Security bulletin / incident')));
assert.equal((await get('/api/v1/vendors?limit=0')).status,400);assert.equal((await get('/api/v1/vendors/missing')).status,404);
assert.equal((await get('/vendors.json','POST')).status,405);
const discovered=await post('server/discover');assert(discovered.result.supportedVersions.includes('2026-07-28'));
const listed=await post('tools/list');assert.equal(listed.result.tools.length,4);
const call=async(name,args)=>{const r=await post('tools/call',{name,arguments:args});assert(!r.result.isError);return JSON.parse(r.result.content[0].text)};
const hostingChoices=['cloud','self-hosted','both']
const search=listed.result.tools.find(t=>t.name==='search_vendor_sources')
assert.deepEqual(search.inputSchema.properties.hosting.enum,hostingChoices)
for(const hosting of hostingChoices){
  const expected=d.vendors.filter(v=>hosting==='both'?v.profile?.hosting.length===2:v.profile?.hosting.includes(hosting)).map(v=>v.vendor_id).sort()
  const limit=50
  for(const page of [
    async offset=>(await get('/api/v1/vendors?hosting='+hosting+'&limit='+limit+'&offset='+offset)).json(),
    offset=>call('search_vendor_sources',{hosting,limit,offset})
  ]){
    const found=[]
    let offset=0
    do{
      const result=await page(offset)
      assert.equal(result.total_matching_vendors,expected.length)
      assert.equal(result.offset,found.length)
      found.push(...result.vendors.map(v=>v.vendor_id))
      assert(result.next_offset===null || result.next_offset>offset && result.next_offset<expected.length)
      offset=result.next_offset
    }while(offset!==null)
    assert.deepEqual(found.sort(),expected)
  }
}
for(const filter of ['hosting=cloud&hosting=self-hosted','hosting=','hosting=unknown','hosting=saas'])assert.equal((await get('/api/v1/vendors?'+filter)).status,400)
const invalidHosting=await post('tools/call',{name:'search_vendor_sources',arguments:{hosting:'saas'}})
assert(invalidHosting.result.isError)
const matched=await call('match_vendor_stack',{vendors:['ScreenConnect','Keeper','AvePoint','Made-up Vendor']});assert.deepEqual(matched.matches.map(m=>m.status),['exact','exact','exact','unknown']);
const sr=await call('search_vendor_sources',{query:'CIPP',scope:'Security bulletin / incident'});assert.equal(sr.vendors[0].vendor_id,'cipp');assert(sr.vendors[0].channels.some(c=>c.label==='Security notification policy'));
const unresolved=d.vendors.find(v=>v.route_status==='needs_review')
if(unresolved){
  const discovery=await call('search_vendor_sources',{query:unresolved.vendor_id,verification:'needs_review',limit:100})
  const found=discovery.vendors.find(v=>v.vendor_id===unresolved.vendor_id)
  assert.equal(found.vendor,unresolved.vendor)
  assert.equal(found.channels.length,0)
  assert(found.discovery_sources.length>=1)
}
const dmatch=await call('match_vendor_stack',{vendors:['DefensX','Huntress ITDR','Dropsuite','Neo Agent']});assert.deepEqual(dmatch.matches.map(m=>m.status),['exact','exact','exact','exact']);assert.equal(dmatch.matches[2].matches[0].route_status,d.vendors.find(v=>v.vendor_id==='dropsuite').route_status);
const scopeNoDiscovery=await (await get('/api/v1/vendors?verification=needs_review&scope=Service%20status')).json();assert.equal(scopeNoDiscovery.total_matching_vendors,0);
const paged=[];let offset=0;do{const page=await (await get('/api/v1/vendors?limit=100&offset='+offset)).json();paged.push(...page.vendors.map(v=>v.vendor_id));offset=page.next_offset}while(offset!==null);assert.equal(paged.length,stats.vendor_count);assert.equal(new Set(paged).size,stats.vendor_count);
assert.equal(dmatch.matches[2].matches[0].vendor_id,'dropsuite');
assert.equal(dmatch.matches[2].matches[0].related_profile_id,'ninjaone');
const fromThirdParty=await call('match_vendor_stack',{vendors:['CyberQP','Ingram Micro','Okta','Token Ring']});assert(fromThirdParty.matches.every(m=>m.status==='exact'&&m.matches[0].discovery_sources.some(s=>s.source_kind==='third_party_directory')));assert(fromThirdParty.matches.every(m=>m.matches[0].channels.length===d.vendors.find(v=>v.vendor_id===m.matches[0].vendor_id).channels.length));const getv=await call('get_vendor_sources',{vendor_id:'zendesk'});assert(getv.vendor.channels.some(c=>c.recipient?.includes('Admin')));
const prompt=await call('get_monitoring_prompt',{vendors:['ConnectWise','Keeper','AvePoint']});assert(prompt.prompt.endsWith('My vendor stack: ConnectWise, Keeper, AvePoint'));assert(prompt.prompt.includes('Do not enrol'));assert(prompt.actions_authorised===false);
const platformMeta=await post('tools/call',{name:'get_vendor_sources',arguments:{vendor_id:'connectwise'},_meta:{'progressToken':'test'},context:{example:true}});assert(!platformMeta.result.isError);assert.equal(JSON.parse(platformMeta.result.content[0].text).vendor.vendor_id,'connectwise');
const bad=await post('tools/call',{name:'search_vendor_sources',arguments:{limit:-1}});assert(bad.result.isError===true);
const unknown=await post('tools/call',{name:'subscribe_vendor',arguments:{vendor:'Microsoft'}});assert(unknown.result.isError===true);
const page=await (await get('/')).text();assert(page.includes('rel="describedby" href="/llms.txt"'));const embedded=JSON.parse(page.match(/<script id="data" type="application\/json">(.*?)<\/script>/s)[1]);assert.deepEqual(embedded,d.vendors.map(({reach,profile,incident_stub,...v})=>({...v,detailed:!!profile,stub:!!incident_stub,records:(profile??incident_stub)?.incidents.length??0})));
console.log('Verified export parity, REST pagination, filters, all four MCP tools and denied writes.');
