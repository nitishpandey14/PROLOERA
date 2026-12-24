import { createContext,useContext,useEffect,useState,type ReactNode } from 'react'
import { publicApi,API_ENABLED } from './api'
import { defaultCompany,defaultServices,defaultProcess,defaultFaqs } from './content'
import { KINDS,type Company,type Content,type Kind } from './types'
type SiteData={company:Company; content:Record<Kind,Content[]>; apiOnline:boolean; loading:boolean}
const base:SiteData={company:defaultCompany,content:{services:defaultServices,projects:[],team:[],testimonials:[],process:defaultProcess,faqs:defaultFaqs},apiOnline:false,loading:true}
const Context=createContext<SiteData>(base)
export function SiteDataProvider({children}:{children:ReactNode}) {
  const [data,setData]=useState(base)
  useEffect(()=>{
    if (!API_ENABLED) { setData({...base,loading:false}); return }
    let active=true
    async function load(){
      const results=await Promise.allSettled([publicApi.company(),...KINDS.map(kind=>publicApi.content(kind))])
      if(!active)return
      const c={...base.content}
      const company=results[0].status==='fulfilled' ? {...base.company,...results[0].value as Company} : base.company
      KINDS.forEach((kind,index)=>{ const r=results[index+1];if(r.status==='fulfilled' && Array.isArray(r.value) && r.value.every(item=>item && typeof item.slug==='string' && typeof item.title==='string')) {
        // Process and FAQ are optional suggested copy when Django has no published content.
        if(r.value.length || !['process','faqs'].includes(kind)) c[kind]=r.value
      } })
      setData({company,content:c,apiOnline:results[0].status==='fulfilled',loading:false})
    }
    void load()
    return()=>{active=false}
  },[])
  return <Context.Provider value={data}>{children}</Context.Provider>
}
export const useSiteData=()=>useContext(Context)
