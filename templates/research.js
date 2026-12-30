// Use the published directory only. No fetch, ticket lookup or automatic submission.
;(()=>{
  const input=document.getElementById('research-vendor')
  const prompt=document.getElementById('research-prompt')
  const copy=document.getElementById('copy-research')
  const result=document.getElementById('copy-result')
  const context=document.getElementById('vendor-context')
  const options=[...document.getElementById('vendor-names').options]
  const requested=new URLSearchParams(location.search).get('vendor')
  const current=options.find(o=>o.dataset.id===requested)
  if(current) input.value=current.value
  const original=context.firstElementChild.cloneNode(true)
  function refresh(){
    const raw=input.value.trim().replace(/\s+/g,' ')
    const option=options.find(o=>o.value.toLowerCase()===raw.toLowerCase()||o.dataset.id===raw.toLowerCase())
    const name=option?.value||raw||'[vendor name]'
    let existing='Look up its existing directory entry.'
    if(option){
      const link=document.createElement('a')
      const base='/vendors/'+option.dataset.id
      link.href=base+'/'
      link.textContent='View '+option.value+' and its existing evidence →'
      context.replaceChildren(link)
      existing='Start with '+prompt.dataset.origin+base+'.md and check for follow-ups.'
    }else context.replaceChildren(original)
    const values={vendor:name,existing}
    prompt.value=prompt.dataset.pattern.replace(/\{\{(vendor|existing)\}\}/g,(_,key)=>values[key])
    result.textContent=''
  }
  input.addEventListener('input',refresh)
  input.addEventListener('change',refresh)
  copy.addEventListener('click',async()=>{
    const text=prompt.value
    try{
      await navigator.clipboard.writeText(text)
      if(prompt.value===text) result.textContent='Prompt copied'
    }catch{
      prompt.focus()
      prompt.select()
      result.textContent='Text selected. Use Ctrl+C or ⌘C to copy.'
    }
  })
  refresh()
})()
