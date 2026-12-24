import { useEffect,useState } from 'react'
import { useLocation } from 'react-router-dom'
const id=(import.meta.env.VITE_GA_MEASUREMENT_ID||'').trim()
const enabled=Boolean(import.meta.env.PROD && /^G-[A-Z0-9]+$/i.test(id))
const key='proloera-analytics-choice-v1'
type Choice='allow'|'decline'|null
type AnalyticsWindow=Window&{dataLayer?:unknown[];gtag?:(...args:unknown[])=>void;[key:string]:unknown}
const browser=()=>window as unknown as AnalyticsWindow
let initialized=false
let lastPage=''
function readChoice():Choice{try{const v=localStorage.getItem(key);return v==='allow'||v==='decline'?v:null}catch{return null}}
function initialize(){
  if(initialized)return
  const w=browser();w.dataLayer=w.dataLayer||[]
  w.gtag=function(){w.dataLayer!.push(arguments)}
  w.gtag('js',new Date())
  w.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
  w.gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false})
  const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(script)
  initialized=true
}
function track(pathname:string){
  const w=browser()
  w['ga-disable-'+id]=false
  initialize()
  w.gtag?.('consent','update',{analytics_storage:'granted'})
  if(lastPage===pathname)return
  lastPage=pathname
  w.gtag?.('event','page_view',{page_path:pathname,page_location:window.location.origin+pathname,page_title:document.title})
}
export function Analytics(){
  const [choice,setChoice]=useState<Choice>(null)
  const [ready,setReady]=useState(false)
  const [open,setOpen]=useState(false)
  const {pathname}=useLocation()
  useEffect(()=>{if(!enabled)return;const stored=readChoice();setChoice(stored);setOpen(stored===null);setReady(true)
    const listener=()=>setOpen(true);window.addEventListener('proloera-analytics-settings',listener);return()=>window.removeEventListener('proloera-analytics-settings',listener)
  },[])
  useEffect(()=>{if(!enabled||!ready)return;if(choice==='allow')track(pathname);else{
    const w=browser();w['ga-disable-'+id]=true;lastPage='';if(initialized)w.gtag?.('consent','update',{analytics_storage:'denied'})
  }},[choice,pathname,ready])
  function choose(value:Exclude<Choice,null>){try{localStorage.setItem(key,value)}catch{}setChoice(value);setOpen(false)}
  if(!enabled||!open||!ready)return null
  return <section className="consent-banner" role="region" aria-label="Analytics preferences">
    <h2>Optional analytics</h2><p>Allow optional usage measurement with Google Analytics to help us improve the website. Analytics may use cookies. You can decline or change your choice at any time.</p>
    <div className="consent-actions"><button className="btn btn-primary" onClick={()=>choose('allow')}>Allow analytics</button><button className="btn btn-outline-dark" onClick={()=>choose('decline')}>Decline</button></div>
  </section>
}
export function AnalyticsSettings(){return enabled?<button className="cookie-settings" onClick={()=>window.dispatchEvent(new Event('proloera-analytics-settings'))}>Analytics settings</button>:null}
