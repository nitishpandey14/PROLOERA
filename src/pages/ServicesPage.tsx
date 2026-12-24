import { Link,useParams } from 'react-router-dom'
import { PageHero,CallToAction } from '../components/Section'
import Services,{serviceIcon} from '../sections/Services'
import Process from '../sections/Process'
import { useSiteData } from '../lib/siteData'
export function ServiceDetail(){
  const {slug}=useParams()
  const {content,loading}=useSiteData()
  const service=content.services.find(s=>s.slug===slug)
  if(!service)return <section className="section container"><h1>{loading?'Loading service…':'Service not found'}</h1><Link className="text-link" to="/services">Return to services</Link></section>
  const Icon=serviceIcon(service.slug)
  return <><PageHero label="OUR SERVICES" title={service.title} description={service.summary}/><section className="section container service-detail"><div className="service-detail-icon"><Icon size={70} strokeWidth={1.2}/></div><div><h2>Build the right solution.</h2><p>{service.body||service.summary}</p><Link className="btn btn-primary" to={'/contact?service='+encodeURIComponent(service.slug)}>Request a quote</Link><Link className="text-link detail-back" to="/services">All services</Link></div></section><CallToAction/></>
}
export default function ServicesPage(){return <><PageHero label="SERVICES" title="Digital solutions. Real possibilities." description="Explore our five core technology services and find the right fit for your project."/><Services/><Process/><CallToAction/></>}
