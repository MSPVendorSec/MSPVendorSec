import {test} from 'node:test'
import assert from 'node:assert/strict'
import app from '../dist/server/index.js'
import {read, readDirectory, assemble, prioritise, priorityUnits, vendorRole, valid, parseYaml, splitMarkdown, checkLinks, selectEvents, severities, hostingTypes, hostingOptions} from '../scripts/catalogue.mjs'
import {draft} from '../scripts/new.mjs'
import {csvCell,incidentCsv} from '../scripts/exports.mjs'
import {vendorPage,esc} from '../templates/pages.mjs'

const root = 'https://example.test'
const get=(path,method='GET')=>app.fetch(new Request(root+path,{method}))
const json=async path=>(await get(path)).json()
const model=assemble(readDirectory())
const {vendors}=model.directory
const full=new Map(model.profiles.map(v=>[v.vendor_id,v]))

test('read-only search, matching, prompts and REST contracts', async()=>{await import('../scripts/test-agent-routes.mjs')})
test('directory client in a DOM double',async()=>{await import('../scripts/test-directory-ui.mjs')})

test('generated snapshot, comparison order and unique event export agree with content',async()=>{
  assert.deepEqual(await json('/vendors.json'),model.directory)
  assert.deepEqual((await json('/profiles.json')).vendors,model.profiles)
  assert.equal(model.directory.profile_count,full.size)
  assert.equal(full.size,model.profiles.length)
  assert.deepEqual(model.profiles.slice(0,model.config.profile_limit),model.top)
  const extras=model.profiles.slice(model.top.length)
  assert(extras.length>=32)
  for (const v of extras) {
    assert.equal(v.profile.rank,null)
    assert.equal(v.profile.selection,'incident')
    assert(v.profile.incidents.length && !v.incident_stub)
    assert.deepEqual(v.profile.incidents,model.events.filter(e=>Object.hasOwn(e.affects,v.vendor_id)))
    assert.equal(v.profile.age_years,v.profile.age_as_of_year-v.profile.since)
  }
  const {incidents}=await json('/incidents.json')
  assert.deepEqual(incidents,model.events)
  assert.equal(incidents.length,new Set(incidents.map(e=>e.id)).size)
  assert.equal(model.top.length,model.config.profile_limit)
  for(const [i,v] of model.top.entries()){
    assert.equal(v.profile.rank,i+1)
    assert(priorityUnits.includes(v.reach.unit))
    assert.equal(v.profile.age_years,v.profile.age_as_of_year-v.profile.since)
    if(i){
      const prev=model.top[i-1].reach
      if(prev.unit===v.reach.unit) assert(v.reach.value<=prev.value)
      else assert(priorityUnits.indexOf(prev.unit)<priorityUnits.indexOf(v.reach.unit))
    }
    assert.deepEqual(v.profile.incidents,incidents.filter(e=>Object.hasOwn(e.affects,v.vendor_id)))
  }
  const prominent=await (await get('/')).text()
  const table=prominent.split('class="rank-table"')[1]
  const extraTable=prominent.split('class="rank-table"')[2]
  for (const v of extras) {
    assert(!table.includes('href="'+v.page_url+'"'))
    assert(extraTable.includes('href="'+v.page_url+'"'))
  }
  let previous=-1
  for(const v of model.top){
    const pos=table.indexOf('href="'+v.page_url+'"')
    assert(pos>previous,v.vendor_id)
    previous=pos
  }
  assert(!prominent.includes('{{'))
})

