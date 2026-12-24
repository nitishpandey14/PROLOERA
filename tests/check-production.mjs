import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {gzipSync} from 'node:zlib'
const dir='dist', sitemap=fs.readFileSync(path.join(dir,'sitemap.xml'),'utf8')
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]))
const routes=new Set(urls.map(u=>u.pathname))
const allLinks=new Set()
for(const u of urls){
  const html=fs.readFileSync(path.join(dir,u.pathname,'index.html'),'utf8')
  assert(html.includes('rel="canonical" href="'+u.href+'"'), 'Missing canonical: '+u)
  assert(html.includes('property="og:image" content="'+u.origin+'/assets/share-preview.jpg"'), 'Missing share preview: '+u)
  assert(html.includes('name="robots" content="index, follow"'))
  assert(html.includes('<h1'), 'Missing prerendered main heading: '+u)
  for(const m of html.matchAll(/<a[^>]+href="([^"]+)"/g)){const href=m[1];allLinks.add(href);if(href.startsWith('/')&&!href.startsWith('//'))assert(routes.has(new URL(href,u.origin).pathname), 'Broken internal link: '+href)}
}
const h=JSON.parse(fs.readFileSync('dist/security-headers.json','utf8'))
for(const k of ['Content-Security-Policy','Strict-Transport-Security','X-Content-Type-Options','Referrer-Policy','Permissions-Policy'])assert(h[k], 'Missing '+k)
assert(fs.readFileSync('dist/robots.txt','utf8').includes('Sitemap: '+urls[0].origin+'/sitemap.xml'))
const js=fs.readdirSync('dist/assets').filter(x=>x.endsWith('.js')),css=fs.readdirSync('dist/assets').filter(x=>x.endsWith('.css'))
const gz=(files)=>files.reduce((n,f)=>n+gzipSync(fs.readFileSync(path.join('dist/assets',f))).length,0)
const initial=gz(js)+gz(css)+gzipSync(fs.readFileSync('dist/index.html')).length+fs.statSync('dist/assets/proloera-hero.webp').size+fs.statSync('dist/assets/proloera-logo.webp').size
assert(initial<200*1024,'Initial asset budget over 200 KiB')
console.log('PASS: '+routes.size+' routes with prerendered HTML, canonical tags, link previews; '+allLinks.size+' unique hrefs checked; sitemap, robots and header configuration. Estimated initial compressed asset budget '+(initial/1024).toFixed(1)+' KiB.')
