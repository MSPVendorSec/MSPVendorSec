import {test} from 'node:test'
import assert from 'node:assert/strict'
import app from '../dist/server/index.js'
import {read,assemble,readDirectory,severities} from '../scripts/catalogue.mjs'
import {annualSeries,incidentChart,reachBar} from '../templates/charts.mjs'

const get=async path=>(await app.fetch(new Request('https://example.test'+path))).text()
const model=assemble(readDirectory())
const offline=read('preview/MSP-vendor-profiles.html')
const visible=html=>html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')

test('rank numbers and exact reach values stay out of the reader views',async()=>{
  const max=model.config.reach_scale_max
  const scale='0 '+max.toLocaleString('en-AU')+' MSPs'
  const main=await get('/')
  for(const page of [main,offline]){
    const listing=page.split('class="rank-table"')[1].split('</section>')[0]
    assert(visible(listing).includes('Estimated reach '+scale+' Founded'))
    assert(!/class="position"|>Rank<|>Since<|Research rank/i.test(listing))
    const lines=listing.split('class="ranking rank-item"').slice(1)
    assert.equal(lines.length,model.top.length)
    for(const [i,v] of model.top.entries()){
      const section=lines[i].split('</div>')[0]
      const width=+(Math.min(1,v.reach.value/max)*100).toFixed(2)
      if(v.reach.unit==='msps') assert(section.includes('style="width:'+width+'%"'),v.vendor)
      else {
        assert(!section.includes('class="reach-bar'),v.vendor)
        assert(visible(section).includes('Unavailable'),v.vendor)
      }
      assert(section.includes('class="origin">'+v.profile.since+'</span>'))
      if(v.reach.unit==='msps')assert(!visible(section).includes(v.reach.value.toLocaleString('en-AU')+' '),v.vendor)
    }
  }
  for(const v of model.top){
    const page=await get(v.page_url)
    const company=page.split('class="company"')[1].split('</section>')[0]
    if(v.reach.unit==='msps'){
      assert(visible(company).includes('Estimated reach '+scale+' Founded '+v.profile.since))
      assert(company.includes(reachBar(v.reach.value,max)))
    }else{
      assert(visible(company).includes('Estimated reach Unavailable Founded '+v.profile.since),v.vendor)
      assert(!company.includes('class="reach-bar'))
      const md=await get('/vendors/'+v.vendor_id+'.md')
      assert(md.includes('Estimated MSP reach unavailable'),v.vendor)
      assert(!md.includes(v.reach.value.toLocaleString('en-AU')+' MSPs.'),v.vendor)
    }
    assert(!company.includes('Research rank'))
    assert(!visible(company).includes(v.reach.value.toLocaleString('en-AU')+' MSPs'))
    const entry=JSON.parse(await get('/api/v1/vendors/'+v.vendor_id))
    assert.equal(entry.vendor.reach.value,v.reach.value)
    assert.equal(entry.vendor.profile.since,v.profile.since)
  }
  for(const page of [await get('/methodology/'),offline]) {
    const comparison=visible(page.split('<h2>Company comparisons</h2>')[1])
    assert(!/\b\d{1,3},\d{3}\+?\s+(?:MSPs?|partners|customers|members)\b/i.test(comparison))
  }
  assert(reachBar(0,50000).includes('width:0%'))
  assert(reachBar(25000,50000).includes('width:50%'))
  assert(reachBar(52000,50000).includes('width:100%'))
  assert(reachBar(52000,50000).includes('Above the displayed range'))
})