test('all HTML, Markdown, API and HEAD views resolve, cross-links agree and unknowns stay unknown',async()=>{
  for(const v of vendors){
    const res=await get(v.page_url)
    assert.equal(res.status,200,v.vendor_id)
    assert.match(res.headers.get('Content-Type'),/^text\/html/)
    assert.match(res.headers.get('Link'),/text\/markdown/)
    const page=await res.text()
    assert.equal((page.match(/<h1>/g)||[]).length,1)
    const ids=[...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
    assert.equal(ids.length,new Set(ids).size,'Duplicate DOM id for '+v.vendor_id)
    const md=await (await get('/vendors/'+v.vendor_id+'.md')).text()
    assert(md.includes(v.vendor_id))
    const api=await json('/api/v1/vendors/'+v.vendor_id)
    assert.deepEqual(api.vendor,v)
    const head=await get(v.page_url,'HEAD')
    assert.equal(head.status,200)
    assert.equal(await head.text(),'')
    assert.equal(page.includes('id="history"'),!!(v.profile||v.incident_stub))
    assert(page.includes('/research/?vendor='+v.vendor_id))
    assert(md.includes('/research/?vendor='+v.vendor_id))
    assert.equal(page.includes('id="products"'),!!v.profile)
    for(const c of v.channels) assert(md.includes(c.url))
    if(v.profile){
      assert(page.includes('Estimated reach'))
      assert(page.includes('<span>Founded</span><strong>'+v.profile.since+'</strong>'))
      assert(md.includes('Founded '+v.profile.since))
      assert(page.includes(v.profile.since.toString()))
      assert(page.includes(esc(v.profile.hosting_note)),v.vendor)
      assert(md.includes('**Hosting options**'))
      for(const {url} of v.profile.hosting_sources) {
        assert(page.includes(esc(url)),url)
        assert(md.includes(url),url)
      }
      for(const group of v.profile.products){
        const term=page.split('<dt>'+esc(group.area)+'<span class="group-hosting">')[1]
        assert(term?.split('</dt>')[0].includes('class="hosting host-'+group.hosting+'"'),group.area)
      }
      if(v.profile.staff) {
        assert(md.includes(v.profile.staff.source))
        assert(page.includes(v.profile.staff.size))
      }
    }
    if(v.profile||v.incident_stub){
      assert(!(v.profile&&v.incident_stub))
      if(v.incident_stub){
        assert(page.includes('Incident stub'))
        assert(md.includes('Incident stub'))
        assert(v.incident_stub.incidents.length>0)
        assert.deepEqual(v.incident_stub.incidents,model.events.filter(e=>Object.hasOwn(e.affects,v.vendor_id)))
      }
      for(const event of (v.profile??v.incident_stub).incidents){
        assert(page.includes('id="'+event.id+'"'))
        const row=page.split('id="'+event.id+'"')[1].split('</article>')[0]
        const scope=event.affects[v.vendor_id]
        const shown=scope.startsWith(v.vendor+' ')?scope:v.vendor+' · '+scope
        assert(row.replace(/<\/?strong>/g,'').includes(esc(shown)),event.id)
        assert.equal(row.includes('>Integration only</span>'),event.integration_only?.includes(v.vendor_id)??false)
        assert(!row.includes('<strong>'+esc(v.vendor)+'</strong> · '+esc(v.vendor)+' · '))
        assert(md.includes(event.id))
        assert(md.includes('**Severity · '+event.severity+'**'))
        assert(row.includes('class="severity sev-'+event.severity+'"'),event.id)
        assert(row.includes(esc(event.severity_reason)),event.id)
        assert(row.includes('class="hosting host-'+event.hosting+'"'),event.id)
        assert(row.includes(esc(event.hosting_note)),event.id)
        assert(md.includes('**Affected hosting · '))
        for(const source of event.sources) assert(md.includes(source.url))
      }
      if(v.profile&&!v.profile.incidents.length) assert(page.includes('No qualifying public incident'))
    } else if(v.related_profile_id){
      const group=full.get(v.related_profile_id)
      assert(group?.profile,v.vendor)
      assert(page.includes('href="'+group.page_url+'">'+esc(group.vendor)+' profile and incident history'),v.vendor)
      assert(md.includes('related profile and incident history') && md.includes(group.page_url))
      assert(!model.events.some(e=>Object.hasOwn(e.affects,v.vendor_id)))
    } else assert(page.includes('outside the current profile review'))
  }
  assert.equal((await get('/vendors/missing/')).status,404)
  assert.equal((await get('/vendors/missing.md')).status,404)
  assert.equal((await get('/vendors/pax8')).headers.get('Location'),'/vendors/pax8/')
  assert.equal((await get('/vendors/pax8/','PUT')).status,405)
  assert.match((await get('/directory.css')).headers.get('Content-Type'),/^text\/css/)
  assert.equal((await get('/methodology/')).status,200)
  assert.equal((await get('/api/v1/vendors?limit=2&limit=3')).status,400)
})

test('offline guide has all featured profiles, citations and valid local targets',()=>{
  const page=read('preview/MSP-vendor-profiles.html')
  assert(!/<script\b|<iframe\b|<img\b|href="\/|file:\/|localhost|C:\\Users\\|appgprj_/i.test(page))
  const ids=[...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,new Set(ids).size)
  for(const [,hash] of page.matchAll(/href="#([^"]+)"/g)) assert(ids.includes(hash),hash)
  for(const v of vendors.filter(v=>v.profile||v.incident_stub)) assert(ids.includes(v.vendor_id))
  assert.equal((page.match(/class="profile"/g)||[]).length,model.profiles.length)
})

test('a parent, mixed count or specialist with a larger number cannot displace a qualifying company',()=>{
  const v=(vendor_id,value,unit='msps',focus='platform')=>({vendor_id,reach:{value,unit,focus}})
  const r=prioritise([v('b',3),v('a',3),v('c',5,'msps','marketplace'),v('d',9,'customers'),v('e',10,'msps','group'),v('f',11,'msps','specialist')])
  assert.deepEqual(r.map(x=>x.vendor_id),['c','a','b'])
})

test('a shared incident keeps one primary role and distinct indirect vendor roles',()=>{
  const sample={...model.events[0],kind:'exploitation',affects:{server:'intrusion',tool:'agent',link:'connection'},
    misuse_only:['tool'],integration_only:['link']}
  valid('incident',sample,'example.md')
  assert.equal(vendorRole(sample,'server'),'exploitation')
  assert.equal(vendorRole(sample,'tool'),'misuse')
  assert.equal(vendorRole(sample,'link'),'integration')
  const indirect={...sample,third_party_only:['tool']}
  assert.throws(()=>valid('incident',indirect,'collision.md'),/collision\.md/)
  const shared=model.events.find(e=>e.id==='2020-12-solarwinds-msp-information')
  assert.equal(vendorRole(shared,'solarwinds'),'vendor')
  assert.equal(vendorRole(shared,'n-able'),'third-party')
  assert.equal(model.events.filter(e=>e.id===shared.id).length,1)
  assert(incidentCsv([shared]).trimEnd().endsWith(',,n-able'))
  for (const patch of [
    {misuse_only:['other']},{misuse_only:['tool','tool']},{misuse_only:[]},
    {misuse_only:['link']},{misuse_only:['tool','server']},{kind:'misuse'}
  ]) assert.throws(()=>valid('incident',{...sample,...patch},'example.md'),/example\.md/)
})

test('mixed incidents retain their primary event on the chart and identify tool misuse across exports',async()=>{
  const index=await (await get('/incidents/')).text()
  const csv=await (await get('/incidents.csv')).text()
  const offline=read('preview/MSP-vendor-profiles.html')
  assert(csv.split('\r\n')[0].endsWith(',misuse_only,third_party_only'))
  for (const event of model.events.filter(e=>e.misuse_only)) {
    const record=csv.split('\r\n').find(line=>line.startsWith(event.id+','))
    assert(record?.endsWith(','+event.misuse_only.join(' | ')+','+(event.third_party_only||[]).join(' | ')),event.id)
    const entries=index.split('<article class="index-entry"').slice(1)
      .map(part=>part.split('</article>')[0]).filter(row=>row.includes('/#'+event.id+'"'))
    const active=Object.keys(event.affects).filter(id=>full.has(id))
    assert.equal(entries.length,1,event.id)
    assert(entries[0].includes('omit_all_all'))
    for (const id of active) {
      const tool=event.misuse_only.includes(id)
      const page=await (await get('/vendors/'+id+'/')).text()
      const md=await (await get('/vendors/'+id+'.md')).text()
      const web=page.split('id="'+event.id+'"')[1].split('</article>')[0]
      const portable=offline.split('id="'+id+'-'+event.id+'"')[1].split('</article>')[0]
      for(const view of [web,portable])assert.equal(view.includes('>Misuse or impersonation</span>'),tool)
      assert.equal(md.includes(event.id+' · '+event.date_basis+' date · misuse ·'),tool)
      const anchor='href="/vendors/'+id+'/#'+event.id+'">'+esc(full.get(id).vendor)+'</a>'
      assert.equal(entries[0].includes(anchor+' <small>(tool misuse)</small>'),tool)
    }
  }
})

test('bad facts, unreferenced incidents and malformed YAML fail before publishing',()=>{
  const e=model.events[0]
  for(const patch of [{date:'2026-02-30'},{checked:'1990-04-02'},{sources:[]},{status:'rumour'},{integration_only:['unknown']},{integration_only:Object.keys(e.affects)},{severity:undefined},{severity:'severe'},{severity:'High'},{hosting:undefined},{hosting:'hosted'},{hosting:'FILL_ME'},{hosting_note:undefined},{hosting_note:'  '},{severity_reason:undefined},{severity_reason:'   '},{typo:true},{sources:[{label:'Not an HTTPS page',url:'javascript:noop()'}]}]){
    assert.throws(()=>valid('incident',{...e,...patch},'bad.md'),/bad\.md/)
  }
  assert.throws(()=>checkLinks([{...e,affects:{unknown:'unknown'}}],full),/unknown/)
  assert.throws(()=>checkLinks([e,e],full),/duplicate/)
  assert.throws(()=>parseYaml('k: yes\nk: no','bad.yaml'),/bad.yaml/)
  assert.throws(()=>parseYaml('a: &a [ok]\nb: *a','bad.yaml'),/bad.yaml/)
  assert.throws(()=>splitMarkdown('no header','oops.md'),/front matter/)
  assert.throws(()=>valid('reach',{...model.top[0].reach,value:-1},'bad.yaml'),/bad.yaml/)
})

test('Markdown content and spreadsheet exports handle unsafe input as text',()=>{
  const v=structuredClone(model.top[0])
  v.vendor='</h1><script>alert(1)</script>'
  v.profile.summary='**Note** <img src="x"> [click](javascript:noop) ![image](https://example.test/img)'
  const page=vendorPage(v,new Map(vendors.map(v=>[v.vendor_id,v.vendor])),model.config)
  assert(!/<script|<img|href="javascript:/.test(page))
  assert(page.includes('<strong>Note</strong>'))
  assert.equal(csvCell('=1+1'),"'=1+1")
  assert.equal(csvCell('a,"b"'),'"a,""b"""')
})


test('one new file updates multiple histories without claiming a new general review',()=>{
  const [a,b]=model.top.map(v=>v.vendor_id)
  const active=new Map([[a,{profile:{incident_review:{checked:'2001-01-01'}}}]])
  const all=new Set([a,b])
  const event={...model.events[0],affects:{[a]:'A service',[b]:'A related product'}}
  const privateHistory={...event,id:'2019-01-history',date:'2019-01',title:'Earlier record',affects:{[b]:'Other service'}}
  assert.deepEqual(selectEvents([event,privateHistory],all,active),[event])
  assert.deepEqual(selectEvents([event,privateHistory],all,all),[event,privateHistory])
  assert.equal(active.get(a).profile.incident_review.checked,'2001-01-01')
  assert.throws(()=>selectEvents([privateHistory],active,active),/unknown vendor/)
})

test('authoring helpers produce parseable, evidence-required drafts for valid IDs only',()=>{
  const options={...model,discovery:model.directory.discovery_sources,vendors}
  const [a,b]=model.top.map(v=>v.vendor_id)
  const doc=draft(['incident',a+','+b,'2024-02-29','two-products'],options)
  assert.equal(doc.file,'content/incidents/2024-02-29-two-products.md')
  const result=splitMarkdown(doc.content,doc.file)
  assert.deepEqual(Object.keys(result.affects),[a,b])
  assert.equal(result.severity,'FILL_ME')
  assert.equal(result.severity_reason,'FILL_ME')
  assert.equal(result.hosting,'FILL_ME')
  assert.equal(result.hosting_note,'FILL_ME')
  assert.throws(()=>valid('incident',{...result,id:'draft'},doc.file),/unfinished/)
  const candidate=draft(['profile',a],options)
  const p=splitMarkdown(candidate.content,candidate.file)
  assert.equal(p.products[0].hosting,'FILL_ME')
  assert.equal(p.selection,undefined)
  const extra=draft(['profile','zerotier'],options)
  assert.equal(splitMarkdown(extra.content,extra.file).selection,'incident')
  assert.equal(p.hosting_note,'FILL_ME')
  assert.equal(p.hosting_sources[0].url,'FILL_ME')
  assert.throws(()=>valid('profile',splitMarkdown(candidate.content,candidate.file),candidate.file),/unfinished/)
  const discovered=draft(['vendor','brand-new','A: Sample',options.discovery[0].source_id],options)
  assert.equal(parseYaml(discovered.content,discovered.file).name,'A: Sample')
  for(const args of [['incident',a,'2025-02-29','sample'],['incident',a,'2025-01','../file'],['incident',a+','+a,'2025-01','sample'],['vendor','../unsafe','Name','source'],['vendor','com1','Name','source'],['vendor','brand-new','Name','nonexistent'],['profile','unknown']]) {
    assert.throws(()=>draft(args,options))
  }
})

test('each incident index links to exactly one record per active affected vendor',async()=>{
  const page=await (await get('/incidents/')).text()
  const portable=read('preview/MSP-vendor-profiles.html')
  for (const doc of [page,portable]) {
    assert.equal((doc.match(/class="index-entry"/g)||[]).length,model.events.length)
    for(const event of model.events){
      for(const id of Object.keys(event.affects)){
        if(!full.has(id))continue
        const path=doc===page?'/vendors/'+id+'/#'+event.id:'#'+id+'-'+event.id
        assert(doc.includes('href="'+path+'"'),path)
      }
    }
  }
})

test('each index offers the same counts and evidence as the event export',async()=>{
  const index=await (await get('/incidents/')).text()
  const offline=read('preview/MSP-vendor-profiles.html')
  const csv=await (await get('/incidents.csv')).text()
  const method=await (await get('/methodology/')).text()
  const style=await (await get('/directory.css')).text()
  const markdown=await (await get('/llms-full.txt')).text()
  assert.deepEqual(severities,['critical','high','medium','low'])
  assert.equal(csv,incidentCsv(model.events))
  assert.equal(read('preview/MSP-incidents.csv'),'\uFEFF'+csv.replaceAll('\r\n','\n'))
  assert(csv.startsWith('id,date,date_basis,severity,severity_reason,hosting,hosting_note,'))
  for(const page of [index,offline]){
    const article=page.split('class="event-index"')[1]
    assert(article.includes('type="radio" name="severity" value="all" checked'))
    let total=0
    for(const level of severities) {
      const count=model.events.filter(e=>e.severity===level).length
      total+=count
      const label=article.split('name="severity" value="'+level+'"')[1].split('</label>')[0]
      assert(label.includes('<b data-for-hosting="all">'+count+'</b>'),level)
      assert.equal(article.split('class="index-entry" data-severity="'+level+'"').length-1,count,level)
      assert(style.includes('[name="severity"][value="'+level+'"]:checked)'))
      assert(style.includes('[data-match~="'+level+'_all"]'))
      assert(method.includes('<strong>'+level[0].toUpperCase()+level.slice(1)+'</strong>'))
    }
    assert.equal(total,model.events.length)
    for(const year of new Set(model.events.map(e=>e.date.slice(0,4)))) {
      const expected=keysFor(model.events.filter(e=>e.date.startsWith(year)))
      assert(article.includes('id="year-'+year+'" data-match="'+expected+'"'))
      assert(article.includes('href="#year-'+year+'" aria-label="'+year+', '))
    }
  }
  for(const e of model.events){
    assert(offline.includes(esc(e.severity_reason)),e.id)
    assert(markdown.includes('**Severity · '+e.severity+'**'),e.id)
    assert.equal(csv.split('\r\n'+e.id+',').length,2,e.id)
    assert(csv.includes(csvCell(e.severity_reason)+','+e.hosting+','+csvCell(e.hosting_note)+','),e.id)
    assert(offline.includes(esc(e.hosting_note)),e.id)
    assert(offline.includes('data-hosting="'+e.hosting+'" data-match="'+keysFor([e])+'"'),e.id)
  }
})

test('incident filtering combines impact, status and vendor without double counts',async()=>{
  const endpoint='/api/v1/incidents'
  const all=await json(endpoint)
  assert.equal(all.total_matching_incidents,model.events.length)
  assert.deepEqual(all.incidents,model.events)
  const spec=(await json('/openapi.json')).paths[endpoint].get
  for(const name of ['severity','status']){
    const options=spec.parameters.find(field=>field.name===name).schema.enum
    assert.deepEqual(options,model.schema.$defs.incident.properties[name].enum)
    for(const value of options){
      const out=await json(endpoint+'?'+name+'='+value)
      assert.deepEqual(out.incidents,model.events.filter(e=>e[name]===value))
      assert.equal(out.total_matching_incidents,out.incidents.length)
    }
  }
  for(const [id,v] of full){
    const scoped=endpoint+'?vendor_id='+id
    const history=await json(scoped)
    assert.equal(history.profile_reviewed,true)
    assert.deepEqual(history.incidents,v.profile.incidents)
    for(const e of v.profile.incidents){
      const scopedAndRated=await json(scoped+'&severity='+e.severity+'&status='+e.status)
      assert.deepEqual(scopedAndRated.incidents,v.profile.incidents.filter(x=>x.severity===e.severity&&x.status===e.status))
    }
  }
  for(const v of vendors.filter(v=>v.incident_stub)){
    const partial=await json(endpoint+'?vendor_id='+v.vendor_id)
    assert.equal(partial.profile_reviewed,false)
    assert.deepEqual(partial.incidents,v.incident_stub.incidents)
  }
  const listing=vendors.find(v=>!v.profile&&!v.incident_stub)
  if(listing){
    const unreviewed=await json(endpoint+'?vendor_id='+listing.vendor_id)
    assert.equal(unreviewed.profile_reviewed,false)
    assert.deepEqual(unreviewed.incidents,[])
  }
  for(const filter of ['hosting=saas','hosting=cloud&hosting=both','hosting=','severity=severe','severity=','status=high','vendor_id=%20','q=test','severity=high&severity=low']){
    assert.equal((await get(endpoint+'?'+filter)).status,400,filter)
  }
  assert.equal((await get(endpoint+'?vendor_id=missing-vendor-id')).status,404)
  assert.equal((await get(endpoint,'POST')).status,405)
  assert.equal(await (await get(endpoint,'HEAD')).text(),'')
})

const levels=['all','critical','high','medium','low']
const options=['all','cloud','self-hosted','unknown','not-applicable']
const combinations=levels.flatMap(level=>options.map(mode=>[level,mode]))
function qualifies(e,level,mode){
  const affected=e.hosting==='both'?['cloud','self-hosted']:[e.hosting]
  return (level==='all'||e.severity===level) && (mode==='all'||affected.includes(mode))
}
function keysFor(list){
  const keys=rows=>combinations.filter(([l,m])=>rows.some(e=>qualifies(e,l,m))).map(pair=>pair.join('_'))
  return [...keys(list),...keys(list.filter(e=>e.kind!=='misuse')).map(k=>'omit_'+k)].join(' ')
}

test('hosting evidence is required and portfolios reflect the reviewed product groups',async()=>{
  const {rank,age_years,age_as_of_year,incidents,hosting,...p}=model.top[0].profile
  const file='profile.md'
  valid('profile',p,file)
  for(const bad of [{hosting_note:' '},{hosting_sources:[]},{hosting_sources:[p.hosting_sources[0],p.hosting_sources[0]]},
    {products:[{...p.products[0],hosting:undefined}]},{products:[{...p.products[0],hosting:'hybrid'}]}]){
    assert.throws(()=>valid('profile',{...p,...bad},file),/profile\.md/)
  }
  assert.deepEqual(hostingOptions([{hosting:'both'}]),['cloud','self-hosted'])
  assert.deepEqual(hostingOptions([{hosting:'self-hosted'},{hosting:'cloud'}]),['cloud','self-hosted'])
  assert.deepEqual(hostingOptions([{hosting:'unknown'},{hosting:'not-applicable'}]),[])
  const page=read('preview/MSP-vendor-profiles.html')
  for(const v of model.profiles){
    const modes=new Set(v.profile.products.map(g=>g.hosting))
    const expected=['cloud','self-hosted'].filter(h=>modes.has('both')||modes.has(h))
    assert.deepEqual(v.profile.hosting,expected)
    const row=page.split('class="ranking rank-item"').slice(1).find(r=>r.split('</div>')[0].includes('href="#'+v.vendor_id+'"'))
    assert(row?.startsWith(' role="row" data-options="'+expected.join(' ')+'"'),v.vendor)
  }
  const csv=await (await get('/vendors.csv')).text()
  assert(csv.split('\r\n')[0].endsWith(',hosting_options'))
  for(const v of model.profiles)assert(csv.split('\r\n').some(line=>line.startsWith(v.vendor_id+',')&&line.endsWith(','+v.profile.hosting.join(' | '))),v.vendor)
})

test('combined hosting and severity choices agree across HTML, counts, API and schema',async()=>{
  const endpoint='/api/v1/incidents'
  const spec=(await json('/openapi.json')).paths[endpoint].get
  assert.deepEqual(spec.parameters.find(p=>p.name==='hosting').schema.enum,hostingTypes)
  const index=await (await get('/incidents/')).text()
  const offline=read('preview/MSP-vendor-profiles.html')
  const css=await (await get('/directory.css')).text()
  const empty=[],emptyOmitted=[]
  for(const [level,mode] of combinations){
    const key=level+'_'+mode
    const events=model.events.filter(e=>qualifies(e,level,mode))
    if(!events.length)empty.push(key)
    const kept=events.filter(e=>e.kind!=='misuse')
    if(!kept.length)emptyOmitted.push('omit_'+key)
    assert(css.includes(':has([name="omit-misuse"]:checked):has([name="severity"][value="'+level+'"]:checked):has([name="hosting"][value="'+mode+'"]:checked) [data-match]:not([data-match~="omit_'+key+'"])'),key)
    const query=new URLSearchParams()
    if(level!=='all')query.set('severity',level)
    if(mode!=='all')query.set('hosting',mode)
    const result=await json(endpoint+'?'+query)
    assert.deepEqual(result.incidents,events,key)
    assert.equal(result.total_matching_incidents,events.length)
    assert(css.includes('[name="severity"][value="'+level+'"]:checked):has([name="hosting"][value="'+mode+'"]:checked) [data-match]:not([data-match~="'+key+'"])'),key)
    for(const doc of [index,offline]){
      const article=doc.split('class="event-index"')[1]
      const label=(filter,value)=>article.split('name="'+filter+'" value="'+value+'"')[1].split('</label>')[0]
      assert(label('severity',level).includes('<b data-for-hosting="'+mode+'">'+events.length+'</b>'),key)
      assert(label('hosting',mode).includes('<b data-for-severity="'+level+'">'+events.length+'</b>'),key)
      assert(article.includes('type="checkbox" name="omit-misuse"'))
      assert(label('severity',level).includes('<b data-for-hosting="'+mode+'" data-omit>'+kept.length+'</b>'),key)
      assert(label('hosting',mode).includes('<b data-for-severity="'+level+'" data-omit>'+kept.length+'</b>'),key)
      const entries=[...article.matchAll(/class="index-entry" [^>]*data-match="([^"]+)"/g)]
      assert.equal(entries.filter(m=>m[1].split(' ').includes(key)).length,events.length,key)
      assert.equal(entries.filter(m=>m[1].split(' ').includes('omit_'+key)).length,kept.length,key)
    }
  }
  assert(index.includes('class="filter-empty" role="status" data-match="'+[...empty,...emptyOmitted].join(' ')+'"'))
  const shared=await json(endpoint+'?hosting=both')
  assert.deepEqual(shared.incidents,model.events.filter(e=>e.hosting==='both'))
})

test('A–Z jump links contain all profiles once and use the right page or local anchor',async()=>{
  const ordered=[...model.profiles].sort((a,b)=>a.vendor.localeCompare(b.vendor,'en',{sensitivity:'base'}))
  for(const [html,offline] of [[await (await get('/')).text(),false],[read('preview/MSP-vendor-profiles.html'),true]]){
    const finder=html.split('class="profile-finder"')[1].split('</details>')[0]
    const links=[...finder.matchAll(/<a href="([^"]+)"/g)].map(m=>m[1])
    assert.deepEqual(links,ordered.map(v=>offline?'#'+v.vendor_id:v.page_url))
  }
})

test('MSP counts take precedence over the broader measures without mixing units',()=>{
  const item=(vendor_id,unit,value)=>({vendor_id,reach:{unit,value,focus:'msp-service'}})
  const input=[item('staff','employees',5000),item('orgs','customers',1200),item('b','partners',90),
    item('a','partners',90),item('msp','msps',10),item('social','community',99999)]
  assert.deepEqual(prioritise(input).map(v=>v.vendor_id),['msp','a','b','orgs','staff'])
})

test('CSP distributor evidence is searchable and Synnex identities remain distinct', async()=>{
  const csp=vendors.filter(v=>v.csp_provider)
  assert(csp.length>=45)
  const result=await json('/api/v1/vendors?q=Microsoft%20CSP%20distributor&limit=100')
  for(const v of csp) {
    assert(result.vendors.some(e=>e.vendor_id===v.vendor_id),v.vendor_id)
    assert(v.csp_provider.source.startsWith('https://'))
  }
  const au=(await json('/api/v1/vendors/synnex-australia')).vendor
  const td=(await json('/api/v1/vendors/td-synnex')).vendor
  const nz=(await json('/api/v1/vendors/synnex-new-zealand')).vendor
  assert.equal(au.csp_provider.status,'documented')
  assert.equal(td.csp_provider.status,'documented')
  assert(au.channels.some(c=>c.url.includes('synnex.com.au')))
  assert(!td.channels.some(c=>c.url.includes('synnex.com.au')))
  const response=await app.fetch(new Request(root+'/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'match_vendor_stack',arguments:{vendors:['Synnex','Synnex Australia','TD SYNNEX','Synnex New Zealand']}}})}))
  const data=JSON.parse((await response.json()).result.content[0].text)
  assert.equal(data.matches[0].status,'candidate')
  for(const [i,v] of [[1,au],[2,td],[3,nz]]) {
    assert.equal(data.matches[i].status,'exact')
    assert.equal(data.matches[i].matches[0].vendor_id,v.vendor_id)
  }
  assert.equal((await json('/api/v1/vendors/telstra')).vendor.csp_provider.status,'historical_unverified')
})

test('verified ANZ aliases cannot match the unrelated Synnex supplier', async()=>{
  const confirmed={
    'TD SYNNEX Australia':'td-synnex',
    'TD SYNNEX New Zealand':'td-synnex',
    'Tech Data Australia':'td-synnex',
    'Tech Data Advanced Solutions':'td-synnex',
    'Tech Data Advanced Solutions (ANZ) Limited':'td-synnex',
    'Dicker Data Australia':'dicker-data',
    'Synnex Australia':'synnex-australia',
    'Synnex New Zealand':'synnex-new-zealand'
  }
  const uncertain=['TD SYNNEX Australia unknown subsidiary','Tech Data Queensland unknown entity','Synnex']
  const response=await app.fetch(new Request(root+'/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'match_vendor_stack',arguments:{vendors:[...Object.keys(confirmed),...uncertain]}}})}))
  const data=JSON.parse((await response.json()).result.content[0].text)
  for(const m of data.matches) {
    if(confirmed[m.input]) {
      assert.equal(m.status,'exact',m.input)
      assert.deepEqual(m.matches.map(v=>v.vendor_id),[confirmed[m.input]],m.input)
      const found=await json('/api/v1/vendors?q='+encodeURIComponent(m.input))
      assert.deepEqual(found.vendors.map(v=>v.vendor_id),[confirmed[m.input]],m.input)
    } else {
      assert.notEqual(m.status,'exact',m.input)
      if(m.input!=='Synnex') assert(m.matches.every(v=>v.vendor_id==='td-synnex'),m.input)
      else assert.deepEqual(m.matches.map(v=>v.vendor_id).sort(),['synnex-australia','synnex-new-zealand','td-synnex'])
    }
  }
})

test('password management inventory is searchable and product identities remain distinct', async()=>{
  const cohort=vendors.filter(v=>v.password_manager)
  assert(cohort.length>=97)
  const result=await json('/api/v1/vendors?q=password%20manager&limit=100')
  const found=[...result.vendors]
  let offset=result.next_offset
  while(offset!==null){
    const more=await json('/api/v1/vendors?q=password%20manager&limit=100&offset='+offset)
    found.push(...more.vendors);offset=more.next_offset
  }
  for(const v of cohort){
    assert(found.some(x=>x.vendor_id===v.vendor_id),v.vendor_id)
    assert(v.password_manager.source.startsWith('https://'))
    assert(v.discovery_sources.some(s=>s.source_kind==='official_product_identity'))
  }
  const names={'KeePass':'keepass','KeePassXC':'keepassxc','KeePassX':'keepassx','KeePassDX':'keepassdx','Bitwarden':'bitwarden','Vaultwarden':'vaultwarden','TeamPassword':'teampassword','Team Password Manager':'team-password-manager','Password Safe':'password-safe','BeyondTrust Password Safe':'beyondtrust','KeeperPAM':'keeper-security','Keeper Enterprise Plus':'keeper-security','Keeper Compliance':'keeper-security','Keeper Compliance Reporting':'keeper-security','Keeper Connection Manager':'keeper-security','Keeper Secrets Manager':'keeper-security','KeeperMSP':'keeper-security','Keeper MSP':'keeper-security','N-able Passportal':'n-able','MyGlue':'it-glue','Apple Passwords':'apple','Google Password Manager':'google','Passwordstate':'click-studios','NordPass':'nordpass','ManageEngine Password Manager Pro':'manageengine'}
  const response=await app.fetch(new Request(root+'/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'match_vendor_stack',arguments:{vendors:Object.keys(names)}}})}))
  const data=JSON.parse((await response.json()).result.content[0].text)
  for(const m of data.matches){assert.equal(m.status,'exact',m.input);assert.deepEqual(m.matches.map(v=>v.vendor_id),[names[m.input]],m.input)}
  for(const id of ['buttercup','passcamp','dropbox']) assert.equal((await json('/api/v1/vendors/'+id)).vendor.password_manager.status,'historical')
  assert.equal((await json('/api/v1/vendors/keepassdx')).vendor.route_status,'needs_review')
  assert((await json('/api/v1/vendors/passbolt')).vendor.channels.some(c=>c.scope==='Security bulletin / incident'))
})
