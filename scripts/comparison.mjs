import {assert, date, read, splitMarkdown, valid, vendorRole, yaml} from './catalogue.mjs'

export const fields = {
  scope: 'What happened',
  disclosure: 'Disclosure',
  containment: 'Containment',
  recovery: 'Recovery',
  follow_up: 'Follow-up',
  gap: 'Evidence gaps'
}
const roles = {
  exploitation: 'Product exploitation', vendor: 'Vendor systems', misuse: 'Tool misuse',
  integration: 'Integration only', 'third-party': 'Third party', availability: 'Service attack',
  exposure: 'Data exposure', precaution: 'Supplier precaution'
}

export function reviewFor(vendor, record, file) {
  valid('responseReview',record,file)
  const seen = new Set()
  const cases = record.cases.map((item,i)=>{
    const incident = vendor.profile.incidents.find(e=>e.id===item.event)
    if (item.event) assert(incident, file+' needs a published event for this vendor')
    else {
      assert(i>0, file+' must start with a documented event')
      date(item.precaution_date,file)
    }
    const id = item.event || 'precaution-'+item.precaution_date
    const when = incident?.date || item.precaution_date
    assert(record.checked>=when,file+' review predates case')
    assert(!seen.has(id),file+' repeats a case')
    seen.add(id)
    const urls = new Set(item.sources.map(source=>source.url))
    assert(urls.size===item.sources.length,file+' repeats a source')
    const role = incident ? vendorRole(incident,vendor.vendor_id) : 'precaution'
    assert(Object.hasOwn(roles,role),file+' has no display label for this role')
    return {...item,id,date:when,date_basis:incident?.date_basis || 'notice',
      severity:incident?.severity??null, hosting:incident?.hosting??null, status:incident?.status??null,
      role,role_label:roles[role],history_url:incident ? vendor.page_url+'#'+id : null}
  })
  return {vendor_id:vendor.vendor_id,vendor:vendor.vendor,profile_url:vendor.page_url,...record,cases}
}

export function comparison(model) {
  const file = 'content/comparisons/rmm.yaml'
  const manifest = yaml(file)
  valid('comparison',manifest,file)
  const vendors = manifest.vendors.map(id=>{
    const vendor = model.profiles.find(v=>v.vendor_id===id)
    assert(vendor,file+' needs an active profile for '+id)
    const path = 'content/vendors/'+id+'/response.md'
    return reviewFor(vendor,splitMarkdown(read(path),path),path)
  })
  return {title:manifest.title,version:model.config.version,
    updated:vendors.map(v=>v.checked).sort().at(-1),
    method:'Selected public cases from different years and deployments. A notice date may differ from discovery. Severity describes the primary event. A linked vendor may have experienced only a supplier disruption, integration impact or tool misuse. Missing evidence leaves an open question. These cases do not establish a comparative security ranking.',
    vendors}
}

export function reviewMarkdown(report,questionsOnly=false) {
  const lines=['# '+(questionsOnly?'Vendor review questions':report.title),'',report.method,'']
  for (const v of report.vendors) {
    lines.push('## '+v.vendor,'','Reviewed '+v.checked,'',v.summary,'',
      '**Ask** '+v.question,'','**Request** '+v.request,'')
    if (questionsOnly) {
      lines.push('- [ ] Response received','- [ ] Evidence reviewed','- [ ] Remaining questions recorded','')
      continue
    }
    for (const c of v.cases) {
      lines.push('### '+c.title+' · '+c.date,'',c.role_label+' · '+c.date_basis+' date','')
      if(c.event) lines.push('Event severity · '+c.severity+' · '+c.hosting+' · '+c.status,'')
      for (const [key,label] of Object.entries(fields)) lines.push('**'+label+'** '+c[key],'')
      if (c.history_url) lines.push('[Incident record]('+c.history_url+')','')
      for (const s of c.sources) lines.push('- ['+s.label+']('+s.url+')')
      lines.push('')
    }
  }
  return lines.join('\n')
}
