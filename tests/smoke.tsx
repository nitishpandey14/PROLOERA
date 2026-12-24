import assert from 'node:assert/strict'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { createElement } from 'react'
import App from '../src/App'
import { SiteDataProvider } from '../src/lib/siteData'
import { publicApi } from '../src/lib/api'

const cases=[
  ['/',"Create","next.","Start where it matters to you.","Portfolio"],
  ['/services','Digital solutions. Real possibilities.','Technology Consulting'],
  ['/services/web-development','Web Development','Request a quote'],
  ['/portfolio','Focused on meaningful digital work.','Your project could be next.'],
  ['/about','A technology company with a forward mindset.','Team profiles will be added soon.'],
  ['/contact?service=web-development','Project enquiry','Submit enquiry'],
  ['/faq','Answers before you get started.','How do I start a project?'],
  ['/admin','Page not found'],
]
for(const [path,...expected] of cases){
  const html=renderToStaticMarkup(createElement(MemoryRouter,{initialEntries:[path]},createElement(SiteDataProvider,{children:createElement(App)})))
  for(const phrase of expected)assert(html.includes(phrase),path+' did not contain '+phrase)
  assert(!html.includes('Admin access')); if(path==='/') {assert(!html.includes('Technology built around you.'));assert(!html.includes('A clear path from idea to impact.'));assert(!html.includes('How do I start a project?'))}
}
const payload={name:'Test Client',email:'client@example.com',phone:'',company:'',service_slug:'web-development',budget:'',timeline:'',message:'I need a website for my company.',consent:true}
;(globalThis as any).window={setTimeout,clearTimeout}
let sent:unknown
globalThis.fetch=async (_input,init)=>{sent=JSON.parse(String(init?.body));return new Response(JSON.stringify({id:'qa-example',status:'received',message:'Received'}),{status:201,headers:{'Content-Type':'application/json'}})}
const result=await publicApi.enquiry(payload)
assert.equal(result.id,'qa-example')
assert.deepEqual(sent,payload)
globalThis.fetch=async()=>new Response(JSON.stringify({email:['Enter a valid email.']}),{status:400,headers:{'Content-Type':'application/json'}})
await assert.rejects(()=>publicApi.enquiry(payload),/Enter a valid email/)
globalThis.fetch=async()=>{throw Error('Network unavailable')}
await assert.rejects(()=>publicApi.enquiry(payload),/Could not connect/)
console.log('PASS: eight public route renders (including rejected admin route), API success, validation error and offline handling.')
