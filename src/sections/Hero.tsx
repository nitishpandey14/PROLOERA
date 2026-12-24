import { Link } from 'react-router-dom'
import { useSiteData } from '../lib/siteData'
export default function Hero(){
  const {company}=useSiteData()
  return <section className="hero">
    <div className="hero-art" aria-hidden="true"/>
    <div className="container hero-content">
      <div className="eyebrow hero-eyebrow"><span/> {company.headline||'IT & TECHNOLOGY COMPANY'}</div>
      <h1>Create<br/>what's <em>next.</em></h1>
      <p>{company.about||'Building websites, software and digital products for a smarter tomorrow.'}</p>
      <div className="hero-actions"><Link to="/contact" className="btn btn-cyan">Start a project</Link><Link to="/services" className="btn btn-outline">Explore our services</Link></div>
      <div className="hero-bottom"><span>WEB</span><i/><span>SOFTWARE</span><i/><span>DESIGN</span><i/><span>CONSULTING</span></div>
    </div>
  </section>
}
