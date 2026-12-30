// Search only the visible labels and decisions. The query stays on the page.
;(()=>{
  const field=document.getElementById('source-search')
  field.closest('.source-tools').hidden=false
  const alerts=document.getElementById('alert-decisions')
  const total=document.getElementById('source-total')
  const rows=[...document.querySelectorAll('.evidence-rows li')]
  const labels=rows.map(row=>row.textContent.toLowerCase())
  const initial=total.textContent
  let opened=alerts.open
  field.addEventListener('input',()=>{
    const term=field.value.trim().toLowerCase()
    let shown=0
    rows.forEach((row,i)=>{
      row.hidden=term!==''&&!labels[i].includes(term)
      if(!row.hidden)shown++
    })
    if(term)alerts.open=true
    else alerts.open=opened
    total.textContent=term ? shown+' of '+rows.length+' sources match' : initial
  })
  alerts.addEventListener('toggle',()=>{if(!field.value.trim())opened=alerts.open})
})()
