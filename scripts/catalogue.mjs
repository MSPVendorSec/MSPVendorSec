import { existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { parseDocument } from 'yaml'
import Ajv from 'ajv/dist/2020.js'
import formats from 'ajv-formats'
import {publicLink, publicText} from './public-content.mjs'

export const root = realpathSync(fileURLToPath(new URL('..', import.meta.url)))
export const assert = (ok, message) => { if (!ok) throw new Error(message) }
export function pathTo(name) {
  const path = resolve(root, name)
  assert(realpathSync(path) === path && !name.includes('..'), 'Unexpected path or redirect at ' + name)
  return path
}
export function read(name) {
  const text=readFileSync(pathTo(name),'utf8').replace(/\r\n/g,'\n')
  if (name.startsWith('content/')) publicText(text,name)
  return text
}
const list = name => readdirSync(pathTo(name)).sort()
export const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/
const today = new Date().toISOString().slice(0, 10)

export function parseYaml(raw, file) {
  const doc = parseDocument(raw, { schema: 'core', uniqueKeys: true })
  for (const err of [...doc.errors, ...doc.warnings]) throw new Error(file + ': ' + err.message)
  try { return doc.toJS({ maxAliasCount: 0 }) }
  catch (err) { throw new Error(file + ': ' + err.message) }
}
export const yaml = file => parseYaml(read(file), file)

export function splitMarkdown(text, file) {
  const m = text.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)$/)
  assert(m, file + ' needs YAML front matter and Markdown below it')
  const front = parseYaml(m[1], file)
  assert(front && typeof front === 'object' && !Array.isArray(front), file + ' needs a mapping')
  assert(!('id' in front) && !('summary' in front), file + ' uses reserved id or summary')
  return {...front, summary: m[2].trim()}
}

function unique(values, where) {
  const seen = new Set()
  for (const value of values) {
    assert(value && !seen.has(value), where + ' duplicate or missing key ' + value)
    seen.add(value)
  }
}
function keys(obj, allowed, file) {
  for (const key of Object.keys(obj)) assert(allowed.includes(key), file + ' unknown field ' + key)
}
export function date(value, where) {
  const full = value?.length === 7 ? value + '-01' : value
  const instant = Date.parse(full + 'T00:00:00Z')
  assert(Number.isFinite(instant) && new Date(instant).toISOString().slice(0,10) === full && full <= today, where + ' invalid or future date ' + value)
}
function checkValues(value, file) {
  if (!value || typeof value !== 'object') return
  for (const [key, x] of Object.entries(value)) {
    assert(!['__proto__','constructor','prototype'].includes(key), file + ' unsafe key ' + key)
    if (x != null && ['url','profile_url','machine_feed_url','identity_reference','logo_file','listed_website','source','origin'].includes(key)) {
      publicLink(x,file)
    }
    // Also check decoded values such as quoted YAML strings.
    if (typeof x === 'string') publicText(x,file)
    if (x != null && ['checked','review_date','discovered_on','retrieved','date'].includes(key)) date(x,file)
    checkValues(x,file)
  }
}

const defs = yaml('contracts/records.yaml')
export const severities = Object.freeze([...defs.incident.properties.severity.enum])
export const hostingTypes = Object.freeze([...defs.hosting.enum])
export function hostingOptions(products) {
  return ['cloud','self-hosted'].filter(mode=>products.some(g=>g.hosting===mode || g.hosting==='both'))
}
const ajv = new Ajv({ allErrors: true, strict: false })
formats(ajv)
const validators = Object.fromEntries(['reach','profile','incident','comparison','responseReview'].map(name =>
  [name, ajv.compile({$defs: defs, $ref: '#/$defs/'+name})]))
