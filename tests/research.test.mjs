import {test} from 'node:test'
import assert from 'node:assert/strict'
import {runInNewContext} from 'node:vm'
import app from '../dist/server/index.js'
import {read, readDirectory, assemble, splitMarkdown, yaml, vendorRole} from '../scripts/catalogue.mjs'
import {draft} from '../scripts/new.mjs'
import {comparison, reviewFor, fields} from '../scripts/comparison.mjs'
import {sourceReview} from '../scripts/coverage.mjs'
import {esc} from '../templates/pages.mjs'

const db=readDirectory()
const model=assemble(db)
const vendors=new Map(model.directory.vendors.map(v=>[v.vendor_id,v]))
const base='https://example.test'
const get=(path,method='GET')=>app.fetch(new Request(base+path,{method}))
const html=async path=>(await get(path)).text()
const json=async path=>(await get(path)).json()

test('response cases, labels, citations and supplier questions agree across public views',async()=>{
  const report=await json('/compare.json')
  assert.deepEqual(report,comparison(model))
  const ids=report.vendors.map(v=>v.vendor_id)
  assert.deepEqual(ids.slice(0,4),['connectwise','kaseya','ninjaone','n-able'])
  assert.equal(new Set(ids).size,ids.length)
  const researched=model.profiles.filter(v=>v.profile.selection==='incident')
  assert(researched.length>=32)
  for(const v of researched){
    const review=report.vendors.find(r=>r.vendor_id===v.vendor_id)
    assert(review && !v.incident_stub,v.vendor_id)
    assert.deepEqual(review.cases.map(c=>c.event).filter(Boolean).sort(),v.profile.incidents.map(e=>e.id).sort(),v.vendor_id)
  }
  const [home,page,md,checklist]=await Promise.all(['/','/compare/','/compare.md','/review-questions.md'].map(html))
  const seen=new Set()
  for(const v of report.vendors){
    const profile=vendors.get(v.vendor_id)
    assert(home.includes('/compare/?focus='+v.vendor_id))
    const vendorPage=await html(profile.page_url)
    const vendorMd=await html('/vendors/'+v.vendor_id+'.md')
    assert(vendorPage.includes('/compare/?focus='+v.vendor_id))
    assert(vendorPage.includes(esc(v.question))&&vendorPage.includes(esc(v.request)))
    assert(vendorMd.includes('## Incident response'))
    assert(page.includes('data-pick="'+v.vendor_id+'"'))
    for(const val of [v.question,v.request]){
      assert(page.includes(esc(val)))
      assert(md.includes(val))
      assert(checklist.includes(val))
    }
    assert(v.cases.length>=(ids.slice(0,4).includes(v.vendor_id)?2:1))
    assert((await html('/vendors/'+v.vendor_id+'.md')).includes('/compare/?focus='+v.vendor_id))
    for(const item of v.cases) {
      assert(page.includes('data-case="'+item.id+'"'))
      for(const key of Object.keys(fields)){
        assert(page.includes(esc(item[key])),key+' missing for '+item.id)
        assert(md.includes(item[key]))
      }
      for(const source of item.sources) {
        assert(page.includes(esc(source.url))&&md.includes(source.url))
        assert(source.url.startsWith('https://'))
      }
      if(item.event){
        const event=profile.profile.incidents.find(e=>e.id===item.event)
        assert(event)
        assert.equal(item.role,vendorRole(event,v.vendor_id))
        for(const key of ['severity','hosting','status'])assert.equal(item[key],event[key])
        assert(md.includes('Event severity · '+event.severity+' · '+event.hosting+' · '+event.status))
        assert(page.includes('class="severity sev-'+event.severity+'"'))
        assert.equal(item.date,event.date)
        assert.equal(item.history_url,profile.page_url+'#'+event.id)
        const target='/compare/?focus='+v.vendor_id+'&'+v.vendor_id+'='+item.event
        assert(vendorPage.includes('href="'+esc(target)+'"'))
        assert(vendorMd.includes(target))
        assert(page.includes(item.history_url))
        assert(md.includes(item.history_url))
        seen.add(item.event)
      }else{
        assert.equal(item.role,'precaution')
        assert.equal(item.severity,null)
        assert.equal(item.hosting,null)
        assert.equal(item.history_url,null)
        assert(!model.events.some(e=>e.id===item.id))
      }
    }
  }
  assert(seen.size>=8)
  assert(report.vendors.some(v=>v.cases.some(c=>c.role==='precaution')))
})

