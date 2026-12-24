import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
export function SectionHeader({eyebrow,title,description,action}:{eyebrow:string;title:string;description?:string;action?:ReactNode}){
  return <div className="section-head"><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{description&&<p>{description}</p>}</div>{action}</div>
}
export function PageHero({label,title,description}:{label:string;title:string;description:string}){
  return <section className="page-hero"><div className="container"><div className="eyebrow">{label}</div><h1>{title}</h1><p>{description}</p></div></section>
}
export function CallToAction(){return <section className="container cta-section"><div className="cta-band"><div><div className="eyebrow">LET'S WORK TOGETHER</div><h2>Ready to create what's next?</h2><p>Tell us what you have in mind. Let's find the right solution together.</p></div><Link to="/contact" className="btn btn-light">Discuss your project</Link></div></section>}