export function valid(name, value, file) {
  assert(!JSON.stringify(value).includes('FILL_ME'), file+' contains an unfinished placeholder')
  const check = validators[name]
  assert(check(value), file + ' ' + ajv.errorsText(check.errors))
  checkValues(value,file)
  if (name === 'profile') {
    assert(value.since <= +value.checked.slice(0,4), file + ' starts after review')
    unique(value.hosting_sources.map(s=>s.url),file)
    unique(value.products.flatMap(group => group.names.map(x=>x.toLowerCase())), file)
  }
  if (name === 'incident') {
    assert(value.checked >= value.date, file + ' review predates event')
    unique(value.sources.map(s=>s.url),file)
    const indirect = [...(value.integration_only ?? []), ...(value.misuse_only ?? []), ...(value.third_party_only ?? [])]
    if (indirect.length) {
      unique(indirect, file+' indirect roles')
      assert(indirect.every(id=>Object.hasOwn(value.affects,id)) &&
        indirect.length < Object.keys(value.affects).length,
        file+' indirect roles together must name a proper subset of affects')
      assert(!value.third_party_only || value.kind!=='third-party', file+' third_party_only requires a different primary kind')
      assert(!value.misuse_only || value.kind!=='misuse', file+' misuse_only requires a different primary kind')
    }
  }
}

// The index counts the primary event once. Only the linked vendor's role can change.
export function vendorRole(event,id) {
  if (event.integration_only?.includes(id)) return 'integration'
  if (event.misuse_only?.includes(id)) return 'misuse'
  if (event.third_party_only?.includes(id)) return 'third-party'
  return event.kind
}

// The MSP specialist flag requires a researched fit. Do not treat a parent company's
// totals or a group of distributors as MSPs. Compare sizes only inside each unit.
export const priorityUnits = Object.freeze(['msps', 'partners', 'customers', 'employees'])
export function prioritise(vendors) {
  const eligible = ({reach}) => reach && (
    (reach.unit === 'msps' && ['marketplace','platform'].includes(reach.focus)) ||
    (reach.focus === 'msp-service' && priorityUnits.includes(reach.unit))
  )
  return vendors.filter(eligible).sort((a,b) =>
    priorityUnits.indexOf(a.reach.unit) - priorityUnits.indexOf(b.reach.unit) ||
    b.reach.value - a.reach.value || a.vendor_id.localeCompare(b.vendor_id,'en'))
}