test('the response draft reuses dated incident IDs, public citations and rejects incomplete reviews',()=>{
  const input=readDirectory()
  const preview=draft(['response','veeam'],input)
  assert.equal(preview.file,'content/vendors/veeam/response.md')
  const record=splitMarkdown(preview.content,preview.file)
  const vendor=vendors.get('veeam')
  assert.deepEqual(record.cases.map(c=>c.event),vendor.profile.incidents.map(e=>e.id))
  for(const [i,item] of record.cases.entries())assert.deepEqual(item.sources,vendor.profile.incidents[i].sources)
  assert.throws(()=>reviewFor(vendor,record,preview.file),/unfinished/)
  assert.throws(()=>draft(['response','../unknown'],input),/lowercase/)
  assert.throws(()=>draft(['response','missing-vendor'],input),/known vendor/)
  assert(!input.vendors.some(v=>v.profile))
})

test('profile and incident links never present an empty stub queue',async()=>{
  const stubs=model.directory.vendors.filter(v=>v.incident_stub)
  for(const path of ['/','/incidents/','/research/']){
    const page=await html(path)
    assert.equal(page.includes('#incident-stubs'),Boolean(stubs.length))
    assert(!page.includes('Explore 0 incident stubs'))
  }
  const social=await html('/vendors/n-able/')
  assert(social.includes('indirect impact through another company'))
  assert((await html('/vendors/solarwinds/')).includes('Compare this response'))
})

test('a comparison cannot borrow another vendor’s incident, repeat a case or omit evidence',()=>{
  const file='content/vendors/connectwise/response.md'
  const vendor=vendors.get('connectwise')
  const data=splitMarkdown(read(file),file)
  const attempt=mutate=>{
    const copy=structuredClone(data)
    mutate(copy)
    assert.throws(()=>reviewFor(vendor,copy,file),/response\.md/)
  }
  attempt(x=>x.cases[0].event='2026-12-20-freshdesk-production')
  attempt(x=>x.cases[1]=structuredClone(x.cases[0]))
  attempt(x=>x.cases[0].sources=[])
  attempt(x=>x.cases[0].gap=' ')
  attempt(x=>x.cases[0].precaution_date='2025-11-01')
  attempt(x=>x.checked='2010-01-01')
  attempt(x=>x.cases[0].sources[0].url='https://example.zendesk.com/agent/tickets/123')
})

test('every summary and alert has a review outcome and all affected vendors have incident anchors',async()=>{
  const [review,page,index]=await Promise.all([json('/coverage.json'),html('/coverage/'),html('/incidents/')])
  assert.deepEqual(review,sourceReview(model.events))
  const {summaries,alerts,counts}=review
  assert.equal(summaries.length,review.expected.summaries)
  assert.equal(alerts.length,review.expected.alerts)
  assert(page.includes('id="source-search"'))
  assert.equal(counts.linked_alerts+counts.excluded_alerts,alerts.length)
  assert.equal(new Set([...summaries,...alerts].map(x=>x.source)).size,summaries.length+alerts.length)
  const events=new Map(model.events.map(e=>[e.id,e]))
  const listed=new Set()
  for(const item of [...summaries,...alerts]){
    assert(page.includes('href="'+esc(item.source)+'"'))
    assert.notEqual(!!item.reason,!!item.events)
    for(const id of item.events??[]){
      assert(events.has(id))
      assert(page.includes('/#'+id+'"'))
      listed.add(id)
    }
  }
  assert.equal(counts.distinct_incidents,listed.size)
  const kev=alerts.filter(a=>a.source.startsWith('https://nvd.nist.gov/vuln/detail/'))
  assert.equal(kev.length,review.expected.kev)
  for(const a of kev){
    const cve=a.source.split('/').at(-1)
    assert(a.events.some(id=>events.get(id).sources.some(s=>s.url==='https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve='+cve)),cve)
  }
  for(const [id,event] of events){
    for(const key of Object.keys(event.affects)){
      const vendor=vendors.get(key)
      assert(vendor)
      assert((vendor.profile??vendor.incident_stub).incidents.some(e=>e.id===id),id)
      assert(index.includes('href="'+vendor.page_url+'#'+id+'"'))
    }
  }
  for(const key of ['synnex-australia','dicker-data','citrix','vmware','unifyr','viktor']){
    const vendor=vendors.get(key)
    const history=vendor.profile??vendor.incident_stub
    assert(history.incidents.length)
    if(vendor.incident_stub)assert(index.includes('href="'+vendor.page_url+'"'))
  }
  const regional=events.get('2026-12-27-synnex-australia-delegated-access')
  assert(Object.hasOwn(regional.affects,'synnex-australia'))
  assert(!Object.hasOwn(regional.affects,'td-synnex'))
  assert(!vendors.has('hosted-network'))
})

