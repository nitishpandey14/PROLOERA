import fs from 'node:fs'
import path from 'node:path'
import {loadEnv} from 'vite'
import {build} from 'esbuild'
import {pathToFileURL} from 'node:url'
const env={...loadEnv('production',process.cwd(),'VITE_'),...process.env}
const clean=(v='')=>v.trim().replace(/\/+$/,'')
const site=clean(env.VITE_SITE_URL)
if(!/^https:\/\/[a-z0-9.-]+(?::\d+)?$/i.test(site))throw new Error('VITE_SITE_URL must be an HTTPS origin such as https://proloera.in')
const ga=clean(env.VITE_GA_MEASUREMENT_ID)
if(ga&&!/^G-[A-Z0-9]+$/i.test(ga))throw new Error('VITE_GA_MEASUREMENT_ID must look like G-XXXXXXXXXX')
const api=clean(env.VITE_API_BASE_URL)
if(api && !(/^\/(?!\/)/.test(api)||/^https:\/\//.test(api)))throw new Error('Production API must be same-origin or HTTPS')
const page=[
  ['/','PROLOERA — Create What’s Next.','PROLOERA is an IT and technology company building websites, software and digital products for a smarter tomorrow.'],
  ['/services','Technology Services | PROLOERA','Explore web development, software solutions, UI/UX design, digital products and technology consulting.'],
  ['/services/web-development','Web Development | PROLOERA','High-performing websites and custom web applications built around your business.'],
  ['/services/software-solutions','Software Solutions | PROLOERA','Custom software designed to support business workflows.'],
  ['/services/ui-ux-design','UI/UX Design | PROLOERA','Thoughtful, intuitive digital experiences and interface design.'],
  ['/services/digital-products','Digital Products | PROLOERA','Turn a product idea into a functional digital experience.'],
  ['/services/technology-consulting','Technology Consulting | PROLOERA','Practical technology guidance for your next digital initiative.'],
  ['/portfolio','Portfolio | PROLOERA','Explore published projects and digital solutions by PROLOERA.'],
  ['/about','About PROLOERA','Discover PROLOERA’s technology services, approach and company profile.'],
  ['/team','Our Team | PROLOERA','Meet the leadership and core team driving PROLOERA’s vision, growth and technology innovation.'],
  ['/faq','Frequently Asked Questions | PROLOERA','Find answers about starting a technology project, pricing, timelines and more.'],
  ['/contact','Contact PROLOERA','Discuss your technology project, request a quote or reach PROLOERA directly.'],
]
const escape=(x)=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')
const image=site+'/assets/share-preview.jpg'
const base=fs.readFileSync('dist/index.html','utf8')
const temporary=path.resolve('scripts/.prerender.mjs')
await build({entryPoints:['scripts/prerender.tsx'],bundle:true,packages:'external',platform:'node',format:'esm',jsx:'automatic',outfile:temporary,define:{'import.meta.env':JSON.stringify({VITE_SITE_URL:site,VITE_API_BASE_URL:api,VITE_GA_MEASUREMENT_ID:ga,DEV:false,PROD:true}),'process.env.NODE_ENV':'\"production\"'}})
let renderPage
try { ({renderPage}=await import(pathToFileURL(temporary).href)) } finally {fs.rmSync(temporary,{force:true})}
function metadata(route,title,desc){
  return base.replace('<div id="root"></div>',()=>'<div id="root">'+renderPage(route)+'</div>')
    .replace(/<title>.*?<\/title>/s,'<title>'+escape(title)+'</title>')
    .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+escape(desc)+'" />')
    .replace(/<meta name="robots"[^>]*>/,'<meta name="robots" content="index, follow" />')
    .replace(/<meta property="og:title"[^>]*>/,'<meta property="og:title" content="'+escape(title)+'" />')
    .replace(/<meta property="og:description"[^>]*>/,'<meta property="og:description" content="'+escape(desc)+'" />')
    .replace('</head>',[
      '    <link rel="canonical" href="'+site+route+'" />',
      '    <meta property="og:url" content="'+site+route+'" />',
      '    <meta property="og:image" content="'+image+'" />',
      '    <meta property="og:image:width" content="1200" />',
      '    <meta property="og:image:height" content="630" />',
      '    <meta property="og:image:alt" content="PROLOERA — Create What’s Next." />',
      '    <meta name="twitter:title" content="'+escape(title)+'" />',
      '    <meta name="twitter:description" content="'+escape(desc)+'" />',
      '    <meta name="twitter:image" content="'+image+'" />',
      '  </head>',
    ].join('\n'))
}
for(const [route,title,desc] of page){
  const dir=path.join('dist',route)
  fs.mkdirSync(dir,{recursive:true})
  fs.writeFileSync(path.join(dir,'index.html'),metadata(route,title,desc))
}
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+page.map(([r])=>'  <url><loc>'+escape(site+r)+'</loc></url>').join('\n')+'\n</urlset>\n'
fs.writeFileSync('dist/sitemap.xml',sitemap)
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n')
const apiOrigin=api&&api.startsWith('https://')?new URL(api).origin:''
const gaScript=ga?' https://www.googletagmanager.com':''
const gaConnect=ga?' https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://*.analytics.google.com':''
const csp="default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'"+gaScript+"; style-src 'self'; img-src 'self' https: data:; font-src 'self'; connect-src 'self'"+(apiOrigin?' '+apiOrigin:'')+gaConnect+"; upgrade-insecure-requests"
const headers={
  'Content-Security-Policy':csp,
  'X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'strict-origin-when-cross-origin',
  'X-Frame-Options':'DENY',
  'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=()',
  'Strict-Transport-Security':'max-age=31536000'
}
fs.writeFileSync('dist/_headers','/*\n'+Object.entries(headers).map(([k,v])=>'  '+k+': '+v).join('\n')+'\n/assets/*\n  Cache-Control: public, max-age=86400\n')
fs.writeFileSync('dist/security-headers.json',JSON.stringify(headers,null,2))
console.log('Generated static route previews, sitemap, robots.txt and production security headers for '+site)