export function readDirectory() {
  const config = yaml('content/directory.yaml')
  keys(config,['version','origin','review_date','profile_limit','reach_scale_max','coverage'],'directory.yaml')
  checkValues(config,'directory.yaml')
  // A clean checkout uses same-site links. A deployment may supply an HTTPS origin.
  if (config.origin==null) config.origin=''
  else assert(new URL(config.origin).origin===config.origin,'Use an HTTPS origin without a path or trailing slash')
  assert(Number.isInteger(config.profile_limit) && config.profile_limit > 0, 'Check profile_limit')
  assert(Number.isSafeInteger(config.reach_scale_max) && config.reach_scale_max > 0, 'Check reach_scale_max')
  const discovery = yaml('content/discovery.yaml')
  for (const row of discovery) keys(row, ['source_id','event','url','retrieved','note','listed_rows','included_vendor_count','omitted_non_target_count','source_kind'], 'discovery.yaml')
  checkValues(discovery,'discovery.yaml')
  unique(discovery.map(s=>s.source_id),'discovery.yaml')
  const sources = new Map(discovery.map(s=>[s.source_id,s]))
  const vendors = list('content/vendors').map(id => {
    assert(slug.test(id), 'Invalid vendor folder ' + id)
    const folder = 'content/vendors/'+id
    for (const file of list(folder)) assert(['vendor.yaml','profile.md','response.md'].includes(file), folder+' unexpected file '+file)
    const file = folder+'/vendor.yaml'
    const v = yaml(file)
    assert(!JSON.stringify(v).includes('FILL_ME'),file+' contains an unfinished placeholder')
    keys(v,['name','category','aliases','provisional','product_hint','reach','channels','discovery','csp_provider','password_manager'],file)
    assert(v.name?.trim() && v.category?.trim(), file + ' needs a name and category')
    checkValues(v,file)
    if (v.reach) valid('reach',v.reach,file)
    if (v.csp_provider) {
      const csp=v.csp_provider
      keys(csp,['status','regions','source','checked','note'],file)
      assert(['documented','historical_unverified'].includes(csp.status),file+' invalid CSP evidence status')
      assert([csp.regions,csp.source,csp.checked,csp.note].every(x=>typeof x==='string'&&x.trim()),file+' incomplete CSP evidence')
      assert(csp.source.startsWith('https://'),file+' incomplete CSP source')
    }
    if (v.password_manager) {
      const pw=v.password_manager
      keys(pw,['kind','status','products','source','checked','note'],file)
      assert(['password_manager','msp_vault','pam','secrets_manager','browser_os','stateless'].includes(pw.kind),file+' invalid password manager kind')
      assert(['documented','historical','lifecycle_unverified'].includes(pw.status),file+' invalid password manager status')
      assert([pw.products,pw.source,pw.checked,pw.note].every(x=>typeof x==='string'&&x.trim()),file+' incomplete password manager evidence')
      assert(pw.source.startsWith('https://'),file+' missing official evidence')
    }
    const channels=v.channels ?? []
    for (const c of channels) {
      keys(c,['channel_id','label','url','scope','method','note','recipient','machine_feed_url','review_date','notification_delivery_tested','evidence_type','method_verification'],file)
      assert(c.channel_id?.startsWith(id+'-') && slug.test(c.channel_id), file+' invalid channel_id '+c.channel_id)
    }
    const listings=(v.discovery ?? []).map(item=>{
      keys(item,['source_id','listed_name','discovered_on','listed_website','profile_url','logo_file','identity_reference'],file)
      const s=sources.get(item.source_id)
      assert(s, file+' unknown source '+item.source_id)
      return {...item,event:s.event,url:s.url,source_kind:s.source_kind}
    })
    assert(channels.length || listings.length,file+' needs a discovery reference or a reviewed channel')
    const aliases=v.aliases ?? []
    unique(aliases.map(a=>a.trim().toLowerCase()),file)
    return {
      vendor_id:id, vendor:v.name, category:v.category, category_provisional:v.provisional ?? false,
      aliases, products:v.product_hint ?? '', channels,
      checked:channels.map(c=>c.review_date).sort().at(-1) ?? null,
      route_status:channels.length?'routes_catalogued':'needs_review', discovery_sources:listings,
      page_url:'/vendors/'+id+'/', ...(v.reach && {reach:v.reach}), ...(v.csp_provider && {csp_provider:v.csp_provider}), ...(v.password_manager && {password_manager:v.password_manager})
    }
  })
  unique(vendors.map(v=>v.vendor_id),'vendor IDs')
  unique(vendors.flatMap(v=>v.channels.map(c=>c.channel_id)),'channel IDs')
  vendors.sort((a,b)=>a.vendor.localeCompare(b.vendor,'en'))
  const rankings=prioritise(vendors)
  return {config, discovery, vendors, rankings}
}

export function checkLinks(events, known) {
  unique(events.map(e=>e.id),'incident IDs')
  unique(events.map(e=>e.date+':'+e.title.toLowerCase()),'incident titles')
  for (const event of events) for (const id of Object.keys(event.affects)) {
    assert(known.has(id), event.id+' targets an unknown vendor '+id)
    // A single new record does not imply a fresh review of every linked history.
  }
}

// If the top cohort changes, keep older source material without publishing an extra profile.
export function selectEvents(records, known, active) {
  checkLinks(records, known)
  return records.filter(e=>Object.keys(e.affects).some(id=>active.has(id)))
}

