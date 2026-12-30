import {badge, date, esc, header, status} from './pages.mjs'
import {hostingTag} from './filters.mjs'
import {fields} from '../scripts/comparison.mjs'

const arrow = '<span aria-hidden="true">↗</span>'
const tag = (label,href) => `<a href="${esc(href)}">${esc(label)} ${arrow}</a>`
const button = (text,url) => `<a class="review-cta" href="${url}">${text} <span aria-hidden="true">→</span></a>`

const visibleLimit=4
const hidden=i=>i>=visibleLimit?' hidden':''
const alphabetical=vendors=>[...vendors].sort((a,b)=>a.vendor.localeCompare(b.vendor,'en',{sensitivity:'base'}))

export function introduction(report) {
  return `<section class="review-feature" aria-labelledby="review-heading">
    <div class="review-kicker">MSP security research <span>Reviewed ${date(report.updated)}</span></div>
    <div class="review-title"><div><h1 id="review-heading">Vendor security due diligence</h1>
      <p>Compare how ${report.vendors.length} vendors disclosed incidents, helped customers recover and followed up. Find questions to ask before you sign or renew.</p></div>
      ${button('Compare responses','/compare/')}</div>
    <div class="review-grid">${report.vendors.slice(0,visibleLimit).map(v=>`<a class="review-preview" href="/compare/?focus=${v.vendor_id}">
      <strong>${esc(v.vendor)} ${arrow}</strong><span>${esc(v.summary)}</span></a>`).join('')}</div>
    <details class="profile-finder review-finder"><summary>Compare any of the ${report.vendors.length} vendors</summary>
      <nav aria-label="Start a comparison">${alphabetical(report.vendors).map(v=>`<a href="/compare/?focus=${v.vendor_id}">${esc(v.vendor)}</a>`).join('')}</nav>
    </details>
  </section>`
}

function selected(v,render) {
  return v.cases.map((item,i)=>`<div data-case="${item.id}"${i?' hidden':''}>${render(item)}</div>`).join('')
}
function column(v,i) {
  const name=esc(v.vendor)
  return `<th scope="col" data-column="${v.vendor_id}"${hidden(i)}>
    <div class="vendor-heading">
      <span class="vendor-picker"><span aria-hidden="true">${name}</span></span>
      <a class="review-name" href="${v.profile_url}" title="View ${name} profile" aria-label="View ${name} profile"><span class="plain-name">${name}</span> ${arrow}</a>
    </div>
    <div class="case-picker${v.cases.length===1?' single-case':''}">
      <select aria-label="Case for ${name}" data-name="${name}" data-pick="${v.vendor_id}"${v.cases.length===1?' disabled':''}>
        ${v.cases.map(c=>`<option value="${c.id}">${c.date.slice(0,4)} · ${esc(c.title)}</option>`).join('')}
      </select>
      <div class="paper-case">${selected(v,c=>esc(c.title)+' · '+c.date.slice(0,4))}</div>
    </div>
  </th>`
}
function row(key,label,vendors,render) {
  return `<tr class="review-${key}"><th scope="row">${label}</th>
    ${vendors.map((v,i)=>`<td data-column="${v.vendor_id}"${hidden(i)}>${selected(v,render)}</td>`).join('')}</tr>`
}
function context(c) {
  return `<span class="case-role">${esc(c.role_label)}</span>
    <span class="case-date">${c.date_basis==='notice'?'Notice':'Event'} · ${date(c.date)}${c.status?' · '+status[c.status]:''}</span>
    ${c.event?`<span class="case-tags">${badge(c.severity)}${hostingTag(c.hosting)}</span>`:''}`
}
function sources(c) {
  return `<ul>${c.sources.map(s=>`<li>${tag(s.label,s.url)}</li>`).join('')}</ul>
    ${c.history_url?`<a class="case-file" href="${c.history_url}">Full incident record <span aria-hidden="true">→</span></a>`:'<small>Precaution only. Excluded from incident totals.</small>'}`
}

