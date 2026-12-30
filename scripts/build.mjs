import { existsSync, lstatSync, mkdirSync, realpathSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { root, read, readDirectory, assemble, yaml, assert } from './catalogue.mjs'
import { agentIndex, csv, incidentCsv, vendorMarkdown } from './exports.mjs'
import { comparison, reviewMarkdown } from './comparison.mjs'
import { comparisonPage, introduction } from '../templates/comparison.mjs'
import { sourceReview } from './coverage.mjs'
import { coveragePage, researchPage } from '../templates/research.mjs'
import { filterStyles } from '../templates/filters.mjs'
import { checkForSecrets } from './public-content.mjs'
import { date, header, eventIndex, methodContent, methodPage, offlineGuide, ranking, reach, vendorPage } from '../templates/pages.mjs'

const source=readDirectory()
if (process.argv.includes('--rank')) {
  console.table(source.rankings.map((v,i)=>({
    rank:i+1,vendor:v.vendor_id,measure:v.reach.unit,value:reach(v.reach),checked:v.reach.checked,
    selected:i<source.config.profile_limit,profile:existsSync(join(root,'content','vendors',v.vendor_id,'profile.md'))
  })))
  process.exit(0)
}

const model=assemble(source)
const {directory,events,profiles,schema,config}=model
const report=comparison(model)
const coverage=sourceReview(events)
const research=read('content/research.md')
const researchPrompt=read('content/research-prompt.md').trim()
const reviewed=new Map(report.vendors.map(v=>[v.vendor_id,v]))
const {vendors}=directory
const names=new Map(vendors.filter(v=>v.profile||v.incident_stub).map(v=>[v.vendor_id,v.vendor]))
const openapi=yaml('contracts/openapi.yaml')
openapi.servers=[{url:config.origin||'/'}]
openapi.info.version=config.version
// Keep all accepted impact and evidence filters aligned with the authoring contract.
for(const param of openapi.paths['/api/v1/incidents'].get.parameters){
  if(param.name==='hosting') param.schema.enum=schema.$defs.hosting.enum
  if(['severity','status'].includes(param.name)) param.schema.enum=schema.$defs.incident.properties[param.name].enum
}
const css=[read('templates/directory.css'),read('templates/charts.css'),filterStyles(),read('templates/comparison.css'),read('templates/research.css')].join('\n')
const prompt=read('content/monitoring-prompt.md').trim()
  .replace('{{directory}}',config.origin?config.origin+'/llms.txt':'the supplied vendors.json file or the /llms.txt guide on the directory site')
const methodology=methodContent(model,read('content/methodology.md'))
const guide=agentIndex(model)
const all=vendors.map(v=>vendorMarkdown(v,config.origin,reviewed.get(v.vendor_id)))
const ready=vendors.filter(v=>v.channels.length).length
const routes=vendors.reduce((n,v)=>n+v.channels.length,0)
const inline=value=>JSON.stringify(value).replaceAll('<','\\u003c').replaceAll('>','\\u003e').replaceAll('&','\\u0026')
const stubs=vendors.filter(v=>v.incident_stub).length
const values={
  header, introduction:introduction(report), ranking:ranking(model), date:date(config.review_date), total:vendors.length, ready, routes,
  openResearch:stubs?`<a href="/incidents/#incident-stubs">${stubs} ${stubs===1?'vendor needs':'vendors need'} a full review.</a>`:'',
  pending:vendors.length-ready, prompt:inline(prompt),
  data:inline(vendors.map(({reach,profile,incident_stub,...v})=>({...v,detailed:!!profile,stub:!!incident_stub,records:(profile??incident_stub)?.incidents.length??0})))
}
const home=read('templates/directory.html').replace(/\{\{(\w+)\}\}/g,(_,key)=>{
  assert(Object.hasOwn(values,key),'Unexpected template field '+key)
  return values[key]
})
const meta={version:config.version,review_date:config.review_date,updated:directory.updated,coverage:config.coverage}
const files={
  '/index.html':home, '/directory.css':css,
  '/coverage/':coveragePage(model,coverage,read('templates/coverage.js')), '/coverage.json':JSON.stringify(coverage),
  '/research/':researchPage(model,research,researchPrompt,read('templates/research.js')),
  '/research/llm.txt':research, '/research/llms.txt':research,
  '/compare/':comparisonPage(report,read('templates/comparison.js')),
  '/compare.json':JSON.stringify(report), '/compare.md':reviewMarkdown(report),
  '/review-questions.md':reviewMarkdown(report,true),
  '/vendors.json':JSON.stringify(directory), '/schema.json':JSON.stringify(schema),
  '/openapi.json':JSON.stringify(openapi),
  '/profiles.json':JSON.stringify({...meta,vendors:profiles}),
  '/incidents.csv':incidentCsv(events),
  '/incidents.json':JSON.stringify({...meta,incidents:events}),
  '/vendors.csv':csv(vendors), '/discovery-sources.json':JSON.stringify(directory.discovery_sources),
  '/llms.txt':guide,'/llm.txt':research,'/llms-full.txt':guide+'\n'+all.join('\n---\n\n'),
  '/agent-guide.md':read('content/agent-guide.md'),'/monitoring-prompt.txt':prompt+'\n',
  '/index.md':guide+'\n## All vendors\n\n'+vendors.map(v=>'- ['+v.vendor.replaceAll(']','\\]')+'](/vendors/'+v.vendor_id+'.md)').join('\n')+'\n',
  '/methodology/':methodPage(methodology), '/incidents/':eventIndex(model,names)
}
for (const [i,v] of vendors.entries()) {
  files[v.page_url]=vendorPage(v,names,config,reviewed.get(v.vendor_id))
  files['/vendors/'+v.vendor_id+'.md']=all[i]
}

// Fail before writing output if a template produces a broken internal link.
for (const [path,html] of Object.entries(files)) {
  if (!path.endsWith('/') && !path.endsWith('.html')) continue
  for (const [,href] of html.matchAll(/href="(\/[^"?#]*)/g)) {
    assert(href==='/' || Object.hasOwn(files,href) || href.startsWith('/api/v1/'), 'Bad link in '+path+' to '+href)
  }
}

function emit(relative,contents) {
  const path=join(root,relative)
  const folder=dirname(path)
  let current=root
  for(const part of relative.split('/').slice(0,-1)){
    current=join(current,part)
    if(existsSync(current)) assert(realpathSync(current)===current && lstatSync(current).isDirectory(), 'Unexpected output path '+current)
    else mkdirSync(current)
  }
  assert(realpathSync(folder)===folder,'Redirected output folder')
  const t=lstatSync(path,{throwIfNoEntry:false})
  assert(!t || (t.isFile() && t.nlink===1 && realpathSync(path)===path),'Unsafe output file '+path)
  writeFileSync(path,contents,'utf8')
}
// Publish only the generated Worker. The source revision is the one public CI value we embed.
const revision=process.env.WORKERS_CI_COMMIT_SHA || ''
assert(!revision || /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(revision),'Unexpected Worker source revision')
const worker='// Generated by npm run build. Edit content, templates and worker/routes.mjs.\n'+
  'const sourceRevision = '+JSON.stringify(revision)+';\nconst assets = '+JSON.stringify(files)+';\n'+read('worker/routes.mjs')
checkForSecrets(worker,'generated Worker')
const portable=offlineGuide(model,names,methodology,css,reviewed)
emit('dist/server/index.js',worker)
emit('preview/MSP-vendor-profiles.html',portable)
emit('preview/MSP-incidents.csv','\uFEFF'+files['/incidents.csv'])
console.log('Compared '+report.vendors.length+' vendors across '+report.vendors.flatMap(v=>v.cases).length+' selected cases.')
console.log(`Built ${vendors.length} vendor pages, ${profiles.length} profiles, ${events.length} distinct events and ${routes} channels.${'\n'}Worker ${Buffer.byteLength(worker).toLocaleString('en-AU')} bytes. Offline guide in preview/.`)
