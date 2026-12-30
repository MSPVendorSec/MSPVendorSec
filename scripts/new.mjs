import {existsSync, mkdirSync, writeFileSync} from 'node:fs'
import {dirname, join, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {stringify} from 'yaml'
import {assemble, assert, date, hostingTypes, pathTo, readDirectory, root, slug} from './catalogue.mjs'

const usage = `Use one of these commands. Append --print to see a draft without saving it.
  npm run new -- incident <vendor-id[,vendor-id]> <YYYY-MM[-DD]> <short-slug>
  npm run new -- vendor <vendor-id> "<name>" <discovery-source-id>
  npm run new -- profile <vendor-id>
  npm run new -- response <vendor-id>`
const yaml = input=>stringify(input,{lineWidth:100})
const md = (front,body)=>'---\n'+yaml(front)+'---\n\n'+body+'\n'
const source = ()=>[{label:'FILL_ME',url:'FILL_ME'}]
const safe = s => s && slug.test(s) && s.length<=90 && !/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(s)

export function draft(args,{vendors,discovery,config,rankings}){
  const [task,key,field,last]=args
  const checked=new Date().toISOString().slice(0,10)
  const selected=rankings.slice(0,config.profile_limit)
  if(task==='incident'){
    assert(args.length===4 && safe(last),usage)
    assert(/^\d{4}-\d{2}(-\d{2})?$/.test(field),'Use YYYY-MM or YYYY-MM-DD')
    date(field,'incident')
    const ids=key.split(',')
    assert(new Set(ids).size===ids.length,'List each vendor once')
    for(const id of ids)assert(safe(id)&&vendors.some(v=>v.vendor_id===id),'Expected a known vendor ID. Check content/vendors for '+id)
    return {file:'content/incidents/'+field+'-'+last+'.md',content:md({
      date:field,date_basis:'FILL_ME',kind:'FILL_ME',status:'FILL_ME',
      severity:'FILL_ME',severity_reason:'FILL_ME',
      hosting:'FILL_ME',hosting_note:'FILL_ME',title:'FILL_ME',
      affects:Object.fromEntries(ids.map(id=>[id,'FILL_ME'])),checked,sources:source()
    },'FILL_ME. Summarise what happened, who was affected and what remains uncertain.')
      .replace('affects:',ids.length>1?'# Optional integration_only, misuse_only and third_party_only list IDs with those roles only.\naffects:':'affects:')
      .replace('date_basis: FILL_ME','date_basis: FILL_ME # event or notice')
      .replace('kind: FILL_ME','kind: FILL_ME # vendor, exposure, exploitation, third-party, misuse or availability')
      .replace('status: FILL_ME','status: FILL_ME # confirmed, reported or investigating')
      .replace('severity: FILL_ME','severity: FILL_ME # critical, high, medium or low. See content/methodology.md')
      .replace('hosting: FILL_ME','hosting: FILL_ME # '+hostingTypes.join(', ')+'. Use the deployment affected by this event.')
      .replace('hosting_note: FILL_ME','hosting_note: FILL_ME # Explain which environment was affected or why hosting is unclear.')
      .replace('severity_reason: FILL_ME','severity_reason: FILL_ME # Justify the impact in one sentence, including uncertainty.')}
  }
  assert(safe(key),'Expected a lowercase vendor ID.\n'+usage)
  const folder='content/vendors/'+key+'/'
  if(task==='vendor'){
    assert(args.length===4 && field.trim(),usage)
    assert(!vendors.some(v=>v.vendor_id===key),'Existing vendor '+key)
    assert(discovery.some(s=>s.source_id===last),'Unknown discovery source. Check content/discovery.yaml')
    return {file:folder+'vendor.yaml',content:yaml({
      name:field,category:'FILL_ME',provisional:true,
      discovery:[{source_id:last,listed_name:field,discovered_on:checked}]
    })}
  }
  if(task==='response'){
    assert(args.length===2,usage)
    const v=vendors.find(v=>v.vendor_id===key)
    assert(v,'Expected a known vendor ID. Check content/vendors for '+key)
    // Callers can supply the assembled model or the read-only source directory.
    const profile=v.profile??assemble(structuredClone({vendors,discovery,config,rankings})).profiles.find(item=>item.vendor_id===key)?.profile
    assert(profile?.incidents.length,'Complete the profile and link a published incident before drafting a response.')
    return {file:folder+'response.md',content:md({
      checked,question:'FILL_ME',request:'FILL_ME',
      cases:profile.incidents.map(e=>({event:e.id,title:e.title,scope:'FILL_ME',disclosure:'FILL_ME',
        containment:'FILL_ME',recovery:'FILL_ME',follow_up:'FILL_ME',gap:'FILL_ME',sources:e.sources}))
    },'FILL_ME. Summarise the response across the selected cases and state the limits of the evidence.'),
    hint:'Verify each case and its dates. Add '+key+' once to content/comparisons/rmm.yaml.'}
  }
  if(task==='profile'){
    assert(args.length===2,usage)
    const v=vendors.find(v=>v.vendor_id===key)
    assert(v,'Expected a known vendor ID. Check content/vendors for '+key)
    return {file:folder+'profile.md',content:md({
      ...(selected.includes(v)?{}:{selection:'incident'}),
      entity:v.vendor,primary_use:'FILL_ME',base:'FILL_ME',since:null,age_basis:'FILL_ME',
      staff:{size:'FILL_ME',basis:'FILL_ME',source:'FILL_ME'},checked,company_sources:source(),
      hosting_note:'FILL_ME',hosting_sources:source(),
      products:[{area:'FILL_ME',hosting:'FILL_ME',names:['FILL_ME'],source:'FILL_ME'}],
      incident_review:{checked,note:'FILL_ME',sources:source()}
    },'FILL_ME. Describe how an MSP uses this vendor and what affects the scope of a notice.').replace('hosting: FILL_ME','hosting: FILL_ME # '+hostingTypes.join(', ')),
    hint:v.products?'Verify these hints, then remove product_hint from vendor.yaml. '+v.products:undefined}
  }
  throw new Error(usage)
}

if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const args=process.argv.slice(2)
    if(!args.length||args.includes('--help'))console.log(usage)
    else{
      const item=draft(args.filter(x=>x!=='--print'),readDirectory())
      if(args.includes('--print'))process.stdout.write(item.content)
      else{
        const file=join(root,item.file)
        if(args[0]==='vendor'){
          pathTo('content/vendors')
          mkdirSync(dirname(file))
        }
        pathTo(dirname(item.file))
        assert(!existsSync(file),'Already exists. Edit '+item.file)
        writeFileSync(file,item.content,{flag:'wx'})
        console.log('Created '+item.file+'. Replace every FILL_ME value and run npm run check.')
      }
      if(item.hint)console.error(item.hint)
    }
  }catch(err){console.error(err.message);process.exitCode=1}
}