export function assemble({config,discovery,vendors,rankings}) {
  const top = rankings.slice(0,config.profile_limit)
  assert(top.length===config.profile_limit,'Too few eligible vendors. Check reach or profile_limit')
  const additional = []
  const researched = new Set()
  const year=+config.review_date.slice(0,4)
  for (const v of vendors) {
    const file='content/vendors/'+v.vendor_id+'/profile.md'
    const rank=top.indexOf(v)+1
    if (!existsSync(resolve(root,file))) {
      assert(!rank,'Missing '+file+' for rank '+rank+'. Run npm run new -- profile '+v.vendor_id)
      continue
    }
    assert(!v.products,file+' already supplies the product list. Remove product_hint from vendor.yaml after transferring any missing names.')
    const p=splitMarkdown(read(file),file)
    valid('profile',p,file)
    researched.add(v.vendor_id)
    // Incident reviews can earn a full page without a reach estimate or a place in the ranked cohort.
    if (!rank && p.selection!=='incident') continue
    if (!rank) additional.push(v)
    assert(p.since<=year,file+' company starts after directory date')
    v.profile={...p,hosting:hostingOptions(p.products),rank:rank||null,age_years:year-p.since,age_as_of_year:year,incidents:[]}
    v.products=p.products.flatMap(g=>g.names).join(', ')
  }
  const profiles = [...top,...additional.sort((a,b)=>a.vendor.localeCompare(b.vendor,'en',{sensitivity:'base'}))]
  // Keep each brand's notice channels intact. Only an unambiguous profile
  // alias can point a second directory listing to a shared history.
  const normalise=s=>s.trim().toLowerCase()
  for (const v of vendors) {
    if (v.profile) continue
    const keys=[normalise(v.vendor),normalise(v.vendor_id)]
    const related=profiles.filter(p=>p.aliases.some(a=>keys.includes(normalise(a))))
    if (related.length===1) v.related_profile_id=related[0].vendor_id
  }
  const records=list('content/incidents').map(name=>{
    const file='content/incidents/'+name
    const id=name.slice(0,-3)
    assert(name.endsWith('.md') && slug.test(id), 'Use a dated Markdown filename for '+file)
    const e={id,...splitMarkdown(read(file),file)}
    valid('incident',e,file)
    assert(id.startsWith(e.date+'-'),file+' must begin with the cited date')
    return e
  }).sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id))
  // A first incident needs only a public vendor identity. Preserve the
  // existing retention rule for profiles that have fallen out of the cohort.
  const known=new Map(vendors.map(v=>[v.vendor_id,v]))
  const inactive=[...researched].filter(id=>!known.get(id).profile)
  const active=new Set([...known.keys()].filter(id=>!inactive.includes(id)))
  const events=selectEvents(records,known,active)
  if(inactive.length)console.warn('Outside this build: '+inactive.join(', ')+'. Retained '+(records.length-events.length)+' other events in source.')
  for (const event of events) for (const id of Object.keys(event.affects)) {
    const v=known.get(id)
    if (v.profile) v.profile.incidents.push(event)
    else if (active.has(id)) (v.incident_stub ??= {incidents:[]}).incidents.push(event)
  }
  for (const v of profiles) if(v.profile.selection==='incident') {
    assert(v.profile.incidents.length, v.vendor_id+' needs a published incident for its incident profile')
  }
  const updated = [config.review_date,...events.map(e=>e.checked),...vendors.flatMap(v=>[v.checked,v.reach?.checked,v.profile?.checked,v.profile?.incident_review.checked])].filter(Boolean).sort().at(-1)
  const directory = {
    version:config.version, review_date:config.review_date, updated, coverage:config.coverage,
    vendors, schema_url:'/schema.json', discovery_sources:discovery,
    profile_count:profiles.length, incident_count:events.length
  }
  const schema=yaml('contracts/schema.yaml')
  schema.$defs=structuredClone(defs)
  const def=schema.$defs.profile
  Object.assign(def.properties, {
    hosting:{type:'array',uniqueItems:true,items:{enum:['cloud','self-hosted']}},
    rank:{type:['integer','null'],minimum:1,description:'MSP selection rank, or null for a review outside that cohort.'}, age_years:{type:'integer',minimum:0},
    age_as_of_year:{type:'integer'}, incidents:{type:'array',items:{$ref:'#/$defs/incident'}}
  })
  def.required.push('hosting','rank','age_years','age_as_of_year','incidents')
  Object.assign(schema.properties.vendors.items.properties,{
    incident_stub:{type:'object',additionalProperties:false,required:['incidents'],
      properties:{incidents:{...def.properties.incidents,minItems:1}}},
    page_url:{type:'string'},related_profile_id:{type:'string',pattern:slug.source},reach:{$ref:'#/$defs/reach'},profile:{$ref:'#/$defs/profile'}
  })
  Object.assign(schema.properties,{updated:{$ref:'#/$defs/date'},profile_count:{type:'integer'},incident_count:{type:'integer'}})
  const check=ajv.compile(schema)
  assert(check(directory),ajv.errorsText(check.errors))
  return {directory,top,profiles,rankings,events,schema,config}
}
