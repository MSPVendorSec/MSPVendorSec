import {badge, date, esc, header} from './pages.mjs'
import {hostingTag} from './filters.mjs'
import {fields} from '../scripts/comparison.mjs'

const arrow = '<span aria-hidden="true">↗</span>'
const tag = (label,href) => `<a href="${esc(href)}">${esc(label)} ${arrow}</a>`
const button = (text,url) => `<a class="review-cta" href="${url}">${text} <span aria-hidden="true">→</span></a>`

export function introduction(report) {
  return `<section class="review-feature" aria-labelledby="review-heading">
    <div class="review-kicker">MSP security research <span>Reviewed ${date(report.updated)}</span></div>
    <div class="review-title"><div><h1 id="review-heading">Vendor security due diligence</h1>
      <p>See how remote management vendors handled real incidents and what to ask before you sign or renew.</p></div>
      ${button('Compare responses','/compare/')}</div>
    <div class="review-grid">${report.vendors.map(v=>`<a class="review-preview" href="/compare/?focus=${v.vendor_id}">
      <strong>${esc(v.vendor)} ${arrow}</strong><span>${esc(v.summary)}</span></a>`).join('')}</div>
  </section>`
}

function selected(v,render) {
  return v.cases.map((item,i)=>`<div data-case="${item.id}"${i?' hidden':''}>${render(item)}</div>`).join('')
}
function column(v) {
  return `<th scope="col" data-column="${v.vendor_id}">
    <a class="review-name" href="${v.profile_url}">${esc(v.vendor)} ${arrow}</a>
    <div class="case-picker">
      <select aria-label="Case for ${esc(v.vendor)}" data-pick="${v.vendor_id}">
        ${v.cases.map(c=>`<option value="${c.id}">${c.date.slice(0,4)} · ${esc(c.title)}</option>`).join('')}
      </select>
      <div class="paper-case" aria-hidden="true">${selected(v,c=>esc(c.title)+' · '+c.date.slice(0,4))}</div>
    </div>
  </th>`
}
function row(key,label,vendors,render) {
  return `<tr class="review-${key}"><th scope="row">${label}</th>
    ${vendors.map(v=>`<td data-column="${v.vendor_id}">${selected(v,render)}</td>`).join('')}</tr>`
}
function context(c) {
  return `<span class="case-role">${esc(c.role_label)}</span>
    <span class="case-date">${c.date_basis==='notice'?'Notice':'Event'} · ${date(c.date)}</span>
    ${c.event?`<span class="case-tags">${badge(c.severity)}${hostingTag(c.hosting)}</span>`:''}`
}
function sources(c) {
  return `<ul>${c.sources.map(s=>`<li>${tag(s.label,s.url)}</li>`).join('')}</ul>
    ${c.history_url?`<a class="case-file" href="${c.history_url}">Full incident record <span aria-hidden="true">→</span></a>`:'<small>Precaution only. Excluded from incident totals.</small>'}`
}

function controls(vendors) {
  const options=vendors.map(v=>`<option value="${v.vendor_id}">${esc(v.vendor)}</option>`).join('')
  return `<div class="compare-controls" hidden>
    <div class="mode-switch" role="group" aria-label="Comparison layout">
      <button type="button" id="show-all" aria-pressed="true">All vendors</button>
      <button type="button" id="show-pair" aria-pressed="false">Compare two</button>
    </div>
    <div class="pair-picker" hidden>
      <select id="review-left" aria-label="First vendor">${options}</select><span>and</span>
      <select id="review-right" aria-label="Second vendor">${options}</select>
    </div>
    <div class="compare-actions"><button type="button" id="reset-review">Reset</button>
      <button type="button" id="print-review">Print</button>
      <button type="button" id="share-review">Copy link</button></div>
    <span id="review-status" role="status" class="visually-hidden"></span>
  </div>`
}

export function comparisonPage(report,script) {
  const {vendors,title,updated,method}=report
  const names = vendors.map(v=>v.vendor).join(', ')
  return `<!doctype html><html lang="en-AU"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)} | ${esc(names)} | MSP VendorSec</title>
  <meta name="description" content="Compare ${esc(names)} on disclosure, containment and recovery. Includes public evidence and questions for your next supplier review.">
  <link rel="stylesheet" href="/directory.css"><link rel="describedby" href="/llms.txt">
  <link rel="alternate" type="text/markdown" href="/compare.md"><link rel="alternate" type="application/json" href="/compare.json">
  </head><body class="response-page">${header.replace('href="/compare/"','href="/compare/" aria-current="page"')}
  <main class="wrap" id="review">
    <section class="review-intro" aria-labelledby="review-title">
      <div class="review-kicker">Vendor security due diligence <span>Reviewed ${date(updated)}</span></div>
      <div class="review-title"><div><h1 id="review-title">${esc(title)}</h1>
        <p>Compare one case per vendor. Switch cases to see how the response changed across products and incidents.</p></div>
        ${button('Review questions','#questions')}</div>
    </section>
    ${controls(vendors)}
    <noscript><p>Showing the first case for each vendor. <a href="/compare.md">Read all cases and sources in Markdown</a>.</p></noscript>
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
      <div class="review-prompts">${vendors.map(v=>`<article data-prompt="${v.vendor_id}">
        <h3>${esc(v.vendor)}</h3><p>${esc(v.question)}</p>
        <p class="request"><strong>Evidence to request</strong> ${esc(v.request)}</p>
        <a href="${v.profile_url}#history">Full security history <span aria-hidden="true">→</span></a>
        <small>Reviewed ${date(v.checked)}</small></article>`).join('')}</div>
    </section>
    <footer class="foot"><p>All cases and references</p><div class="foot-links"><a href="/compare.md">Markdown</a><a href="/compare.json">JSON</a><a href="/incidents/">Incident index</a></div></footer>
  </main>
  <script>${script}</script></body></html>`
}
