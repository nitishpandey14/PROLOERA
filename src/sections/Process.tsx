import { Compass,PenTool,CodeXml,Rocket } from 'lucide-react'
import { SectionHeader } from '../components/Section'
import { useSiteData } from '../lib/siteData'
const icons=[Compass,PenTool,CodeXml,Rocket]
export default function Process(){
  const {content}=useSiteData()
  return <section className="section process-section"><div className="container"><SectionHeader eyebrow="HOW WE WORK" title="A clear path from idea to impact." description="Our proposed approach to a successful digital project."/>
    <div className="process-grid">{content.process.map((p,i)=>{const Icon=icons[i%4];return <article className="process-item" key={p.slug}><span className="process-icon"><Icon size={26} strokeWidth={1.6}/></span><h3>{p.title}</h3><p>{p.summary||p.body}</p></article>})}</div>
  </div></section>
}
