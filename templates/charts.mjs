import { matchesIncident, filterPairs, matchKeys } from './filters.mjs'

// Reach uses a common zero baseline. Never renormalise to the largest visible vendor.
export function reachScale(limit) {
  return `<span class="reach-scale"><span>0</span><span>${limit.toLocaleString('en-AU')} MSPs</span></span>`
}

export function reachBar(value,limit) {
  const share=+(100*Math.min(value,limit)/limit).toFixed(2)
  const capped=value>limit
  const description=capped?'Above the displayed range':share+'% of the displayed range'
  return `<span class="reach-bar${capped?' at-limit':''}" role="img" aria-label="Estimated reach · ${description}, 0 to ${limit.toLocaleString('en-AU')} MSPs"><span style="width:${share}%"></span></span>`
}

// The loader guarantees one record per event ID, even when several vendors are linked.
// Hold both axes constant across filter selections. Include the intervening quiet years.
export function annualSeries(events,filtered=true,throughYear=0) {
  if(!events.length)return null
  const yearsSeen=events.map(e=>Number(e.date.slice(0,4)))
  const first=Math.min(...yearsSeen)
  const last=Math.max(throughYear,...yearsSeen)
  const years=Array.from({length:last-first+1},(_,i)=>first+i)
  const columns=years.map(()=>[])
  events.forEach((e,i)=>columns[yearsSeen[i]-first].push(e))
  const peak=Math.max(...columns.map(group=>group.length))
  const step=[1,2,5,10,20,50,100,200,500].find(n=>n*4>=peak) || Math.ceil(peak/4)
  const ceiling=Math.max(step*2,Math.ceil(peak/step)*step)
  // Equivalent series can share one drawing and the same set of year links.
  const groups=new Map()
  for(const {level,mode,key,omitMisuse} of filtered?filterPairs:[{level:'all',mode:'all',key:'all_all'}]) {
    const counts=columns.map(rows=>rows.filter(e=>matchesIncident(e,level,mode,omitMisuse)).length)
    const signature=counts.join(',')
    if(!groups.has(signature))groups.set(signature,{keys:[],counts,total:counts.reduce((sum,n)=>sum+n,0)})
    groups.get(signature).keys.push(key)
  }
  return {years,columns,step,ceiling,series:[...groups.values()]}
}

const round=n=>+n.toFixed(3)
const noun=n=>n===1?'incident':'incidents'

function line(chart,group,anchor) {
  const {years,columns,ceiling}=chart
  const {keys,counts,total}=group
  const coords=counts.map((n,i)=>[round(100*(i+.5)/years.length),round(100*n/ceiling)])
  const points=coords.map(([x,rise])=>x+','+round(100-rise)).join(' ')
  const path=years.length===1?'':`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <polygon points="${coords[0][0]},100 ${points} ${coords.at(-1)[0]},100"/>
      <polyline vector-effect="non-scaling-stroke" points="${points}"/>
    </svg>`
  const attr=anchor?'':` data-match="${keys.join(' ')}"`
  return `<div class="trend-series${keys.includes('all_all')?' is-default':''}"${attr} role="group" aria-label="${total} ${noun(total)} by year">
    ${path}
    ${years.map((year,i)=>{
      const n=counts[i]
      const href=n?(anchor?anchor(columns[i][0].id):'#year-'+year):''
      const tag=href?'a':'span'
      const label=year+', '+n+' '+noun(n)
      return `<${tag} class="trend-point"${href?` href="${href}"`:' role="img"'} aria-label="${label}" style="--rise:${coords[i][1]}%">
        <span class="trend-dot"><b>${n}</b></span><span class="trend-year">${year}</span>${years.length>8?`<span class="trend-short" aria-hidden="true">’${String(year).slice(-2)}</span>`:''}
      </${tag}>`
    }).join('')}
  </div>`
}

// An optional anchor links a vendor chart directly to that year's most recent record.
export function incidentChart(events,anchor=null,throughYear=0) {
  const chart=annualSeries(events,!anchor,throughYear)
  if(!chart || (anchor && chart.columns.filter(c=>c.length).length<2))return ''
  const {years,ceiling,step,series}=chart
  const grid=[]
  for(let n=0;n<=ceiling;n+=step){
    grid.push(`<span class="trend-rule" style="bottom:${round(100*n/ceiling)}%"><span>${n}</span></span>`)
  }
  const range=years.length===1?years[0]:years[0]+'–'+years.at(-1)
  const summary=anchor?'':series.map(({keys,total})=>
    `<span class="trend-summary${keys.includes('all_all')?' is-default':''}" data-match="${keys.join(' ')}">${total} ${noun(total)} · </span>`
  ).join('')
  const action=anchor?'Select a year to read its records.':
    `<span data-match="${matchKeys(events)}">Select a year to see its incidents.</span>`
  return `<figure class="trend${anchor?' trend-compact':''}">
    <figcaption><strong>Incidents by year</strong><span aria-live="polite">${summary}${range}</span></figcaption>
    <div class="trend-scroll" style="--axis-room:calc(${String(ceiling).length}ch + .7rem)">
      <div class="trend-plot" style="--years:${years.length}">
        <div aria-hidden="true">${grid.join('')}</div>
        ${series.map(s=>line(chart,s,anchor)).join('\n')}
      </div>
    </div>
    <p class="trend-note">Each incident counts once, by event date or public notice date. ${action}</p>
  </figure>`
}