function controls(vendors) {
  const options=alphabetical(vendors).map(v=>`<option value="${v.vendor_id}">${esc(v.vendor)}</option>`).join('')
  const slots=['left','right','third','fourth'].slice(0,vendors.length)
  return `<div class="compare-controls" hidden>
    <div class="mode-switch" role="group" aria-label="Number of vendors">
      ${slots.slice(1).map((_,i)=>`<button type="button" data-count="${i+2}" aria-pressed="false">${i+2} vendors</button>`).join('')}
    </div>
    <div id="vendor-pickers" hidden>
      ${slots.map((slot,i)=>`<select id="review-${slot}" data-slot="${slot}" aria-label="Vendor in column ${i+1}">${options}</select>`).join('')}
    </div>
    <button type="button" id="switch-pair" hidden>Show last two</button>
    <div class="compare-actions"><button type="button" id="reset-review">Reset</button>
      <button type="button" id="print-review">Print</button>
      <button type="button" id="share-review">Copy link</button></div>
    <span id="review-status" role="status" class="visually-hidden"></span>
  </div>`
}

export function comparisonPage(report,script) {
  const {vendors,title,updated,method}=report
  return `<!doctype html><html lang="en-AU"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)} | MSP VendorSec</title>
  <meta name="description" content="Compare ${vendors.length} vendors on disclosure, containment and recovery. Includes public evidence and questions for your next supplier review.">
  <link rel="stylesheet" href="/directory.css"><link rel="describedby" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/compare.md"><link rel="alternate" type="application/json" href="/compare.json">
  </head><body class="response-page">${header.replace('href="/compare/"','href="/compare/" aria-current="page"')}
  <main class="wrap" id="review">
    <section class="review-intro" aria-labelledby="review-title">
      <div class="review-kicker">Vendor security due diligence <span>Reviewed ${date(updated)}</span></div>
      <div class="review-title"><div><h1 id="review-title">${esc(title)}</h1>
        <p>Choose from ${vendors.length} vendors in the table. Select an incident under each name to compare the response and supporting evidence.</p></div>
        ${button('Review questions','#questions')}</div>
    </section>
    ${controls(vendors)}
    <noscript><p>Showing the first case for the featured vendors. <a href="/compare.md">Read all cases and sources in Markdown</a>.</p></noscript>
    <div class="matrix-frame">
      <table class="response-matrix" aria-describedby="case-note">
        <caption class="visually-hidden">Vendor responses and the public evidence for each selected case</caption>
        <thead><tr><th scope="col">Vendor &amp; case</th>${vendors.map(column).join('')}</tr></thead>
        <tbody>${Object.entries(fields).map(([key,label])=>row(key,label,vendors,c=>
          (key==='scope'?context(c):'')+esc(c[key]))).join('')}
          ${row('sources','Sources',vendors,sources)}
        </tbody>
      </table>
    </div>
    <p class="review-note" id="case-note">${esc(method)} <a href="/methodology/#response-method">How we compare cases</a></p>
    <section id="questions" class="review-questions" aria-labelledby="questions-title">
      <div class="questions-title"><div><p class="eyebrow">For your next supplier review</p><h2 id="questions-title">Questions to ask vendors</h2></div>
        <a href="/review-questions.md" download>Download all questions <span aria-hidden="true">↓</span></a></div>
      <div class="review-prompts">${vendors.map((v,i)=>`<article data-prompt="${v.vendor_id}"${hidden(i)}>
        <h3>${esc(v.vendor)}</h3><p>${esc(v.question)}</p>
        <p class="request"><strong>Evidence to request</strong> ${esc(v.request)}</p>
        <a href="${v.profile_url}#history">Full security history <span aria-hidden="true">→</span></a>
        <small>Reviewed ${date(v.checked)}</small></article>`).join('')}</div>
    </section>
    <footer class="foot"><p>All cases and references</p><div class="foot-links"><a href="/compare.md">Markdown</a><a href="/compare.json">JSON</a><a href="/incidents/">Incident index</a></div></footer>
  </main>
  <script>${script}</script></body></html>`
}
