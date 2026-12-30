import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useSiteData } from '../lib/siteData'
const description='PROLOERA is an IT and technology company building websites, software, UI/UX design and digital products for a smarter tomorrow.'
const pages:Record<string,[string,string]>={
  '/':['PROLOERA — Create What’s Next.',description],
  '/services':['Technology Services | PROLOERA','Explore web development, software solutions, UI/UX design, digital products and technology consulting.'],
  '/portfolio':['Portfolio | PROLOERA','Explore published projects and digital solutions by PROLOERA.'],
  '/about':['About PROLOERA','Discover PROLOERA’s technology services, approach and company profile.'],
  '/team':['Our Team | PROLOERA','Meet the leadership and core team driving PROLOERA’s vision, growth and technology innovation.'],
  '/faq':['Frequently Asked Questions | PROLOERA','Find answers about starting a technology project, pricing, timelines and more.'],
  '/contact':['Contact PROLOERA','Discuss your technology project, request a quote or reach PROLOERA directly.'],
}
function setMeta(name:string,value:string,property=false){const key=property?'property':'name';let el=document.querySelector<HTMLMetaElement>('meta['+key+'="'+name+'"]');if(!el){el=document.createElement('meta');el.setAttribute(key,name);document.head.appendChild(el)}el.content=value}
export function PageMeta(){
  const {pathname}=useLocation()
  const {content}=useSiteData()
  useEffect(()=>{
    const path=pathname.replace(/\/+$/,'')||'/'
    const service=content.services.find(x=>path==='/services/'+x.slug)
    const [title,desc]=pages[path]|| (service?[service.title+' | PROLOERA',service.summary]:['Page not found | PROLOERA','Explore our services and digital solutions.'])
    document.title=title;setMeta('description',desc);setMeta('og:title',title,true);setMeta('og:description',desc,true);setMeta('twitter:title',title);setMeta('twitter:description',desc)
    const site=(import.meta.env.VITE_SITE_URL||'').replace(/\/+$/,'')
    const known=Boolean(pages[path]||service)
    if(/^https:\/\//.test(site)&&known&&!import.meta.env.DEV){let link=document.querySelector<HTMLLinkElement>('link[rel="canonical"]');if(!link){link=document.createElement('link');link.rel='canonical';document.head.appendChild(link)}link.href=site+path;setMeta('og:url',site+path,true);setMeta('robots','index, follow')}
    else{document.querySelector('link[rel="canonical"]')?.remove();setMeta('robots','noindex, nofollow')}
  },[pathname,content.services])
  return null
}
