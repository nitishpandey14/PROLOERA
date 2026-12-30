import { Quote, ArrowUpRight, GraduationCap, BriefcaseBusiness, Code2, Building2, BrainCircuit, Target, UsersRound, Lightbulb, ShieldCheck, Layers3, Rocket, Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeader } from '../components/Section'
import { useSiteData } from '../lib/siteData'

const leaders = [
  {
    name: 'Nitish Pandey', role: 'Founder & Managing Director', image: '/team/nitish-pandey.webp',
    intro: 'Founder of PROLOERA, responsible for the company vision, strategic direction and organizational development. His professional background includes IT operations, IP server support, back-office management and Government e-Marketplace operations.',
    education: 'B.Tech in Artificial Intelligence & Machine Learning — pursuing, Jai Narain College of Technology, Bhopal (expected 2028).',
    experience: ['Back Office Support & IP Server — Katyayani Communication Group (BSNL), Bhopal', 'GeM Operations — Plexus IT System India Pvt. Ltd., Bhopal'],
    expertise: ['Business operations', 'IT infrastructure support', 'GeM operations', 'Data & documentation', 'Organizational coordination'],
    linkedin: 'https://linkedin.com/in/nitish-pandey-29b37b218',
  },
  {
    name: 'Ashish Prasad Gupta', role: 'Chief Executive Officer', image: '/team/ashish-prasad-gupta.webp',
    intro: 'Backend developer focused on Python, AI/ML applications and software systems. His background includes Django REST APIs, prediction pipelines, database integrations and LLM-powered applications, alongside web development experience.',
    education: 'B.Tech in Computer Science & Engineering — pursuing, Jai Narain College of Technology, Bhopal (2024–2028).',
    experience: ['Web Development Intern — Arunaashray Health Care Foundation', 'Web Development Intern / Trainee — VaultofCodes', 'Cybersecurity Job Simulation — Deloitte Australia'],
    expertise: ['Python & Django REST Framework', 'AI/ML and LLM applications', 'RAG & embedding-based retrieval', 'PostgreSQL', 'Backend architecture & APIs'],
    highlights: ['Smart India Hackathon 2025 — Grand Finalist', 'GATI — infrastructure intelligence backend', 'Zentra — AI-powered learning platform', 'DeltaCore — secure communication platform'],
    linkedin: 'https://linkedin.com/in/ashish-prasad-gupta-643299317',
  },
  {
    name: 'Harshit Raja Parmar', role: 'Chief Technology Officer', image: '/team/harshit-raja-parmar.webp',
    intro: 'Software developer with experience in full-stack web development and cross-platform mobile applications. His work includes application workflows, authentication, payment integrations, real-time data and cloud-backed products.',
    education: 'B.Tech in Computer Science & Engineering — Jai Narain College of Technology (2023–2027).',
    experience: ['Full Stack Development Intern — Nitroxxin (May 2026–Present, as listed in resume)', 'Full Stack Developer — Web Deity (Dec 2023–Sept 2024)', 'Web Development Lead — E-Cell (Jul 2024–Jul 2025)'],
    expertise: ['React.js & React Native', 'Node.js & Express.js', 'JavaScript & TypeScript', 'Firebase & Cloud Firestore', 'Mobile and full-stack development'],
    highlights: ['TruckMate — fleet management application', 'OIKOS — property rental application', 'Nitroxxin — event booking and marketplace workflows', '15+ client websites delivered at Web Deity, as stated in resume'],
    linkedin: '',
  },
]

function LeaderCard({ leader, index }: { leader: typeof leaders[number]; index: number }) {
  return <article className="leader-card">
    <div className="leader-photo-wrap"><img className="leader-photo" src={leader.image} alt={`${leader.name}, ${leader.role}`} loading={index === 0 ? 'eager' : 'lazy'} /><span className="leader-index">{String(index + 1).padStart(2, '0')}</span></div>
    <div className="leader-content">
      <p className="leader-role">{leader.role}</p><h3>{leader.name}</h3><p className="leader-intro">{leader.intro}</p>
      <div className="leader-detail"><h4><GraduationCap size={16}/> Education</h4><p>{leader.education}</p></div>
      <div className="leader-detail"><h4><BriefcaseBusiness size={16}/> Experience</h4><ul>{leader.experience.map(item => <li key={item}>{item}</li>)}</ul></div>
      <div className="leader-detail"><h4><Code2 size={16}/> Areas of expertise</h4><div className="leader-tags">{leader.expertise.map(item => <span key={item}>{item}</span>)}</div></div>
      {leader.highlights && <div className="leader-detail"><h4><BrainCircuit size={16}/> Selected projects & highlights</h4><ul>{leader.highlights.map(item => <li key={item}>{item}</li>)}</ul></div>}
      {leader.linkedin && <a className="leader-link" href={leader.linkedin} target="_blank" rel="noreferrer">LinkedIn profile <ArrowUpRight size={15}/></a>}
    </div>
  </article>
}

