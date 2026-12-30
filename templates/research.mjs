import MarkdownIt from 'markdown-it'
import {date,esc,shell} from './pages.mjs'

const format=new MarkdownIt({html:false,linkify:false}).disable('image')
const issue='https://github.com/MSPVendorSec/MSPVendorSec/issues/new?template=vendor-research.yml'
const contributing='https://github.com/MSPVendorSec/MSPVendorSec/blob/main/CONTRIBUTING.md'
const cta=`<a class="btn primary" href="${issue}">Submit public research ↗</a><a href="${contributing}">How to submit a pull request ↗</a>`

export function researchPage(model,guide,prompt,js) {
  const {vendors}=model.directory
  const intro=guide.trim().split(/\n## /)
  const [heading,...rest]=intro.shift().split('\n')
  const steps=intro.map((s,i)=>({id:'step-'+(i+1),name:s.split('\n')[0],body:s.slice(s.indexOf('\n')+1)}))
  const stubs=vendors.filter(v=>v.incident_stub)
  return shell('Research a vendor',`<article class="research-guide">
    <div class="profile-intro"><p class="eyebrow">Community research</p>
      <h1>${esc(heading.replace(/^#\s*/,''))}</h1>${format.render(rest.join('\n'))}
    </div>
    <div class="research-start">
      <section class="research-prompt" aria-labelledby="assistant-heading">
        <h2 id="assistant-heading">Research with an assistant</h2>
        <p>Choose a public vendor name. Copy the prompt into an assistant with web access and check its sources before sharing.</p>
        <label for="research-vendor">Vendor</label>
        <input type="text" id="research-vendor" list="vendor-names" placeholder="Search or enter a vendor" maxlength="100" autocomplete="off">
        <datalist id="vendor-names">${vendors.map(v=>`<option value="${esc(v.vendor)}" data-id="${v.vendor_id}"></option>`).join('')}</datalist>
        <p class="research-existing" id="vendor-context">${stubs.length?`<a href="/incidents/#incident-stubs">Explore ${stubs.length} incident ${stubs.length===1?'stub':'stubs'}</a>`:'<a href="/#directory">Browse the directory for a vendor to research</a>'}</p>
        <label for="research-prompt" class="visually-hidden">Research prompt</label>
        <textarea id="research-prompt" readonly rows="5" data-pattern="${esc(prompt)}" data-origin="${esc(model.config.origin)}">${esc(prompt.replace('{{vendor}}','[vendor name]').replace('{{existing}}','Look up its existing directory entry.'))}</textarea>
        <div class="copy-actions"><button type="button" class="btn primary" id="copy-research">Copy prompt</button><a href="/llm.txt">Read llm.txt</a><span role="status" id="copy-result"></span></div>
        <noscript>Replace [vendor name] in the text above and copy it manually.</noscript>
      </section>
      <aside class="research-share"><p class="eyebrow">Public sources only</p>
        <h2>Share what you found</h2>
        <p>Found a missing incident, a recovery update or a correction? Send the direct link and a short explanation. A public Zendesk help article is welcome.</p>
        <p><strong>Anyone can read a GitHub submission.</strong> Leave out tickets, attachments, private messages, customer details and credentials.</p>
        <div class="share-actions">${cta}</div>
      </aside>
    </div>
    <div class="research-body">
      <nav aria-label="Research steps"><h2>Research steps</h2>${steps.map(s=>`<a href="#${s.id}">${esc(s.name)}</a>`).join('')}
        <a href="/coverage/">Source review →</a></nav>
      <div class="instructions">${steps.map(s=>`<section id="${s.id}"><h2>${esc(s.name)}</h2>${format.render(s.body)}</section>`).join('')}
        <div class="share-actions">${cta}</div></div>
    </div>
  </article><script>${js}</script>`,'<link rel="alternate" type="text/plain" href="/llm.txt">')
}

export function coveragePage(model,review,js) {
  const events=new Map(model.events.map(e=>[e.id,e]))
  const names=new Map(model.directory.vendors.map(v=>[v.vendor_id,v.vendor]))
  const result=row=>row.events?row.events.map(id=>{
    const e=events.get(id)
    const primary=Object.keys(e.affects).find(k=>!e.integration_only?.includes(k)&&!e.misuse_only?.includes(k))
    return `<a href="/vendors/${primary}/#${id}">${esc(names.get(primary))} · ${esc(e.title)}</a>`
  }).join(''):esc(review.reasons[row.reason])
  const rows=(entries,summary=false)=>`<ol class="evidence-rows">${entries.map(row=>{
    const domain=new URL(row.source).hostname.replace(/^www\./,'')
    const detail=summary?'MSP Incidents summary':date(row.date)+' · '+row.type.toUpperCase()+' · '+domain
    const cve=row.type==='kev'?row.source.split('/').at(-1):null
    const also=cve?`<a class="catalog-source" href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog?field_cve=${esc(cve)}">CISA · ${esc(cve)} ↗</a>`:''
    return `<li><div class="original-source"><a href="${esc(row.source)}">${esc(row.label)} ↗</a><small>${esc(detail)}</small>${also}</div><div class="source-decision">${result(row)}</div></li>`
  }).join('')}</ol>`
  const c=review.counts
  return shell('Incident source review',`<article class="source-review">
    <div class="crumb"><a href="/incidents/">All incidents</a><div class="downloads"><a href="/coverage.json">Download review data</a></div></div>
    <div class="profile-intro"><p class="eyebrow">Source review · ${date(review.checked)}</p>
      <h1>From alerts to incident records</h1>
      <p>We checked ${c.summaries} public <a href="${review.source}#incidents">MSP Incidents summaries</a> and ${c.alerts} visible <a href="${review.source}#alerts">alerts</a>. These sources led to ${c.distinct_incidents} distinct records in the directory, including records we already held.</p>
      <p>The visible alert list spanned ${date(review.alerts.at(-1).date)} to ${date(review.alerts[0].date)}. This dated snapshot is independent of MSP Incidents. It does not cover the complete history of any vendor.</p>
    </div>
    <div class="review-explainer"><h2>How we counted</h2>
      <p>${c.linked_alerts} alerts linked to documented events. We kept ${c.excluded_alerts} other notices out of the incident totals. Updates and integration warnings can refer to one event. Some summaries combine separate incidents, and a news roundup can mention more than one record.</p>
      <p>Each entry links to a public source and our review outcome. Check the evidence on the vendor page. A known exploited vulnerability identifies attacks on a product and cannot establish a breach of its publisher. <a href="/methodology/">Read the method</a> or <a href="/research/">contribute a correction</a>.</p>
    </div>
    <div class="source-tools" hidden><label for="source-search">Search all sources</label>
      <input type="search" id="source-search" placeholder="Vendor, CVE or outcome" autocomplete="off" aria-controls="source-summaries alert-decisions">
      <span id="source-total" role="status">${c.summaries+c.alerts} public links</span></div>
    <section id="source-summaries"><h2>Incident summaries (${c.summaries})</h2>${rows(review.summaries,true)}</section>
    <details id="alert-decisions" class="review-alerts"><summary>Alert decisions (${c.alerts})</summary>
      <p id="alerts">Links are ordered by the alert’s publication or update date. This can differ from when an event happened.</p>${rows(review.alerts)}</details>
    <p class="index-return"><a href="/incidents/">Return to the incident index</a></p>
  </article><script>${js}</script>`,'<link rel="alternate" type="application/json" href="/coverage.json">')
}
