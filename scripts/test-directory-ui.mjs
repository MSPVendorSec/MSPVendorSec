import assert from 'node:assert/strict';
import vm from 'node:vm';
import app from '../dist/server/index.js';
// Exercise the client rendering logic in a minimal DOM double. Not a visual/browser QA substitute.
const html=await (await app.fetch(new Request('https://example.test/'))).text();
const embedded=html.match(/<script id="data" type="application\/json">(.*?)<\/script>/s)[1];
const client=html.match(/<script>\n(.*?)<\/script>/s)[1];
const records=JSON.parse(embedded);
const all=records.length;
const ready=records.filter(v=>v.channels.length>0).length;
class Node {
 constructor(tag='div'){this.tag=tag;this.children=[];this.listeners={};this.attributes={};this.className='';this.value='';this.disabled=false;this._text='';this.dataset={}}
 set textContent(v){this._text=String(v);this.children=[]}
 get textContent(){return this._text+this.children.map(c=>c.textContent??c).join('')}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=[...nodes];this._text=''}
 addEventListener(type,handler){this.listeners[type]=handler}
 setAttribute(key,v){this.attributes[key]=v}
 select(){} remove(){} scrollIntoView(){}
 fire(type){return this.listeners[type]?.({target:this})}
}
const elements={};for(const m of html.matchAll(/id="([^"]+)"/g))elements['#'+m[1]]=new Node();
elements['#data'].textContent=embedded;
const tabs=['','routes_catalogued','needs_review'].map(v=>{const e=new Node('button');e.dataset.verification=v;return e});
const clipboard={text:'',writeText:async value=>{clipboard.text=value}};
const document={querySelector:s=>elements[s],querySelectorAll:s=>s==='.tab'?tabs:[],createElement:t=>new Node(t),createTextNode:t=>({textContent:t}),body:new Node('body'),execCommand:()=>true};
vm.runInNewContext(client,{document,navigator:{clipboard},console,URL,Map,Set});
const e=id=>elements['#'+id];const click=id=>e(id).fire('click');
assert.equal(e('resultCount').textContent,all+' vendors found');
assert.equal(e('list').children.length,25);
assert.match(e('list').children[0].children[0].children[0].children[0].href,/^\/vendors\/[a-z0-9-]+\/$/);
assert.equal(e('pageInfo').textContent,'Showing 1–25 of '+all);
click('next');assert.equal(e('pageInfo').textContent,'Showing 26–50 of '+all);
const pending=records.find(v=>!v.channels.length&&records.filter(x=>JSON.stringify(x).toLowerCase().includes(v.vendor_id)).length===1)
if(pending){
  e('q').value=pending.vendor_id;e('q').fire('input')
  assert(e('list').textContent.includes(pending.vendor))
  assert.match(e('list').textContent,/No reviewed notification route yet/)
  assert.equal(e('copy').disabled,true)
  assert.equal(e('pageInfo').textContent,'Showing 1–1 of 1')
  assert.equal(e('resultCount').textContent,'1 vendor found')
}
click('clear');tabs[1].fire('click');assert.equal(e('resultCount').textContent,ready+' vendors found');assert.equal(e('copy').disabled,false);assert.equal(tabs[1].attributes['aria-pressed'],'true');
tabs[2].fire('click');assert.equal(e('resultCount').textContent,(all-ready)+' vendors found');assert.equal(e('copy').disabled,true);
e('scope').value='Service status';e('scope').fire('change');assert.equal(e('resultCount').textContent,'0 vendors found');
click('clear');e('q').value='ConnectWise';e('q').fire('input');assert.match(e('list').textContent,/ConnectWise/);assert.match(e('list').textContent,/Security advisories/);await click('copy');assert.match(clipboard.text,/https:\/\/www.connectwise.com\/company\/trust\/advisories/);
e('stackInput').value='Keeper, AvePoint';e('stackInput').fire('input');await click('copyPrompt');assert.match(clipboard.text,/My vendor stack: Keeper, AvePoint$/);
click('clear');assert.equal(e('resultCount').textContent,all+' vendors found');assert.equal(tabs[0].attributes['aria-pressed'],'true');
console.log('Verified directory client logic, page links, filtering, copy and prompt customisation.');