const focus = [
  { icon: Rocket, title: 'Strategic Leadership', detail: 'Vision · Strategy · Growth' },
  { icon: Layers3, title: 'Operational Excellence', detail: 'People · Process · Delivery' },
  { icon: Code2, title: 'Technology Innovation', detail: 'Product · Platform · Solutions' },
  { icon: Leaf, title: 'Sustainable Growth', detail: 'Business · Customers · Impact' },
]
const values = [
  { icon: Target, title: 'Ownership', detail: 'Take responsibility and drive results.' },
  { icon: UsersRound, title: 'Collaboration', detail: 'Work together for a bigger impact.' },
  { icon: Lightbulb, title: 'Innovation', detail: 'Solve real-world problems with technology.' },
  { icon: ShieldCheck, title: 'Integrity', detail: 'Build trust through transparency and commitment.' },
]
const futureRoles = [
  { role: 'Chief Operating Officer (COO)', detail: 'Oversees day-to-day operations, processes and service delivery to ensure execution excellence.' },
  { role: 'Chief Financial Officer (CFO)', detail: 'Manages financial strategy, planning, compliance and sustainable growth.' },
  { role: 'Chief Marketing Officer (CMO)', detail: 'Leads brand, marketing and customer growth initiatives across all markets.' },
]

export default function People() {
  const { content } = useSiteData()
  return <>
    <section className="section team-section leadership-section">
      <div className="container">
        <SectionHeader eyebrow="OUR LEADERSHIP & MANAGEMENT" title="Leadership & Management" description="The strategic leadership driving PROLOERA’s vision, growth and technology innovation." />
        <div className="leaders-grid">{leaders.map((leader, index) => <LeaderCard key={leader.name} leader={leader} index={index}/>)}</div>
        <div className="leadership-focus">{focus.map(({icon:Icon,title,detail})=><div className="focus-item" key={title}><Icon/><div><strong>{title}</strong><span>{detail}</span></div></div>)}</div>
      </div>
    </section>
    <section className="section core-team-section">
      <div className="container core-team-layout">
        <div className="core-team-heading"><SectionHeader eyebrow="OUR CORE TEAM" title="The Core Team" description="A skilled and dedicated team responsible for operations, finance, marketing and business growth, ensuring PROLOERA’s vision turns into real impact." /></div>
        <div className="future-roles">{futureRoles.map(({role,detail})=><article className="future-role-card" key={role}><span className="future-role-avatar"><UsersRound/></span><strong>To Be Appointed</strong><b>{role}</b><p>{detail}</p></article>)}</div>
        <div className="core-team-art" aria-hidden="true"><div><UsersRound/></div><div><Building2/></div><div><Target/></div></div>
      </div>
    </section>
    <section className="people-values-section"><div className="container"><SectionHeader eyebrow="OUR PEOPLE VALUES" title=""/><div className="values-grid">{values.map(({icon:Icon,title,detail})=><article className="value-item" key={title}><Icon/><div><strong>{title}</strong><p>{detail}</p></div></article>)}</div></div></section>
    <section className="section testimonial-section"><div className="container"><SectionHeader eyebrow="CLIENT VOICES" title="What our clients say."/>{content.testimonials.length ? <div className="people-grid">{content.testimonials.map(t=><article className="testimonial-card" key={t.slug}><Quote size={24}/><p>{t.body||t.summary}</p><strong>{t.title}</strong><span>{t.role}</span></article>)}</div>:<p className="empty-inline">Verified client testimonials will be published here.</p>}</div></section>
    <section className="container team-cta-section"><div className="team-cta-band"><div className="team-cta-art"><Rocket/></div><div className="team-cta-copy"><h2>Let’s Build <em>Together</em></h2><p>Collaborate with our leadership and core team to explore opportunities, partnerships and solutions for your business.</p></div><Link to="/contact" className="btn btn-cyan">Get in Touch <ArrowUpRight size={17}/></Link></div></section>
  </>
}
