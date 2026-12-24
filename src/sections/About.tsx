import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { useSiteData } from '../lib/siteData'
import { SectionHeader } from '../components/Section'
export default function About({preview=false}:{preview?:boolean}){
  const {company}=useSiteData()
  return <section className="section about-section"><div className="container about-grid"><div className="about-visual"><img src="/assets/proloera-brand.webp" srcSet="/assets/proloera-mobile.webp 1080w, /assets/proloera-brand.webp 1920w" sizes="(max-width: 820px) 90vw, 55vw" width={1920} height={639} loading="lazy" decoding="async" alt="PROLOERA brand banner featuring connected technology and a digital globe"/><div className="about-visual-bottom"><strong>PROLOERA</strong><span>{company.tagline}</span></div></div><div><SectionHeader eyebrow="ABOUT PROLOERA" title="Built for a smarter tomorrow." description={company.about}/>
  <div className="about-benefits">{['Technology with a purpose','Thoughtful digital design','Solutions shaped around your needs'].map(x=><div key={x}><CheckCircle2 size={19}/>{x}</div>)}</div>
  {company.mission&&<><h3>Our mission</h3><p>{company.mission}</p></>}{company.vision&&<><h3>Our vision</h3><p>{company.vision}</p></>}
  {preview&&<Link to="/about" className="btn btn-primary">Get to know us</Link>}</div></div></section>
}
