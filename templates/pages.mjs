import MarkdownIt from 'markdown-it'
import {incidentChart, reachBar, reachScale} from './charts.mjs'
import {hostingTag, portfolioTag, portfolioFilters, incidentFilters, matchKeys} from './filters.mjs'
import {severities, vendorRole} from '../scripts/catalogue.mjs'

const md = new MarkdownIt({html:false, linkify:false, typographer:false})
// Record summaries are prose. Links live in the structured evidence fields.
const prose = new MarkdownIt({html:false}).disable(['image','link','autolink','heading','lheading','table'])
export const esc = value => md.utils.escapeHtml(String(value))
const num = value => value.toLocaleString('en-AU')
export function date(iso) {
  const day=iso.length===10
  return new Date(iso+(day?'':'-01')+'T00:00:00Z')
    .toLocaleDateString('en-AU',{year:'numeric',month:'short',day:day?'numeric':undefined,timeZone:'UTC'})
}
export const reach = r => (r.qualifier==='estimate'?'About ':'') + num(r.value) + (r.qualifier==='plus'?'+':'')
const link = (url,label) => `<a href="${esc(url)}">${esc(label)}</a>`
const references = links => `<div class="references">${links.map(s=>link(s.url,s.label)).join('')}</div>`
const productList = p => p.products.flatMap(g=>g.names)
const kinds = {
  integration:'Integration only',
  vendor:'Vendor systems', availability:'Service attack', exposure:'Data exposure',
  exploitation:'Exploitation observed', 'third-party':'Third party', misuse:'Misuse or impersonation'
}
export const status = {confirmed:'Confirmed',reported:'Reported',investigating:'Under investigation'}
const upper = level => level[0].toUpperCase()+level.slice(1)
export const badge = level => `<span class="severity sev-${level}"><span class="visually-hidden">Severity </span>${upper(level)}</span>`
const totalAt = (events,level) => events.filter(e=>e.severity===level).length
const severityMix = events => severities.filter(level=>totalAt(events,level)).map(level=>
  `<span class="severity sev-${level}">${totalAt(events,level)} ${level}</span>`).join('')
export const header = `<header><div class="wrap nav">
  <a class="brand" href="/"><svg aria-hidden="true" width="30" height="34" viewBox="0 0 30 34"><path fill="#066a53" d="M15 1 29 6v10c0 9-8 14-14 17C9 30 1 25 1 16V6Z"/><path fill="none" stroke="white" stroke-width="2.4" stroke-linecap="round" d="M9 11h12M9 16h12M9 21h7"/></svg>MSP VendorSec</a>
  <nav class="nav-links" aria-label="Main"><a class="review-nav" href="/compare/">Compare</a><a href="/#profiles">Profiles</a><a href="/incidents/">Incidents</a><a href="/#directory">Directory</a><a href="/research/">Research</a><a href="/methodology/">Methodology</a><a href="/#agents">For agents</a></nav>
</div></header>`