test('both incident indexes chart one count per year for each filter combination',async()=>{
  const dates=model.events.map(e=>Number(e.date.slice(0,4)))
  const start=Math.min(...dates),end=Math.max(...dates)
  for(const page of [await get('/incidents/'),offline]){
    const chart=page.split('class="event-index"')[1].split('</figure>')[0]
    assert(chart.includes('<strong>Incidents by year</strong>'))
    assert.equal(chart.split('class="trend-series is-default"').length,2)
    const series=[...chart.matchAll(/class="trend-series[^"]*" data-match="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g)]
    const scale=Math.max(...[...chart.matchAll(/class="trend-rule" [^>]+><span>(\d+)</g)].map(m=>+m[1]))
    for(const omit of [false,true])for(const impact of ['all',...severities]){
      for(const hosting of ['all','cloud','self-hosted','unknown','not-applicable']){
        const key=(omit?'omit_':'')+impact+'_'+hosting
        const found=series.filter(m=>m[1].split(' ').includes(key))
        assert.equal(found.length,1,key)
        const expected=model.events.filter(e=>(!omit||e.kind!=='misuse')&&(impact==='all'||impact===e.severity)&&
          (hosting==='all'||hosting===e.hosting||e.hosting==='both'&&['cloud','self-hosted'].includes(hosting)))
        const body=found[0][2]
        const matching=[...chart.matchAll(/class="trend-summary[^"]*" data-match="([^"]+)">(\d+) /g)].filter(m=>m[1].split(' ').includes(key))
        assert.equal(matching.length,1,key)
        assert.equal(+matching[0][2],expected.length,key)
        const points=[...body.matchAll(/<(a|span) class="trend-point"([^>]*) aria-label="(\d{4}), (\d+) incidents?" style="--rise:([\d.]+)%">/g)]
        assert.equal(points.length,end-start+1)
        assert.equal(points.reduce((n,p)=>n+Number(p[4]),0),expected.length,key)
        const coords=body.match(/<polyline [^>]*points="([^"]+)"/)?.[1].split(' ')
        for(const [i,point] of points.entries()){
          const year=start+i
          const count=new Set(expected.filter(e=>e.date.startsWith(String(year))).map(e=>e.id)).size
          assert.equal(+point[3],year,key)
          assert.equal(+point[4],count,key)
          assert.equal(point[1],count?'a':'span')
          assert.equal(point[2].includes('href="#year-'+year+'"'),!!count)
          assert(Math.abs(+point[5]-100*count/scale)<.001)
          if(end>start){
            const [x,y]=coords[i].split(',').map(Number)
            assert(Math.abs(x-100*(i+.5)/points.length)<.001)
            assert(Math.abs(y-(100-100*count/scale))<.001)
          }
        }
      }
    }
  }
})

test('vendor charts link to the right records and omit single-year histories',async()=>{
  for(const v of model.top){
    const history=v.profile.incidents
    const years=[...new Set(history.map(e=>e.date.slice(0,4)))]
    const page=await get(v.page_url)
    const offlinePage=offline.split('class="profile" id="'+v.vendor_id+'"')[1].split('<article class="profile"')[0]
    for(const doc of [page,offlinePage]){
      const chart=doc.split('class="trend trend-compact"')[1]?.split('</figure>')[0]
      assert.equal(!!chart,years.length>1,v.vendor)
      if(!chart)continue
      const lastYear=Math.max(...years.map(Number),Number(v.profile.incident_review.checked.slice(0,4)))
      assert(chart.includes('class="trend-year">'+lastYear+'</span>'),v.vendor)
      for(const year of years){
        const events=history.filter(e=>e.date.startsWith(year))
        const id=(doc===page?'':v.vendor_id+'-')+events[0].id
        assert(chart.includes('href="#'+id+'" aria-label="'+year+', '+events.length+' incident'))
        assert(doc.includes('id="'+id+'"'))
      }
    }
  }
})

test('trend keeps empty years and handles one year, no records and dual hosting',()=>{
  const event={severity:'critical',hosting:'both',id:'first',date:'2020-03'}
  assert.equal(incidentChart([]),'')
  assert.deepEqual(annualSeries([event],false,2023).series[0].counts,[1,0,0,0])
  assert(!incidentChart([event]).includes('<polyline'))
  const longChart=incidentChart([{...event,date:'2016-08'},{...event,date:'2026-02',id:'last'}])
  assert(longChart.includes('class="trend-short" aria-hidden="true">’16</span>'))
  assert(longChart.includes('aria-label="2026, 1 incident"'))
  assert(!incidentChart([event]).includes('class="trend-short"'))
  const sample=annualSeries([event,{...event,id:'next',date:'2022-01-02',severity:'low',hosting:'cloud'}])
  assert.deepEqual(sample.years,[2020,2021,2022])
  const counts=key=>sample.series.find(row=>row.keys.includes(key)).counts
  assert.deepEqual(counts('all_all'),[1,0,1])
  assert.deepEqual(counts('critical_cloud'),[1,0,0])
  assert.deepEqual(counts('critical_self-hosted'),[1,0,0])
  assert.deepEqual(counts('high_all'),[0,0,0])
})
