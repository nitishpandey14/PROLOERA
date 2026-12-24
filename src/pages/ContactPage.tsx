import { useState,type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Instagram,Mail,Phone,MapPin,CheckCircle2,AlertCircle } from 'lucide-react'
import { PageHero } from '../components/Section'
import { useSiteData } from '../lib/siteData'
import type { EnquiryDraft } from '../lib/types'
import { safeHttpUrl } from '../lib/content'
import { publicApi, API_ENABLED } from '../lib/api'
export default function ContactPage(){
  const {company,content}=useSiteData()
  const [query]=useSearchParams()
  const [data,setData]=useState<EnquiryDraft>({name:'',email:'',phone:'',company:'',service_slug:query.get('service')||'',budget:'',timeline:'',message:'',consent:false})
  const [busy,setBusy]=useState(false)
  const [error,setError]=useState('')
  const [receipt,setReceipt]=useState('')
  const set=(key:keyof EnquiryDraft,value:string|boolean)=>setData(v=>({...v,[key]:value}))
  async function submit(event:FormEvent){event.preventDefault();setError('');setBusy(true);try{const result=await publicApi.enquiry(data);setReceipt(result.id)}catch(e){setError(e instanceof Error?e.message:'Could not submit your enquiry.')}finally{setBusy(false)}}
  return <><PageHero label="CONTACT" title="Let's build something together." description="Tell us about your project or reach out directly on Instagram."/><section className="section"><div className="container contact-grid"><aside className="contact-sidebar"><div className="eyebrow">GET IN TOUCH</div><h2>Make your idea happen.</h2><p>Whether you're exploring an idea or have a detailed brief, we'd love to hear what you're working on.</p>
  {safeHttpUrl(company.instagram)&&<a className="contact-link" href={safeHttpUrl(company.instagram)} target="_blank" rel="noreferrer"><Instagram/><span><strong>Instagram</strong><small>@proloera</small></span></a>}
  {company.email&&<a className="contact-link" href={'mailto:'+company.email}><Mail/><span><strong>Email</strong><small>{company.email}</small></span></a>}
  {company.phone&&<a className="contact-link" href={'tel:'+company.phone}><Phone/><span><strong>Phone</strong><small>{company.phone}</small></span></a>}
  {company.address&&<div className="contact-link"><MapPin/><span><strong>Office</strong><small>{company.address}</small></span></div>}
  </aside><div className="contact-form-card">
  {receipt?<div className="success-state" role="status"><CheckCircle2 size={46}/><h2>Enquiry received.</h2><p>Your project enquiry has been saved successfully.</p><small>Reference: {receipt}</small><button className="btn btn-primary" onClick={()=>{setReceipt('');setData({name:'',email:'',phone:'',company:'',service_slug:'',budget:'',timeline:'',message:'',consent:false})}}>Send another enquiry</button></div>:<form onSubmit={submit} className="form-stack"><h2>Project enquiry</h2><p>Share a few details about what you need.</p>{!API_ENABLED&&<div className='form-note' role='status'>Online enquiry submission is not connected yet. You can contact PROLOERA directly on Instagram.</div>}
    <div className="form-grid">
      <label>Full name *<input value={data.name} onChange={e=>set('name',e.target.value)} required minLength={2} maxLength={100} placeholder="Your name" autoComplete="name"/></label>
      <label>Email *<input value={data.email} onChange={e=>set('email',e.target.value)} type="email" required maxLength={254} autoComplete="email" placeholder="name@example.com"/></label>
      <label>Phone<input value={data.phone} onChange={e=>set('phone',e.target.value)} type="tel" autoComplete="tel" maxLength={40} placeholder="Your phone number"/></label>
      <label>Company<input value={data.company} onChange={e=>set('company',e.target.value)} autoComplete="organization" maxLength={150} placeholder="Company name"/></label>
      <label>Service *<select value={data.service_slug} onChange={e=>set('service_slug',e.target.value)} required><option value="">Select a service</option>{content.services.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}<option value="other">Other / not sure</option></select></label>
      <label>Estimated budget<select value={data.budget} onChange={e=>set('budget',e.target.value)}><option value="">Select budget range</option><option>Under ₹25,000</option><option>₹25,000–₹75,000</option><option>₹75,000–₹2,00,000</option><option>Above ₹2,00,000</option><option>Let's discuss</option></select></label>
    </div><label>Expected timeline<input value={data.timeline} onChange={e=>set('timeline',e.target.value)} maxLength={100} placeholder="e.g. Next month"/></label>
    <label>Tell us about your project *<textarea value={data.message} onChange={e=>set('message',e.target.value)} required minLength={15} maxLength={4000} rows={5} placeholder="What are you looking to build?"/></label>
    <label className="consent"><input type="checkbox" required checked={data.consent} onChange={e=>set('consent',e.target.checked)}/> I agree that PROLOERA may use my details to respond to this enquiry.</label>
    {error&&<div className="form-error" role="alert"><AlertCircle size={20}/>{error}</div>}
    <button type="submit" className="btn btn-primary" disabled={busy||!API_ENABLED}>{busy?'Sending enquiry…':'Submit enquiry'}</button>
  </form>}
  </div></div></section></>
}