test('malformed coverage and unknown event targets fail closed',()=>{
  const data=yaml('content/coverage/msp-incidents.yaml')
  for (const mutate of [
    x=>x.summaries[0].events=[],
    x=>x.summaries[0].events=['missing'],
    x=>x.alerts.push(x.alerts[0]),
    x=>x.alerts[1].source=x.alerts[0].source,
    x=>x.alerts.find(a=>a.type==='kev').events=['2026-12-20-freshdesk-production'],
    x=>x.alerts[0].reason='advisory',
    x=>x.alerts[0].source='https://example.zendesk.com/agent/tickets/123',
    x=>x.alerts[0].date='3026-01-01',
    x=>x.alerts[0].date='2000-01-01',
    x=>x.alerts.at(-1).reason='unknown',
    x=>x.alerts[0].text='unreviewed article',
  ]){
    const bad=structuredClone(data)
    mutate(bad)
    assert.throws(()=>sourceReview(model.events,bad))
  }
  assert(draft(['incident','dicker-data','2026-01-01','sample'],db).content.includes('dicker-data:'))
  assert.throws(()=>draft(['incident','unknown','2026-01-01','sample'],db),/known vendor/)
})

test('research workflow is read-only and the machine guide shares its source with the page',async()=>{
  const page=await html('/research/')
  const guide=read('content/research.md')
  for(const route of ['/llm.txt','/research/llm.txt','/research/llms.txt']){
    const res=await get(route)
    assert.match(res.headers.get('content-type'),/^text\/plain/)
    assert.equal(await res.text(),guide)
  }
  for(const path of ['/research/','/coverage/','/coverage.json','/llm.txt','/compare/','/compare.md','/compare.json','/review-questions.md']){
    assert.equal((await get(path,'POST')).status,405)
    const head=await get(path,'HEAD')
    assert.equal(head.status,200)
    assert.equal(await head.text(),'')
  }
  assert.equal((await get('/research?vendor=auvik')).headers.get('location'),'/research/?vendor=auvik')
  assert(page.includes('id="copy-research"'))
  assert(page.includes('https://www.mspvendorsec.com/llm.txt'))
  assert(page.includes('vendor-research.yml'))
  assert(page.includes('Public sources only'))
  assert(!page.includes('<form')&&!/<script[^>]+src=/.test(page))
  for(const line of guide.split('\n').filter(l=>l.startsWith('## '))) assert(page.includes(esc(line.slice(3))))
  for(const v of vendors.values()) assert(page.includes('data-id="'+v.vendor_id+'"'))
  assert((await html('/llms.txt')).includes(model.config.origin+'/llm.txt'))
  assert((await html('/')).includes('/research/'))
})

test('copying a prompt uses a known vendor and falls back to manual selection without a clipboard',async()=>{
  const start=(query,clipboard)=>{
    const pieces={}
    const handlers={}
    const el=id=>pieces[id]??={
      value:'',dataset:{},firstElementChild:{cloneNode:()=>({})},
      replaceChildren(child){this.child=child},
      addEventListener(name,handler){handlers[id+name]=handler},
      focus(){this.focused=true},select(){this.selected=true}
    }
    el('vendor-names').options=[...vendors.values()].map(v=>({value:v.vendor,dataset:{id:v.vendor_id}}))
    const prompt=el('research-prompt')
    prompt.dataset={origin:model.config.origin,pattern:read('content/research-prompt.md')}
    const document={getElementById:el,createElement:()=>({})}
    runInNewContext(read('templates/research.js'),{document,URLSearchParams,location:{search:query},navigator:{clipboard}})
    return {prompt,el,handlers,click:handlers['copy-researchclick']}
  }
  let copied=''
  const x=start('?vendor=dicker-data',{writeText:async v=>{copied=v}})
  await x.click()
  assert(copied.includes('Dicker Data')&&copied.includes('https://www.mspvendorsec.com/vendors/dicker-data.md'))
  assert(copied.includes('/llm.txt')&&copied.includes('Never use tickets'))
  assert.equal(x.el('copy-result').textContent,'Prompt copied')
  x.el('research-vendor').value='Auvik'
  x.handlers['research-vendorinput']()
  await x.click()
  assert(copied.includes('https://www.mspvendorsec.com/vendors/auvik.md')&&!copied.includes('Dicker Data'))
  const y=start('?vendor=invalid-input',undefined)
  assert(!y.prompt.value.includes('invalid-input'))
  await y.click()
  assert(y.prompt.focused&&y.prompt.selected)
  assert.match(y.el('copy-result').textContent,/Ctrl\+C/)
})
