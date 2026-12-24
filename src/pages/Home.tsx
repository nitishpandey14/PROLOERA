import { Link } from 'react-router-dom'
import { Compass, Code2, Sparkles, ArrowUpRight } from 'lucide-react'
import Hero from '../sections/Hero'
import { CallToAction } from '../components/Section'

const pathways=[
  {icon:Code2,title:'Find the right solution',copy:'Explore how PROLOERA can help you move your business forward.',to:'/services',label:'Explore services'},
  {icon:Compass,title:'Discover our work',copy:'Visit our dedicated portfolio to explore published projects.',to:'/portfolio',label:'View portfolio'},
  {icon:Sparkles,title:'Get to know PROLOERA',copy:'Learn about our company and the people behind it.',to:'/about',label:'About us'},
]
export default function Home(){
  return <><Hero/>
    <section className="section home-pathways"><div className="container"><div className="section-head"><div><div className="eyebrow">YOUR NEXT MOVE</div><h2>Start where it matters to you.</h2><p>Choose what you would like to explore.</p></div></div>
      <div className="home-pathways-grid">{pathways.map(({icon:Icon,title,copy,to,label})=><Link to={to} className="home-pathway" key={to}><span className="service-icon"><Icon size={25} strokeWidth={1.7}/></span><h3>{title}</h3><p>{copy}</p><span className="text-link">{label} <ArrowUpRight size={16}/></span></Link>)}</div>
    </div></section>
    <CallToAction/>
  </>
}
