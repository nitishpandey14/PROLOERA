import { ArrowUpRight, BriefcaseBusiness } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeader } from '../components/Section'
import { useSiteData } from '../lib/siteData'
import { safeHttpUrl } from '../lib/content'
export default function Portfolio({preview=false}:{preview?:boolean}){
  const {content}=useSiteData()
  return <section className="section portfolio-section"><div className="container"><SectionHeader eyebrow="OUR WORK" title="Ideas turned into products." description="Explore published projects and the solutions behind them." action={preview&&<Link to="/portfolio" className="text-link">View portfolio <ArrowUpRight size={17}/></Link>}/>
  {content.projects.length ? <div className="portfolio-grid">{content.projects.map(p=><article className="portfolio-card" key={p.slug}>{safeHttpUrl(p.image_url)?<img src={safeHttpUrl(p.image_url)} alt={p.title}/>:<div className="portfolio-placeholder"><BriefcaseBusiness size={36}/></div>}<div className="portfolio-copy"><h3>{p.title}</h3><p>{p.summary}</p>{p.body&&<p>{p.body}</p>}{safeHttpUrl(p.link_url)&&<a className="text-link" href={safeHttpUrl(p.link_url)} target="_blank" rel="noreferrer">View project <ArrowUpRight size={16}/></a>}</div></article>)}</div> : <div className="portfolio-empty"><div><BriefcaseBusiness size={25}/><h3>Your project could be next.</h3><p>Case studies will appear here once they're published.</p></div><Link className="btn btn-primary" to="/contact">Let's build something</Link></div>}
  </div></section>
}
