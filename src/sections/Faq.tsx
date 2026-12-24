import { Plus,Minus } from 'lucide-react'
import { useState } from 'react'
import { useSiteData } from '../lib/siteData'
import { SectionHeader } from '../components/Section'
export default function Faq(){
  const {content}=useSiteData()
  const [active,setActive]=useState<string|null>(null)
  return <section className="section faq-section"><div className="container faq-layout"><SectionHeader eyebrow="HAVE QUESTIONS?" title="Let's clear things up." description="A few things you might want to know before starting a project."/><div className="faq-list">{content.faqs.map(f=><div className="faq-item" key={f.slug}><button aria-expanded={active===f.slug} aria-controls={'faq-'+f.slug} onClick={()=>setActive(active===f.slug?null:f.slug)}>{f.title}{active===f.slug?<Minus size={19}/>:<Plus size={19}/>}</button>{active===f.slug&&<p id={'faq-'+f.slug}>{f.body||f.summary}</p>}</div>)}</div></div></section>
}
