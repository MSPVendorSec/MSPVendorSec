import {assert, date, yaml} from './catalogue.mjs'
import {publicLink} from './public-content.mjs'

export const reasons=Object.freeze({
  advisory:'Advisory or update without a documented incident',
  demonstration:'Research demonstration without evidence of use in attacks',
  commentary:'General news or analysis',
  operations:'Service or maintenance update with no established security impact',
  precaution:'Precaution without a confirmed incident'
})

// Validate a frozen snapshot locally. Building the site never calls a feed.
export function sourceReview(events, data=yaml('content/coverage/msp-incidents.yaml')) {
  const sources=new Map(events.map(e=>[e.id,e.sources.map(s=>s.url)]))
  let kev=0
  const seen=new Set()
  const referenced=new Set()
  let linked=0
  const where='MSP Incidents review'
  const shape=(row,allowed)=>assert(row && typeof row==='object' && !Array.isArray(row)
    && Object.keys(row).every(k=>allowed.includes(k)),where+' has unexpected fields')
  shape(data,['checked','source','expected','summaries','alerts'])
  shape(data.expected,['summaries','alerts','kev'])
  date(data.checked,where)
  assert(data.source==='https://mspincidents.com/',where+' has an unexpected origin')
  for(const type of ['summaries','alerts']){
    const summaries=type==='summaries'
    assert(Array.isArray(data[type]) && data[type].length>0 && data[type].length===data.expected[type],where+' count mismatch for '+type)
    let previousDate=data.checked
    for(const row of data[type]){
      shape(row,summaries?['label','source','events']:['date','label','type','source','events','reason'])
      assert(typeof row.label==='string'&&row.label.trim(),where+' needs a vendor label')
      publicLink(row.source,where)
      assert(!seen.has(row.source),where+' has a duplicate source')
      seen.add(row.source)
      if(summaries) assert(/^https:\/\/mspincidents\.com\/(?:incidents\/|#)[\w-]+$/.test(row.source),where+' needs a summary link')
      else {
        assert(['kev','news','blog','advisory','status','community'].includes(row.type),where+' unknown alert type')
        date(row.date,where)
        if(row.type==='kev'){
          const cve=row.source.split('/').at(-1)
          assert(/^CVE-\d{4}-\d{4,}$/.test(cve)&&Array.isArray(row.events)&&row.events.some(id=>
            sources.get(id)?.includes('https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve='+cve)),
            where+' missing public confirmation for exploited vulnerability')
          kev++
        }
        assert(row.date<=previousDate,where+' alerts must run newest to oldest from the review date')
        previousDate=row.date
      }
      if(Object.hasOwn(row,'events')){
        assert(Array.isArray(row.events)&&row.events.length&&new Set(row.events).size===row.events.length&&
          !Object.hasOwn(row,'reason'),where+' needs unique events or one exclusion')
        for(const id of row.events) {
          assert(sources.has(id),where+' links to an unknown incident')
          referenced.add(id)
        }
        if(!summaries) linked++
      } else assert(!summaries&&Object.hasOwn(reasons,row.reason),where+' needs a mapping or exclusion reason')
    }
  }
  assert(kev===data.expected.kev,where+' exploitation record count mismatch')
  return {...data,counts:{kev,summaries:data.summaries.length,alerts:data.alerts.length,
    linked_alerts:linked,excluded_alerts:data.alerts.length-linked,distinct_incidents:referenced.size},
    reasons}
}