export function shell(title,content,alternates='') {
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)} | MSP VendorSec</title>
  <link rel="stylesheet" href="/directory.css"><link rel="describedby" href="/llms.txt">${alternates}
  </head><body>${header}<main class="wrap">${content}</main>
  <footer class="wrap foot">Independent directory · ${link('/methodology/','Coverage and sources')} · ${link('/agent-guide.md','Agent guide')}</footer></body></html>`
}

// Only counts of provider organisations belong on the common MSP scale.
function reachCell(v,config,detail=false) {
  if (v.reach?.unit !== 'msps') return '<small class="reach-missing">Unavailable</small>'
  return reachBar(v.reach.value,config.reach_scale_max)+(detail?reachScale(config.reach_scale_max):'')
}

export function measure(r) {
  if (r.unit==='msps') return 'Estimated reach · '+reach(r)+' MSPs'
  const label={partners:'partners',customers:'customer organisations',employees:'employees'}[r.unit]
  return 'Estimated MSP reach unavailable. Selection used '+(r.unit==='employees'?'company size':reach(r)+' '+label)
}

function vendorFinder(top,offline) {
  const ordered=[...top].sort((a,b)=>a.vendor.localeCompare(b.vendor,'en',{sensitivity:'base'}))
  return `<details class="profile-finder"><summary>Find a vendor A–Z</summary>
    <nav aria-label="All profiles in alphabetical order">${ordered.map(v=>link(offline?'#'+v.vendor_id:v.page_url,v.vendor)).join('')}</nav>
  </details>`
}

function profileGroup(id,label,items,config,offline) {
  if(!items.length) return ''
  return `<section class="profile-group" aria-labelledby="${id}">
    <h3 id="${id}">${label}</h3>
    <div class="rank-table" role="table" aria-labelledby="${id}">
      <div class="ranking rank-head" role="row"><span role="columnheader">Vendor</span>
        <span role="columnheader" class="portfolio">Primary use</span><span role="columnheader" class="host-column">Hosting</span><span role="columnheader" class="reach-heading">Estimated reach${reachScale(config.reach_scale_max)}</span>
        <span role="columnheader" class="origin">Founded</span></div>
      ${items.map(v=>`<div class="ranking rank-item" role="row" data-options="${v.profile.hosting.join(' ')}">
        <span role="cell" class="rank-name">${link(offline?'#'+v.vendor_id:v.page_url,v.vendor)}</span>
        <span role="cell" class="portfolio">${esc(v.profile.primary_use)}</span>
        <span role="cell" class="host-column">${portfolioTag(v.profile)}</span>
        <span role="cell" class="bar-cell">${reachCell(v,config)}</span>
        <span role="cell" class="origin">${v.profile.since}</span>
      </div>`).join('\n')}
    </div>
  </section>`
}

export function ranking({top,profiles,directory,events,config},offline=false) {
  const additional=profiles.slice(top.length)
  return `<section id="profiles" class="selection" aria-labelledby="profiles-title">
    <div class="lead"><div><p class="eyebrow">Research updated · ${date(directory.updated)}</p>
    <${offline?'h1':'h2'} id="profiles-title">MSP vendor profiles</${offline?'h1':'h2'}>
    <p class="sub">Explore ${profiles.length} profiles by product, hosting and security history.</p></div>
    <div class="lead-actions"><a class="btn primary" href="${offline?'#incidents':'/incidents/'}">Browse ${events.length} incidents <span aria-hidden="true">→</span></a>
    <a href="${offline?'#method':'/methodology/'}">How we chose the vendors</a></div></div>
    ${vendorFinder(profiles,offline)}
    <div class="portfolio-controls">${portfolioFilters(profiles)}
      <p class="fineprint">Bars compare MSP counts only. Unavailable means we found no separate MSP figure.${additional.length?` ${link('#incident-profiles','Jump to '+additional.length+' additional profiles ↓')}`:''}</p>
    </div>
    ${profileGroup('msp-profiles','MSP-focused vendors',top,config,offline)}
    <p class="fineprint">The first ${top.length} profiles are selected by MSP reach, then by partner count, customer count or team size. Reporting dates and regions vary.</p>
    ${profileGroup('incident-profiles','Additional vendors reviewed for incident response · A–Z',additional,config,offline)}
  </section>`
}


// One line per event. Multiple links preserve the scope at each vendor.
export function eventIndex(model,names,offline=false) {
  const {events,profiles}=model
  const stubs=model.directory.vendors.filter(v=>v.incident_stub)
  const years=[...new Set(events.map(e=>e.date.slice(0,4)))]
  const byYear=new Map(years.map(year=>[year,events.filter(e=>e.date.startsWith(year))]))
  const yearKeys=year=>matchKeys(byYear.get(year))
  const back=offline?'#profiles':'/#profiles'
  const section=`<article class="event-index" id="incidents">
    <div class="crumb">${link(back,'All MSP profiles')}${offline?'':'<div class="downloads">'+link('/incidents.csv','CSV')+link('/incidents.json','JSON')+'</div>'}</div>
    <div class="profile-intro"><p class="eyebrow">${profiles.length} full profiles · ${stubs.length?`${stubs.length} incident ${stubs.length===1?'stub':'stubs'} · `:''}Updated ${date(model.directory.updated)}</p>
    <h1>Security incident index</h1>
    <p>Reports include attacks on customers and impersonation. Choose a vendor for details and sources. ${link(offline?'#method':'/methodology/','How we assign tags')}</p></div>
    <nav class="jumps evidence-links" aria-label="Incident research">
      ${stubs.length?link('#incident-stubs','Browse incident stubs'):''}
      ${offline?'':link('/coverage/','Source review')+link('/research/','Contribute research')}
    </nav>
    ${incidentChart(events)}
    ${stubs.length?`<details class="stub-list">
      <summary>Vendors awaiting a full review (${stubs.length})</summary>
      <div id="incident-stubs">
        <p>Each page has at least one sourced record. Some vendors appear only through a connected product.</p>
      <ul>${stubs.map(v=>`<li>${link(offline?'#'+v.vendor_id:v.page_url,v.vendor)} <span>${v.incident_stub.incidents.length}</span></li>`).join('')}</ul></div>
    </details>`:''}
    ${incidentFilters(events)}
    ${years.map(year=>`<section id="year-${year}" data-match="${yearKeys(year)}"><h2>${year}</h2>
      ${byYear.get(year).map(e=>`<article class="index-entry" data-severity="${e.severity}" data-hosting="${e.hosting}" data-match="${matchKeys([e])}">
        <div class="event-date">${badge(e.severity)}<time datetime="${e.date}">${date(e.date)}</time><span>${e.date_basis==='event'?'Event date':'Notice date'}</span></div>
        <div><h3>${esc(e.title)}</h3>
        <p class="index-vendors">${Object.keys(e.affects).filter(id=>names.has(id)).map(id=>link(offline?'#'+id+'-'+e.id:'/vendors/'+id+'/#'+e.id,names.get(id))+(e.integration_only?.includes(id)?' <small>(integration)</small>':e.misuse_only?.includes(id)?' <small>(tool misuse)</small>':e.third_party_only?.includes(id)?' <small>(third party)</small>':'')).join(' · ')}</p></div>
        <div class="index-label">${hostingTag(e.hosting)}<span class="kind">${kinds[e.kind]}</span><span>${status[e.status]}</span></div>
        </article>`).join('')}
    </section>`).join('')}
    <div class="crumb">${link('#incidents','Back to the incident index')}${link(back,'All MSP profiles')}</div>
  </article>`
  return offline?section:shell('Security incident index',section)
}

function company(v,config) {
  const p=v.profile
  return `<section class="company" aria-label="Company details">
  <div class="facts${p.staff?' staffed':''}">
    <div class="reach-fact"><span>Estimated reach</span>${reachCell(v,config,true)}</div>
    <div><span>Founded</span><strong>${p.since}</strong><small>About ${p.age_years} years in ${p.age_as_of_year}</small></div>
    ${p.staff?`<div><span>Employees</span><strong>${esc(p.staff.size)}</strong><small>${link(p.staff.source,p.staff.basis)}</small></div>`:''}
    <div><span>Operating base</span><strong>${esc(p.base)}</strong><small>${esc(p.entity)}</small></div>
  </div>
  ${v.reach?`<p>${esc(v.reach.note)} ${link(v.reach.source,v.reach.unit==='msps'?'Reach source':'Selection source')}</p>`:'<p>This profile follows a documented incident. We could not verify a separate count of MSP organisations.</p>'}
  <p>${esc(p.age_basis)}</p>${references(p.company_sources)}
  </section>`
}

function products(p) {
  return `<section class="block" id="products"><div class="block-title"><h2>Known products</h2><span>${productList(p).length} products and modules</span></div>
    <div class="hosting-guide"><p>${esc(p.hosting_note)}</p>${references(p.hosting_sources)}</div>
    <dl class="products">${p.products.map(g=>`<div><dt>${esc(g.area)}<span class="group-hosting">${hostingTag(g.hosting)}</span></dt>
      <dd>${g.names.map(esc).join(' · ')}</dd><dd>${link(g.source,'Source')}</dd></div>`).join('')}</dl></section>`
}

function scope(v,e){
  const text=e.affects[v.vendor_id]
  const lead='<strong>'+esc(v.vendor)+'</strong>'
  return text.startsWith(v.vendor+' ')?lead+esc(text.slice(v.vendor.length)):lead+' · '+esc(text)
}

export function caseLink(review, event) {
  if (!review?.cases?.some(c=>c.event===event)) return null
  const id=review.vendor_id
  return '/compare/?focus='+id+'&'+id+'='+event
}

function reviewCard(review, offline) {
  if (!review) return ''
  return `<section class="response-summary" aria-label="Incident response review">
    <p class="eyebrow">Incident response · ${date(review.checked)}</p>
    <p>${esc(review.summary)}</p>
    <h3>Ask ${esc(review.vendor)}</h3>
    <p>${esc(review.question)}</p>
    <p class="request"><strong>Evidence to request</strong> ${esc(review.request)}</p>
    ${offline?'':link('/compare/?focus='+review.vendor_id,'Compare responses and sources →')}
  </section>`
}

function timeline(v, names, offline, review) {
  const p=v.profile
  const history=(p??v.incident_stub).incidents
  const latest=history.map(e=>e.checked).sort().at(-1)
  const connected=history.filter(e=>e.integration_only?.includes(v.vendor_id)).length
  const misuse=history.filter(e=>vendorRole(e,v.vendor_id)==='misuse').length
  const thirdParty=history.filter(e=>e.third_party_only?.includes(v.vendor_id)).length
  const context=[
    thirdParty&&`${thirdParty} ${thirdParty===1?'report concerns':'reports concern'} indirect impact through another company`,
    misuse&&`${misuse} ${misuse===1?'report concerns':'reports concern'} tool misuse or impersonation`,
    connected&&`${connected} ${connected===1?'report concerns':'reports concern'} an integration only`
  ].filter(Boolean)
  const label=history.length ? history.length+(history.length===1?' record':' records') : 'Public sources checked'
  return `<section class="block" id="history"><div class="block-title"><h2>Security history</h2><span>${label}</span></div>
    ${history.length>1?`<div class="severity-mix" aria-label="Records by severity">${severityMix(history)}</div>`:''}
    ${context.length?`<p class="fineprint">${context.join(' and ')}. ${misuse+connected+thirdParty===1?'This does':'These do'} not establish a breach of ${esc(v.vendor)}.</p>`:''}
    ${incidentChart(history,id=>'#'+(offline?v.vendor_id+'-':'')+id,Number((p?.incident_review.checked??latest).slice(0,4)))}
    ${p?`<div class="review"><strong>History reviewed ${date(p.incident_review.checked)}</strong>
      ${history.length?'':'<p>No qualifying public incident found in this review. Private or undiscovered incidents may exist.</p>'}
      <p>${esc(p.incident_review.note)}</p>${references(p.incident_review.sources)}
    </div>`:`<p class="review">Most recent record check · ${date(latest)}. This history is partial. Use the original sources to verify impact.</p>`}
    ${history.length?'':'<p class="fineprint">Check the official channels for new information.</p>'}
    ${history.map(e=>{
      const compare=!offline&&caseLink(review,e.id)
      const also=Object.keys(e.affects).filter(id=>id!==v.vendor_id&&names.has(id))
      return `<article id="${e.id}" class="event">
        <div class="event-date"><time datetime="${e.date}">${date(e.date)}</time><span>${e.date_basis==='notice'?'Notice date':'Event date'}</span></div>
        <div class="event-body"><div class="labels">${badge(e.severity)}${hostingTag(e.hosting)}<span class="kind">${kinds[vendorRole(e,v.vendor_id)]}</span><span>${status[e.status]}</span><span>Checked ${date(e.checked)}</span></div>
          <h3>${esc(e.title)}</h3><div class="affected">${scope(v,e)}</div>
          ${prose.render(e.summary)}
          <p class="hosting-note"><strong>Affected hosting</strong> · ${esc(e.hosting_note)}</p>
          <p class="severity-note sev-${e.severity}"><strong>Why ${e.severity}?</strong> ${esc(e.severity_reason)}</p>
          ${also.length?`<p>Also recorded for ${also.map(id=>link(offline?'#'+id+'-'+e.id:'/vendors/'+id+'/#'+e.id,names.get(id))).join(', ')}.</p>`:''}
          ${references(e.sources)}
          ${compare?`<p class="compare-case">${link(compare,'Compare this response →')}</p>`:''}</div>
      </article>`
    }).join('\n')}
    <p class="index-return">${link(offline?'#incidents':'/incidents/','Browse the full incident index')}</p>
  </section>`
}

function channels(v) {
  return `<section class="block channels" id="notices"><h2>Notification channels</h2>
    ${v.channels.length?`<p class="muted">Check the scope of each link. Service status can omit security incidents.</p>`:
      '<p>No reviewed notification route yet. A public listing only establishes the vendor name.</p>'}
    ${v.channels.map(c=>`<div class="channel"><span class="scope">${esc(c.scope)}</span>
      <h3>${link(c.url,c.label)}</h3><p>${esc(c.note)}</p>
      <p class="muted">${esc(c.method)}${c.recipient?' · '+esc(c.recipient):''}</p>
      <small>Checked ${date(c.review_date)} · ${c.notification_delivery_tested?'Delivery tested':'Delivery untested'}</small>
    </div>`).join('')}
    </section>`
}

function listings(v) {
  if (!v.discovery_sources.length) return ''
  return `<details class="sources"><summary>Name and listing evidence</summary>
    <p>These listings establish the name only.</p>
    <ul>${v.discovery_sources.map(d=>`<li>${link(d.identity_reference||d.profile_url||d.url,d.identity_reference?d.listed_name+' source':d.event)} · ${esc(d.listed_name)}</li>`).join('')}</ul>
    </details>`
}

export function vendorContent(v,names,config,offline=false,reviewed=false) {
  const p=v.profile
  const id=v.vendor_id
  const contribute=offline?'':link('/research/?vendor='+id,'Research '+v.vendor+' →')
  return `<article class="profile${v.incident_stub?' stub':''}" id="${id}">
    <div class="crumb">${link(offline?(p?'#profiles':'#incident-stubs'):p?'/#profiles':'/#directory',p?'All MSP profiles':offline?'Incident stubs':'All vendors')}
      ${offline?'':`<div class="downloads">${link('/vendors/'+id+'.md','Markdown')}${link('/api/v1/vendors/'+id,'JSON')}</div>`}</div>
    <div class="profile-intro"><div class="profile-category"><p class="eyebrow">${p?(p.rank===null?'Incident response review':v.reach.focus==='marketplace'?'Cloud marketplace':v.reach.focus==='msp-service'?'MSP vendor':'MSP platform'):v.incident_stub?'Incident stub · research open':'Directory entry'}</p>${p?portfolioTag(p):''}</div>
      <h1>${esc(v.vendor)}</h1>
      ${p?prose.render(p.summary):`<p>${esc(v.category)}${v.category_provisional?' · provisional category':''}</p>`}
      ${p&&v.aliases.length?`<p class="fineprint">Related names · ${v.aliases.map(esc).join(' · ')}</p>`:''}
      ${v.password_manager?`<p class="fineprint"><strong>Password management · ${esc(v.password_manager.kind.replaceAll('_',' '))} · ${esc(v.password_manager.status.replaceAll('_',' '))}</strong> · ${esc(v.password_manager.products)}. ${esc(v.password_manager.note)} ${link(v.password_manager.source,'Product evidence')} · Checked ${date(v.password_manager.checked)}. Product identity is separate from notification delivery.</p>`:''}
      ${v.csp_provider?`<p class="fineprint"><strong>Microsoft CSP distributor · ${v.csp_provider.status==='documented'?'Public programme evidence':'Historical / verification required'}</strong> · ${esc(v.csp_provider.regions)}. ${esc(v.csp_provider.note)} ${link(v.csp_provider.source,'Evidence')} · Checked ${date(v.csp_provider.checked)}. Current authorization is not verified.</p>`:''}
    </div>
    ${p?`<nav class="jumps" aria-label="Profile sections"><a href="#products">Products</a><a href="#history">Security history</a><a href="#notices">Notification channels</a>${reviewed&&!offline?link('/compare/?focus='+id,'Compare incident responses →'):''}${contribute}</nav>
      ${company(v,config)}<div class="detail-layout"><div>${products(p)}${timeline(v,names,offline,reviewed)}</div>
      <aside>${reviewCard(reviewed,offline)}${channels(v)}${listings(v)}<p class="fineprint">Company and products checked ${date(p.checked)}.</p></aside></div>`:
      v.incident_stub?`<nav class="jumps" aria-label="Incident stub sections">${link('#history','Security history')}${link('#notices','Notification channels')}${contribute}</nav>
        <div class="detail-layout"><div>${timeline(v,names,offline)}</div>
        <aside><section class="stub-invite"><h2>Help complete this profile</h2>
          <p>We have public incident evidence for ${esc(v.vendor)}. Company details, product coverage and the wider history still need research.</p>
          ${v.products?`<p><strong>Product context</strong><br>${esc(v.products)}</p>`:''}
          ${v.aliases.length?`<p>Also known as ${v.aliases.map(esc).join(', ')}.</p>`:''}
          ${contribute}</section>${channels(v)}${listings(v)}</aside></div>`:
      `<div class="basic"><p>${v.related_profile_id?
          `See the ${link('/vendors/'+v.related_profile_id+'/',names.get(v.related_profile_id)+' profile and incident history')}. Each record identifies the product or service involved.`:
          `Company details and incident history are outside the current profile review. ${link('/methodology/','Read the selection criteria')}`}</p>
        ${v.products?`<p>Product or service context · ${esc(v.products)}</p>`:''}
        ${v.aliases.length?`<p>Known names · ${v.aliases.map(esc).join(', ')}</p>`:''}
        <p>${contribute}</p>${channels(v)}${listings(v)}</div>`}
  </article>`
}

export function vendorPage(v,names,config,reviewed=false) {
  return shell(v.vendor,vendorContent(v,names,config,false,reviewed),
    `<link rel="alternate" type="text/markdown" href="/vendors/${v.vendor_id}.md"><link rel="alternate" type="application/json" href="/api/v1/vendors/${v.vendor_id}">`)
}

export function methodContent(model, copy) {
  const compared=model.directory.vendors.filter(v=>v.reach)
  return `<article class="method" id="method">
    <h1>Coverage and selection</h1>
    <p>We screened ${model.directory.vendors.length} directory listings. This edition covers ${model.top.length} MSP-focused vendors and ${model.profiles.length-model.top.length} additional incident profiles. Only the first group is selected by reach. The notes below document the evidence considered for that group.</p>
    ${md.render(copy).replace('<h2>How we compare incident responses</h2>','<h2 id="response-method">How we compare incident responses</h2>')}
    <h2>Company comparisons</h2>
    <p>Source checks are dated individually. Dates show when we checked a claim. A source may refer to an earlier period.</p>
    ${[['MSP vendors considered for full profiles',model.rankings],['Other comparisons',compared.filter(v=>!model.rankings.includes(v))]].map(([label,items])=>
      `<h3>${label}</h3><dl class="compared">${items.map(v=>`<div><dt>${link(v.reach.source,v.vendor)}</dt><dd>Checked ${date(v.reach.checked)}<br>${esc(v.reach.note)}</dd></div>`).join('')}</dl>`).join('')}
    </article>`
}

export const methodPage = content => shell('Coverage and selection',content)

// A single reviewed, portable reading copy. No remote JavaScript or data requests.
export function offlineGuide(model,names,method,css,reviewed=new Map()) {
  const chapters=[...model.profiles,...model.directory.vendors.filter(v=>v.incident_stub)].map(v=>vendorContent(v,names,model.config,true,reviewed.get(v.vendor_id))
    .replace(/href="#(products|history|notices)"/g, 'href="#'+v.vendor_id+'-$1"')
    .replace(/id="(products|history|notices|\d{4}-[^"]+)"/g, 'id="'+v.vendor_id+'-$1"')).join('\n')
  return `<!doctype html><html lang="en-AU"><head><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>MSP vendor profiles · ${esc(model.directory.updated)}</title>
    <style>${css}</style></head><body class="offline">
    <header><div class="wrap nav">${link('#profiles','MSP Security Notices')}<nav aria-label="Guide">${link('#incidents','Incidents')}${link('#method','Methodology')}</nav></div></header>
    <main class="wrap">${ranking(model,true)}${chapters}${eventIndex(model,names,true)}${method}</main>
    <footer class="wrap foot">${link('#profiles','Back to MSP profiles')}</footer>
    </body></html>`
}
