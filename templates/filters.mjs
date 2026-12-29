import {severities,hostingTypes} from '../scripts/catalogue.mjs'

// Static markup and :has() keep the downloaded HTML usable without a script or server.
const labels={all:'All',cloud:'Cloud','self-hosted':'Self-hosted',both:'Cloud + self-hosted',unknown:'Unspecified','not-applicable':'Not applicable'}
export const hostingLabel=key=>labels[key]
export function hostingTag(key){
  return `<span class="hosting host-${key}"><span class="visually-hidden">Hosting </span>${hostingLabel(key)}</span>`
}
export function portfolioTag(profile){
  const models=profile.hosting
  return hostingTag(models.length===2?'both':models[0]||'unknown')
}
const levels=['all',...severities]
const models=['cloud','self-hosted']
const modes=['all',...hostingTypes.filter(h=>h!=='both')]
export const matchesIncident=(event,level,mode,omitMisuse=false)=>
  (!omitMisuse||event.kind!=='misuse')&&(level==='all'||event.severity===level)&&
  (mode==='all'||mode===event.hosting||event.hosting==='both'&&models.includes(mode))
const pairs=levels.flatMap(level=>modes.map(mode=>({level,mode,key:level+'_'+mode})))
export const filterPairs=[...pairs,...pairs.map(p=>({...p,omitMisuse:true,key:'omit_'+p.key}))]
// Year links, year sections, chart and rows all use the same combined selection.
export function matchKeys(events){
  return filterPairs.filter(({level,mode,omitMisuse})=>events.some(e=>matchesIncident(e,level,mode,omitMisuse))).map(p=>p.key).join(' ')
}
function buttons(name,legend,items){
  return `<fieldset class="filter-row ${name}-filter"><legend>${legend}</legend>
    <div>${items.map(({value,title,counts,tone})=>`<label class="${tone}"><input type="radio" name="${name}" value="${value}"${value==='all'?' checked':''}>
      <span>${title}</span> ${counts}</label>`).join('')}</div></fieldset>`
}
export function portfolioFilters(top){
  return buttons('portfolio','Hosting options',['all',...models].map(value=>({
    value,title:value==='all'?'All vendors':labels[value],tone:'filter-'+value,
    counts:`<b>${top.filter(v=>value==='all'||v.profile.hosting.includes(value)).length}</b>`
  })))
}
export function incidentFilters(events){
  const count=(level,mode,omit)=>events.filter(e=>matchesIncident(e,level,mode,omit)).length
  const counts=(attr,level,mode)=>`<b ${attr}>${count(level,mode)}</b><b ${attr} data-omit>${count(level,mode,true)}</b>`
  const impact=buttons('severity','Severity',levels.map(value=>({
    value,title:value[0].toUpperCase()+value.slice(1),tone:'sev-'+value,
    counts:modes.map(mode=>counts(`data-for-hosting="${mode}"`,value,mode)).join('')
  })))
  const hosting=buttons('hosting','Affected hosting',modes.map(value=>({
    value,title:labels[value],tone:'filter-'+value,
    counts:levels.map(level=>counts(`data-for-severity="${level}"`,level,value)).join('')
  })))
  const missing=filterPairs.filter(({level,mode,omitMisuse})=>!count(level,mode,omitMisuse)).map(p=>p.key).join(' ')
  return `<div class="event-filters">${impact}${hosting}
    <label class="omit-misuse"><input type="checkbox" name="omit-misuse">Hide tool misuse and brand impersonation</label></div>
    <p class="filter-empty" role="status" data-match="${missing}">No incidents match these filters. Choose All or include misuse and impersonation.</p>`
}
export function filterStyles(){
  const active=(name,value)=>`:has([name="${name}"][value="${value}"]:checked)`
  const hide=(name,value)=>`.event-index${active(name,value)} [data-for-${name}]:not([data-for-${name}="${value}"])`
  const omit=':has([name="omit-misuse"]:checked)'
  const rules=[
    `.event-index${omit} .filter-row b:not([data-omit])`,
    `.event-index:not(${omit}) [data-omit]`,
    ...models.map(mode=>`.selection${active('portfolio',mode)} [data-options]:not([data-options~="${mode}"])`),
    ...levels.map(level=>hide('severity',level)),...modes.map(mode=>hide('hosting',mode)),
    ...filterPairs.map(({level,mode,key,omitMisuse})=>`.event-index${omitMisuse?omit:':not('+omit+')'}${active('severity',level)}${active('hosting',mode)} [data-match]:not([data-match~="${key}"])`)
  ]
  return `@media screen{@supports selector(:has(:checked)){\n${rules.join(',\n')}{display:none}\n}}`
}
