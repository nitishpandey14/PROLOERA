import { Link } from 'react-router-dom'
import { Code2,Layers3,MonitorSmartphone,Box,TrendingUp,ArrowUpRight } from 'lucide-react'
import { useSiteData } from '../lib/siteData'
import { SectionHeader } from '../components/Section'
import type { Content } from '../lib/types'
const icons={ 'web-development':Code2,'software-solutions':Layers3,'ui-ux-design':MonitorSmartphone,'digital-products':Box,'technology-consulting':TrendingUp }
export function serviceIcon(slug:string){ return icons[slug as keyof typeof icons]||Layers3 }
export function ServiceCard({service}:{service:Content}){
  const Icon=serviceIcon(service.slug)
  return <Link className="service-card" to={'/services/'+service.slug}><div className="service-top"><span className="service-icon"><Icon size={27} strokeWidth={1.7}/></span><ArrowUpRight size={21} className="service-arrow"/></div><h3>{service.title}</h3><p>{service.summary}</p><span className="learn-more">Explore service</span></Link>
}
export default function Services({preview=false}:{preview?:boolean}){
  const {content}=useSiteData()
  return <section className="section"><div className="container">
    <SectionHeader eyebrow="WHAT WE DO" title="Technology built around you." description="From your first idea to your next big digital initiative, discover solutions for every stage." action={preview&&<Link to="/services" className="text-link">All services <ArrowUpRight size={16}/></Link>}/>
    <div className="services-grid">{content.services.map(s=><ServiceCard key={s.slug} service={s}/>)}</div>
    {content.services.length===0&&<p className="empty-inline">Our service listings are being updated. Contact us to discuss your needs.</p>}
  </div></section>
}
