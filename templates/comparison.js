// The server renders all evidence. Only public vendor and case IDs enter a shared link.
{
  const root = document.querySelector('#review')
  const get = selector => root.querySelector(selector)
  const controls = get('.compare-controls')
  const [left,right] = root.querySelectorAll('.pair-picker select')
  const picks = [...root.querySelectorAll('[data-pick]')]
  const ids = picks.map(el=>el.dataset.pick)
  const rows = [...root.querySelectorAll('.response-matrix tr'),get('.review-prompts')]
  const narrow = matchMedia('(max-width: 900px)')
  const initial = new URLSearchParams(location.search)
  let focus = ids.find(id=>id===initial.get('focus'))
  let pair = ids.includes(initial.get('left')) && ids.includes(initial.get('right')) &&
    initial.get('left')!==initial.get('right')
  function order() {
    return focus ? [focus,...ids.filter(id=>id!==focus)] : ids
  }
  left.value = pair ? initial.get('left') : order()[0]
  right.value = pair ? initial.get('right') : order()[1]
  for (const el of picks) {
    const id = initial.get(el.dataset.pick)
    if ([...el.options].some(o=>o.value===id)) el.value=id
    el.addEventListener('change',()=>{showCase(el); updateLink()})
  }
  function showCase(el) {
    const id = el.dataset.pick
    for (const part of root.querySelectorAll('[data-column="'+id+'"] [data-case]')) {
      part.hidden = part.dataset.case!==el.value
    }
  }
  function updateLink() {
    const query = new URLSearchParams()
    if (pair || narrow.matches) {
      query.set('left',left.value)
      query.set('right',right.value)
    } else if (focus) query.set('focus',focus)
    for (const el of picks) if (el.selectedIndex>0) query.set(el.dataset.pick,el.value)
    const url = location.pathname+(query.size?'?'+query:'')+location.hash
    if (url!==location.pathname+location.search+location.hash) history.replaceState(null,'',url)
    get('#share-review').textContent='Copy link'
    get('#review-status').textContent=''
  }
  function render() {
    const two = pair || narrow.matches
    const shown = two ? [left.value,right.value] : order()
    for (const [el,other] of [[left,right],[right,left]]) {
      for (const opt of el.options) opt.disabled=opt.value===other.value
    }
    get('.pair-picker').hidden = !two
    get('.mode-switch').hidden = narrow.matches || ids.length===2
    get('#show-all').setAttribute('aria-pressed',String(!two))
    get('#show-pair').setAttribute('aria-pressed',String(two))
    for (const row of rows) {
      const items = [...row.children].filter(c=>c.dataset.column || c.dataset.prompt)
      const cells = new Map(items.map(el=>[el.dataset.column || el.dataset.prompt,el]))
      for (const [id,cell] of cells) cell.hidden=!shown.includes(id)
      for (const id of shown) row.append(cells.get(id))
    }
    root.style.setProperty('--columns',String(shown.length))
    for (const el of picks) showCase(el)
    updateLink()
  }
  for (const el of [left,right]) el.addEventListener('change',()=>{pair=true; render()})
  get('#show-pair').addEventListener('click',()=>{pair=true; render()})
  get('#show-all').addEventListener('click',()=>{pair=false; render()})
  get('#reset-review').addEventListener('click',()=>{
    focus=null
    pair=false
    left.value=ids[0]
    right.value=ids[1]
    for (const el of picks) el.selectedIndex=0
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
