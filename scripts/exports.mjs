import { hostingLabel } from '../templates/filters.mjs'
import { measure, caseLink } from '../templates/pages.mjs'
import { vendorRole } from './catalogue.mjs'

// Quote values for spreadsheets, including vendor names starting with a formula marker.
export function csvCell(value) {
  let text = value == null ? '' : String(value)
  if (/^\s*[=+\-@\t\r]/.test(text)) text = "'" + text
  return /[",\r\n]/.test(text) ? '"'+text.replaceAll('"','""')+'"' : text
}
export function csv(vendors) {
  const rows=['vendor_id,vendor,category,products,checked,channel_id,label,url,scope,method,recipient,machine_feed_url,notification_delivery_tested,note,route_status,discovery_events,discovery_urls,category_provisional,csp_provider_status,csp_regions,csp_source,csp_checked,csp_note,password_manager_kind,password_manager_status,password_manager_products,password_manager_source,password_manager_checked,password_manager_note,hosting_options']
  for (const v of vendors) {
    for (const c of v.channels.length?v.channels:[{}]) {
      rows.push([v.vendor_id,v.vendor,v.category,v.products,v.checked,c.channel_id,c.label,c.url,c.scope,
        c.method,c.recipient,c.machine_feed_url,c.notification_delivery_tested,c.note,v.route_status,
        v.discovery_sources.map(s=>s.event).join(' | '),v.discovery_sources.map(s=>s.url).join(' | '),
        v.category_provisional,v.csp_provider?.status,v.csp_provider?.regions,v.csp_provider?.source,v.csp_provider?.checked,v.csp_provider?.note,v.password_manager?.kind,v.password_manager?.status,v.password_manager?.products,v.password_manager?.source,v.password_manager?.checked,v.password_manager?.note,v.profile?.hosting.join(' | ')].map(csvCell).join(','))
    }
  }
  return rows.join('\r\n')+'\r\n'
}

// One row per event, even when several vendor pages link to it.
export function incidentCsv(events){
  const rows=['id,date,date_basis,severity,severity_reason,hosting,hosting_note,kind,status,title,vendor_ids,integration_only,scope,checked,summary,sources,misuse_only,third_party_only']
  for(const e of events){
    const scope=Object.entries(e.affects).map(([id,label])=>id+' · '+label).join(' | ')
    rows.push([e.id,e.date,e.date_basis,e.severity,e.severity_reason,e.hosting,e.hosting_note,e.kind,e.status,e.title,
      Object.keys(e.affects).join(' | '),(e.integration_only||[]).join(' | '),scope,e.checked,e.summary.replaceAll('**',''),e.sources.map(s=>s.url).join(' | '),(e.misuse_only||[]).join(' | '),(e.third_party_only||[]).join(' | ')].map(csvCell).join(','))
  }
  return rows.join('\r\n')+'\r\n'
}

const clean = value => String(value).replace(/([\\<>\[\]*_##])/g,'\\$1').replaceAll('\n',' ')
const cite = (name,url) => `[${clean(name)}](<${url}>)`
const refs = links => links.map(s=>cite(s.label,s.url)).join(' · ')
export function vendorMarkdown(v,origin,reviewed=false) {
  const p=v.profile
  const lines=['# '+clean(v.vendor),'',v.vendor_id+' · '+clean(v.category)+(v.category_provisional?' (provisional)':''),
    '',cite('Vendor page',origin+v.page_url)+' · '+cite('JSON',origin+'/api/v1/vendors/'+v.vendor_id)]
  if (reviewed) lines.push('',cite('Compare incident responses',origin+'/compare/?focus='+v.vendor_id))
  if (v.aliases.length) lines.push('','Known names include '+v.aliases.map(clean).join(', ')+'.')
  if(v.password_manager) lines.push('','## Password management','',clean(v.password_manager.kind),clean(v.password_manager.status),clean(v.password_manager.products),clean(v.password_manager.note),cite('Product evidence',v.password_manager.source)+' · checked '+v.password_manager.checked+'. Product identity is separate from notification delivery.')
  if(v.csp_provider) lines.push('','## Microsoft CSP distributor','',v.csp_provider.status==='documented'?'Public programme evidence':'Historical / verify',clean(v.csp_provider.regions),clean(v.csp_provider.note),cite('CSP evidence',v.csp_provider.source)+' · checked '+v.csp_provider.checked+'. Current authorization is not verified.')
  if (p) {
    lines.push('',p.summary,'','## Company','',
      `${clean(p.entity)} · ${clean(p.base)} · Founded ${p.since} · About ${p.age_years} years in ${p.age_as_of_year}`,
      '',clean(p.primary_use),...(p.staff?['',`Employees · ${clean(p.staff.size)} · ${cite(p.staff.basis,p.staff.source)}`]:[]),
      '',clean(p.age_basis),'',refs(p.company_sources),'',
      v.reach?`${measure(v.reach)}. ${clean(v.reach.note)} ${cite(v.reach.unit==='msps'?'Reach source':'Selection source',v.reach.source)}`:'Estimated MSP reach unavailable. Selected for incident response research.',
      '','## Known products','',
      `**Hosting options** · ${p.hosting.map(hostingLabel).join(' · ')||'Unspecified'}`,'',clean(p.hosting_note),'',refs(p.hosting_sources),'',
      ...p.products.map(g=>`- ${cite(g.area,g.source)} · ${hostingLabel(g.hosting)} · ${g.names.map(clean).join(', ')}`),
      '',`Company and products checked ${p.checked}.`,'','## Security history','',
      `Reviewed ${p.incident_review.checked}. ${clean(p.incident_review.note)}`,'',refs(p.incident_review.sources))
    if (reviewed) lines.push('','## Incident response','',clean(reviewed.summary),'',
      '**Ask** '+clean(reviewed.question),'','**Evidence to request** '+clean(reviewed.request),'',
      'Review checked '+reviewed.checked+'.')
    if (!p.incidents.length) lines.push('','No qualifying event found in the sources reviewed. Coverage may be incomplete.')
  } else if (v.incident_stub) {
    lines.push('','## Security history','','Incident stub. These sourced records are a partial history. A full vendor review is still needed.')
    if (v.products) lines.push('','Product context · '+clean(v.products))
  } else {
    if (v.related_profile_id) lines.push('','See the '+cite('related profile and incident history',origin+'/vendors/'+v.related_profile_id+'/')+'. Check each incident for the product involved.')
    else lines.push('','This entry has no detailed company or incident review.')
    if (v.products) lines.push('','Product or service context · '+clean(v.products))
  }
  for (const e of (p??v.incident_stub)?.incidents??[]) {
    lines.push('',`### ${e.date} · ${clean(e.title)}`,'',
      `${e.id} · ${e.date_basis} date · ${e.integration_only?.includes(v.vendor_id)?'Integration only':vendorRole(e,v.vendor_id)} · ${e.status} · checked ${e.checked}`,
      '',`**Severity · ${e.severity}** — ${clean(e.severity_reason)}`,
      '',`**Affected hosting · ${hostingLabel(e.hosting)}** — ${clean(e.hosting_note)}`,
      '',...Object.entries(e.affects).map(([id,name])=>`- ${cite(id,origin+'/vendors/'+id+'/')}${e.integration_only?.includes(id)?' (integration only)':e.misuse_only?.includes(id)?' (tool misuse)':e.third_party_only?.includes(id)?' (third party)':''} · ${clean(name)}`),
      '',e.summary,'',refs(e.sources))
    const url=caseLink(reviewed,e.id)
    if(url) lines.push('',cite('Compare this response',origin+url))
  }
  lines.push('',cite('Contribute public research for '+v.vendor,origin+'/research/?vendor='+v.vendor_id))
  lines.push('','## Notification channels','')
  if (!v.channels.length) lines.push('No notification routes have been reviewed.')
  for (const c of v.channels) lines.push(
    `- ${cite(c.label,c.url)} · ${c.scope} · ${clean(c.method)} · ${c.channel_id}`,
    `  ${clean(c.note)} ${c.recipient?'Recipient '+clean(c.recipient)+'. ':''}Checked ${c.review_date}. Delivery ${c.notification_delivery_tested?'tested':'untested'}.`)
  if (v.discovery_sources.length) lines.push('','## Name and listing evidence','',
    ...v.discovery_sources.map(s=>'- '+cite(s.event,s.profile_url||s.url)+' · '+clean(s.listed_name)))
  return lines.join('\n')+'\n'
}

export function agentIndex({config,profiles,directory,events}) {
  return `# MSP Security Notices

${directory.vendors.length} vendors, ${profiles.length} detailed profiles, ${directory.vendors.filter(v=>v.incident_stub).length} incident stubs and ${events.length} distinct documented events. Directory review ${config.review_date}. Latest record check ${directory.updated}. Some events concern integrations, tool misuse or affected deployments. Severity is an editorial assessment of the event. Status describes the evidence. The hosting tag on each incident concerns the environment involved. Product groups list available options. Empty results are coverage gaps.

- [How to research a vendor](${config.origin}/llm.txt)
- [Source review and alert dispositions](${config.origin}/coverage.json)
- [Incident response comparison](${config.origin}/compare.md)
- [Response evidence as JSON](${config.origin}/compare.json)
- [Supplier review questions](${config.origin}/review-questions.md)
- [Agent guide](${config.origin}/agent-guide.md)
- [All vendor records](${config.origin}/vendors.json)
- [MSP profile export](${config.origin}/profiles.json)
- [Security incident index](${config.origin}/incidents/)
- [Events by stable ID](${config.origin}/incidents.json)
- [Incident CSV](${config.origin}/incidents.csv)
- [Filter by event severity](${config.origin}/api/v1/incidents?severity=critical)
- [Self-hosted incidents](${config.origin}/api/v1/incidents?hosting=self-hosted)
- [Vendor index](${config.origin}/index.md)
- [Full Markdown](${config.origin}/llms-full.txt)
- [OpenAPI](${config.origin}/openapi.json)
- [JSON Schema](${config.origin}/schema.json)
- [Selection rules](${config.origin}/methodology/)
- [Monitoring prompt](${config.origin}/monitoring-prompt.txt)
- [CSV](${config.origin}/vendors.csv)
- [Discovery sources](${config.origin}/discovery-sources.json)
- [Microsoft CSP distributors](${config.origin}/api/v1/vendors?q=Microsoft%20CSP%20distributor) — publicly documented and historical candidates; authorization and regional scope must be independently checked.

## Reviewed vendor profiles

${profiles.map(v=>'- '+cite(v.vendor,config.origin+'/vendors/'+v.vendor_id+'.md')).join('\n')}
`
}
