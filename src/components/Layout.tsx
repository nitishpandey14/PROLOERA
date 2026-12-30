import { useEffect,useState } from 'react'
import { NavLink,Link,Outlet,useLocation } from 'react-router-dom'
import { Instagram,Menu,X,Mail,MapPin,Phone } from 'lucide-react'
import { Brand } from './Brand'
import { safeHttpUrl } from '../lib/content'
import { useSiteData } from '../lib/siteData'
import { AnalyticsSettings } from './Analytics'
const nav=[['/','Home'],['/services','Services'],['/portfolio','Portfolio'],['/about','About'],['/team','Our Team'],['/faq','FAQ'],['/contact','Contact']]
export function ScrollTop(){const {pathname}=useLocation();useEffect(()=>{ window.scrollTo(0,0) },[pathname]);return null}
export default function Layout(){
  const [open,setOpen]=useState(false)
  const {pathname}=useLocation()
  const {company,content}=useSiteData()
  useEffect(()=>setOpen(false),[pathname])
  const instagram=safeHttpUrl(company.instagram)
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><div className="container navbar">
      <Brand/>
      <button className="mobile-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav className={'navigation'+(open?' open':'')} aria-label="Main navigation">{nav.map(([to,label])=><NavLink to={to} key={to} end={to==='/'}>{label}</NavLink>)}<Link to="/contact" className="btn btn-primary nav-cta">Start a project</Link></nav>
    </div></header>
    <main id="main"><Outlet/></main>
    <footer className="footer"><div className="container footer-grid">
      <div className="footer-brand"><Brand footer/><p>Building websites, software and digital products for a smarter tomorrow.</p>{instagram&&<a className="footer-social" href={instagram} target="_blank" rel="noreferrer"><Instagram size={19}/> @proloera</a>}</div>
      <div><h3>Explore</h3>{nav.map(([to,label])=><Link key={to} to={to}>{label}</Link>)}</div>
      <div><h3>Services</h3>{content.services.map(s=><Link key={s.slug} to={'/services/'+s.slug}>{s.title}</Link>)}</div>
      <div><h3>Connect</h3><Link to="/contact">Start a project</Link>{company.email&&<a href={'mailto:'+company.email}><Mail size={16}/>{company.email}</a>}{company.phone&&<a href={'tel:'+company.phone}><Phone size={16}/>{company.phone}</a>}{company.address&&<p><MapPin size={16}/> {company.address}</p>}</div>
    </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} PROLOERA. All rights reserved.</span><AnalyticsSettings/></div></footer>
  </>
}
