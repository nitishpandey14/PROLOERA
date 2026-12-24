import { Quote, UserRound } from 'lucide-react'
import { SectionHeader } from '../components/Section'
import { useSiteData } from '../lib/siteData'
import { safeHttpUrl } from '../lib/content'
export default function People(){
  const {content}=useSiteData()
  return <>
  <section className="section team-section"><div className="container"><SectionHeader eyebrow="OUR TEAM" title="The people behind what's next."/>
  {content.team.length ? <div className="people-grid">{content.team.map(person=><article key={person.slug} className="person-card">{safeHttpUrl(person.image_url)?<img src={safeHttpUrl(person.image_url)} alt={person.title}/>:<div className="person-placeholder"><UserRound size={38}/></div>}<div><h3>{person.title}</h3><span>{person.role}</span><p>{person.summary||person.body}</p></div></article>)}</div>:<p className="empty-inline">Team profiles will be added soon.</p>}
  </div></section>
  <section className="section testimonial-section"><div className="container"><SectionHeader eyebrow="CLIENT VOICES" title="What our clients say."/>
  {content.testimonials.length ? <div className="people-grid">{content.testimonials.map(t=><article className="testimonial-card" key={t.slug}><Quote size={24}/><p>{t.body||t.summary}</p><strong>{t.title}</strong><span>{t.role}</span></article>)}</div>:<p className="empty-inline">Verified client testimonials will be published here.</p>}
  </div></section>
  </>
}
