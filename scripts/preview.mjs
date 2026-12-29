import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'
import app from '../dist/server/index.js'

const server=createServer(async (incoming,outgoing)=>{
  try {
    const host='127.0.0.1:'+server.address().port
    if (!['GET','HEAD','POST'].includes(incoming.method) || incoming.headers.host!==host || !incoming.url.startsWith('/') || incoming.url.startsWith('//')) {
      outgoing.writeHead(400).end('Local preview only')
      return
    }
    if (incoming.url==='/__preview/guide') {
      const body=readFileSync(new URL('../preview/MSP-vendor-profiles.html',import.meta.url))
      outgoing.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(body)
      return
    }
    if (incoming.url==='/__preview/phone') {
      const body='<!doctype html><html lang="en"><title>Mobile preview</title><style>body{margin:0;background:#dce4df}iframe{border:0;background:white;width:390px;height:844px;max-width:100%;max-height:100vh}</style><iframe src="/" title="Mobile directory"></iframe></html>'
      outgoing.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(body)
      return
    }
    const init={method:incoming.method,headers:incoming.headers}
    if(incoming.method==='POST') Object.assign(init,{body:incoming,duplex:'half'})
    const response=await app.fetch(new Request('http://'+host+incoming.url,init))
    outgoing.writeHead(response.status,Object.fromEntries(response.headers))
    outgoing.end(Buffer.from(await response.arrayBuffer()))
  } catch(err) {
    console.error(err.message)
    outgoing.writeHead(500).end('Local preview error')
  }
})
server.listen(Number(process.env.PORT || 0),'127.0.0.1',()=>{
  console.log('Local: http://127.0.0.1:'+server.address().port+'/')
})
process.on('SIGINT',()=>server.close())
