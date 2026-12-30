// The server renders the research. Read only known vendor and case IDs from shared links.
{
  const root=document.querySelector('#review')
  const get=selector=>root.querySelector(selector)
  const all=selector=>[...root.querySelectorAll(selector)]
  const narrow=matchMedia('(max-width: 900px)')
  const controls=get('.compare-controls')
  const slots=all('[data-slot]')
  const modes=all('[data-count]')
  const picks=new Map(all('[data-pick]').map(el=>[el.dataset.pick,el]))
  const ids=[...picks.keys()]
  const defaults=ids.slice(0,slots.length)
  const rows=[...all('.response-matrix tr'),get('.review-prompts')].map(row=>({
    row, cells:new Map([...row.children].filter(el=>el.dataset.column||el.dataset.prompt)
      .map(el=>[el.dataset.column||el.dataset.prompt,el]))
  }))
  const initial=new URLSearchParams(location.search)
  const focus=initial.get('focus')
  const requested=slots.map(el=>initial.get(el.dataset.slot))
  while(requested.length && requested.at(-1)===null) requested.pop()
  const explicit=requested.length>=2 && new Set(requested).size===requested.length &&
    requested.every(id=>picks.has(id))
  const start=explicit?requested:picks.has(focus)?[focus]:[]
  // Keep unused choices when switching layouts and make every column distinct.
  let order=[...new Set([...start,...defaults])].slice(0,slots.length)
  let count=explicit?requested.length:null
  let offset=0
  const width=()=>count??(narrow.matches?2:slots.length)
  function showCase(el) {
    for (const {cells} of rows) {
      for (const part of cells.get(el.dataset.pick).querySelectorAll('[data-case]')) {
        part.hidden=part.dataset.case!==el.value
      }
    }
  }
  for (const [key,el] of picks) {
    const value=initial.get(key)
    if ([...el.options].some(o=>o.value===value)) el.value=value
    else el.selectedIndex=0
    showCase(el)
    el.addEventListener('change',()=>{showCase(el); updateLink()})
  }
  function updateLink() {
    const query=new URLSearchParams()
    const chosen=order.slice(0,width())
    const original=chosen.every((id,i)=>id===defaults[i])
    const changedCase=chosen.some(id=>picks.get(id).selectedIndex>0)
    if (!original || count!==null || changedCase) {
      chosen.forEach((id,i)=>query.set(slots[i].dataset.slot,id))
      for (const id of chosen) {
        const el=picks.get(id)
        if (el.selectedIndex>0) query.set(id,el.value)
      }
    }
    const url=location.pathname+(query.size?'?'+query:'')+location.hash
    if (url!==location.pathname+location.search+location.hash) history.replaceState(null,'',url)
    get('#share-review').textContent='Copy link'
    get('#review-status').textContent=''
  }
  function render() {
    const size=width()
    if(!narrow.matches || size===2) offset=0
    const shown=order.slice(offset,narrow.matches?offset+2:size)
    get('.mode-switch').hidden=narrow.matches || slots.length===2
    for (const el of modes) el.setAttribute('aria-pressed',String(Number(el.dataset.count)===size))
    const more=get('#switch-pair')
    more.hidden=!narrow.matches || size<=2
    more.textContent=offset?'Show first two':'Show last two'
    for(const el of slots) get('#vendor-pickers').append(el)
    for(const {row,cells} of rows) {
      for(const [id,cell] of cells) cell.hidden=!shown.includes(id)
      for(const id of shown) row.append(cells.get(id))
    }
    for(const [i,id] of shown.entries()) {
      const el=slots[offset+i]
      el.value=id
      for(const opt of el.options) opt.disabled=opt.value!==id && order.slice(0,size).includes(opt.value)
      rows[0].cells.get(id).querySelector('.vendor-picker').append(el)
    }
    updateLink()
  }
  for(const [i,el] of slots.entries()) el.addEventListener('change',()=>{
    const other=order.indexOf(el.value)
    if(other!==-1) order[other]=order[i]
    order[i]=el.value
    count=width()
    render()
    el.focus({preventScroll:true})
    get('#review-status').textContent='Now comparing '+order.slice(0,count).map(id=>picks.get(id).dataset.name).join(', ')
  })
  for(const el of modes) el.addEventListener('click',()=>{count=Number(el.dataset.count); render()})
  get('#switch-pair').addEventListener('click',()=>{offset=offset?0:width()-2; render()})
  get('#reset-review').addEventListener('click',()=>{
    order=[...defaults]
    count=null
    offset=0
    for(const el of picks.values()) { el.selectedIndex=0; showCase(el) }
    render()
    get('#review-status').textContent='Comparison reset'
  })
  get('#print-review').addEventListener('click',()=>window.print())
  get('#share-review').addEventListener('click',async e=>{
    const button=e.currentTarget
    try {
      await navigator.clipboard.writeText(location.href)
      button.textContent='Copied'
      get('#review-status').textContent='Comparison link copied'
    } catch {
      button.textContent='Use address bar'
      get('#review-status').textContent='Copy the link from your browser address bar.'
    }
  })
  narrow.addEventListener('change',render)
  render()
  controls.hidden=false
  root.classList.add('enhanced')
}
