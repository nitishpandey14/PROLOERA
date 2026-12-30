import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Code2,
  Info,
  Layers3,
  Leaf,
  Lightbulb,
  Mail,
  Rocket,
  ShieldCheck,
  Target,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react'
import { PageHero } from '../components/Section'

const leaders = [
  {
    name: 'Nitish Pandey',
    role: 'Founder & Managing Director',
    image: '/team/nitish-pandey-cutout.png',
    photoClass: 'tp-leader-cutout--nitish',
    description:
      'Drives the overall vision, strategy and long-term growth of PROLOERA.',
    intro:
      'Founder of PROLOERA, responsible for the company vision, strategic direction and organizational development. His professional background includes IT operations, IP server support, back-office management and Government e-Marketplace operations.',
    expertise: [
      'Business operations',
      'IT infrastructure support',
      'GeM operations',
      'Data & documentation',
      'Organizational coordination',
    ],
    linkedin: 'https://linkedin.com/in/nitish-pandey-29b37b218',
    email: '',
  },
  {
    name: 'Ashish Prasad Gupta',
    role: 'Chief Executive Officer (CEO)',
    image: '/team/ashish-prasad-gupta-cutout.png',
    photoClass: 'tp-leader-cutout--ashish',
    description:
      'Leads business operations, market strategy and overall execution across the company.',
    intro:
      'Backend developer focused on Python, AI/ML applications and software systems. His background includes Django REST APIs, prediction pipelines, database integrations and LLM-powered applications, alongside web development experience.',
    expertise: [
      'Python & Django REST Framework',
      'AI/ML and LLM applications',
      'RAG & embedding-based retrieval',
      'PostgreSQL',
      'Backend architecture & APIs',
    ],
    linkedin: 'https://linkedin.com/in/ashish-prasad-gupta-643299317',
    email: '',
  },
  {
    name: 'Harshit Raja Parmar',
    role: 'Chief Technology Officer (CTO)',
    image: '/team/harshit-raja-parmar-cutout.png',
    photoClass: 'tp-leader-cutout--harshit',
    description:
      'Heads product development, platform architecture and technology innovation.',
    intro:
      'Software developer with experience in full-stack web development and cross-platform mobile applications. His work includes application workflows, authentication, payment integrations, real-time data and cloud-backed products.',
    expertise: [
      'React.js & React Native',
      'Node.js & Express.js',
      'JavaScript & TypeScript',
      'Firebase & Cloud Firestore',
      'Mobile and full-stack development',
    ],
    linkedin: 'https://www.linkedin.com/in/raj-parmar-64a3152b1',
    email: '',
  },
]

const focusAreas = [
  {
    icon: Rocket,
    title: 'Strategic Leadership',
    detail: 'Vision · Strategy · Growth',
  },
  {
    icon: Layers3,
    title: 'Operational Excellence',
    detail: 'People · Process · Delivery',
  },
  {
    icon: Code2,
    title: 'Technology Innovation',
    detail: 'Product · Platform · Solutions',
  },
  {
    icon: Leaf,
    title: 'Sustainable Growth',
    detail: 'Business · Customers · Impact',
  },
]

const coreRoles = [
  {
    status: 'To Be Appointed',
    role: 'Chief Operating Officer (COO)',
    detail:
      'Oversees day-to-day operations, processes and service delivery to ensure execution excellence.',
  },
  {
    status: 'To Be Appointed',
    role: 'Chief Financial Officer (CFO)',
    detail:
      'Manages financial strategy, planning, compliance and sustainable growth.',
  },
  {
    status: 'To Be Appointed',
    role: 'Chief Marketing Officer (CMO)',
    detail:
      'Leads brand, marketing and customer growth initiatives across all markets.',
  },
]

const peopleValues = [
  {
    icon: Target,
    title: 'Ownership',
    detail: 'Take responsibility and drive results.',
  },
  {
    icon: UsersRound,
    title: 'Collaboration',
    detail: 'Work together for a bigger impact.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    detail: 'Solve real-world problems with technology.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    detail: 'Build trust through transparency and commitment.',
  },
]

function LinkedInIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

function ProloeraWatermark() {
  return (
    <svg
      className="tp-leader-watermark"
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M34 20H74C92 20 103 31 103 48C103 65 91 77 73 77H49L44 102H26L34 20ZM52 36L49 61H71C80 61 85 55.5 85 48C85 40.5 80 36 71 36H52Z"
        fill="currentColor"
      />
    </svg>
  )
}

function CardPortraitBackdrop({ uid }: { uid: string }) {
  return (
    <svg
      className="tp-card-geo-bg"
      viewBox="0 0 360 320"
      fill="none"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`tp-head-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#28e0ff" stopOpacity="0.44" />
          <stop offset="52%" stopColor="#0c7dd0" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#061c42" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`tp-streak-a-${uid}`} x1="20" y1="260" x2="310" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#12c8f5" stopOpacity="0" />
          <stop offset="50%" stopColor="#3adfff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#94f2ff" stopOpacity="0.03" />
        </linearGradient>
        <linearGradient id={`tp-streak-b-${uid}`} x1="120" y1="300" x2="360" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#089be0" stopOpacity="0" />
          <stop offset="55%" stopColor="#22d4fc" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#7eeeff" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {/* Cyan radial glow contained smoothly inside card behind head & neck (never clipped at top edge) */}
      <circle cx="180" cy="112" r="104" fill={`url(#tp-head-glow-${uid})`} />
      {/* Subtle blue illuminated circular rings behind portrait */}
      <circle cx="178" cy="114" r="88" stroke="rgba(82, 224, 255, 0.22)" strokeWidth="1.2" />
      <circle cx="178" cy="114" r="120" stroke="rgba(56, 208, 250, 0.12)" strokeWidth="1" strokeDasharray="8 6" />
      {/* Abstract diagonal geometric lighting */}
      <path d="M18 262L224 10H296L94 284H18Z" fill={`url(#tp-streak-a-${uid})`} />
      <path d="M148 308L328 92H360V158L214 308H148Z" fill={`url(#tp-streak-b-${uid})`} />
    </svg>
  )
}

function CoreTeamCubesIllustration() {
  return (
    <div className="tp-core-cubes" aria-hidden="true">
      <svg viewBox="0 0 320 300" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="tpCubePedestalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#16d6ff" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#086bb5" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#086bb5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tpCubeTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6beeff" />
            <stop offset="100%" stopColor="#0aa2e2" />
          </linearGradient>
          <linearGradient id="tpCubeLeft" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1384d0" />
            <stop offset="100%" stopColor="#072c64" />
          </linearGradient>
          <linearGradient id="tpCubeRight" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b5da8" />
            <stop offset="100%" stopColor="#051c44" />
          </linearGradient>
        </defs>

        <ellipse cx="160" cy="242" rx="124" ry="38" fill="url(#tpCubePedestalGlow)" />
        <ellipse cx="160" cy="244" rx="108" ry="24" fill="#061d42" stroke="#46dcff" strokeWidth="1.8" />
        <ellipse cx="160" cy="238" rx="94" ry="18" fill="#09336e" stroke="#7beaff" strokeOpacity="0.65" strokeWidth="1.2" />

        <g transform="translate(48, 126)">
          <polygon points="56,0 112,24 56,48 0,24" fill="url(#tpCubeTop)" stroke="#98f4ff" strokeWidth="1.3" />
          <polygon points="0,24 56,48 56,112 0,88" fill="url(#tpCubeLeft)" stroke="#5fe2ff" strokeOpacity="0.6" strokeWidth="1.2" />
          <polygon points="56,48 112,24 112,88 56,112" fill="url(#tpCubeRight)" stroke="#3ac8f2" strokeOpacity="0.5" strokeWidth="1.2" />
          <path d="M18 78V66M28 82V58M38 86V62" stroke="#d8f9ff" strokeWidth="4.5" strokeLinecap="round" />
        </g>

        <g transform="translate(160, 126)">
          <polygon points="56,0 112,24 56,48 0,24" fill="url(#tpCubeTop)" stroke="#98f4ff" strokeWidth="1.3" />
          <polygon points="0,24 56,48 56,112 0,88" fill="url(#tpCubeLeft)" stroke="#5fe2ff" strokeOpacity="0.6" strokeWidth="1.2" />
          <polygon points="56,48 112,24 112,88 56,112" fill="url(#tpCubeRight)" stroke="#3ac8f2" strokeOpacity="0.5" strokeWidth="1.2" />
          <path d="M72 67L94 56V82L72 75V67ZM72 75L76 86" stroke="#e4fbff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        <g transform="translate(104, 34)">
          <polygon points="56,0 112,24 56,48 0,24" fill="url(#tpCubeTop)" stroke="#b0f7ff" strokeWidth="1.5" />
          <polygon points="0,24 56,48 56,112 0,88" fill="url(#tpCubeLeft)" stroke="#72e8ff" strokeOpacity="0.7" strokeWidth="1.3" />
          <polygon points="56,48 112,24 112,88 56,112" fill="url(#tpCubeRight)" stroke="#4ad4f8" strokeOpacity="0.6" strokeWidth="1.3" />
          <circle cx="56" cy="70" r="7" fill="#e6fcff" />
          <path d="M44 88C44 81.5 49.4 77.5 56 77.5C62.6 77.5 68 81.5 68 88" stroke="#e6fcff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="38" cy="73" r="4.5" fill="#9ceeff" />
          <circle cx="74" cy="73" r="4.5" fill="#9ceeff" />
        </g>
      </svg>
    </div>
  )
}

function CtaGrowthIllustration() {
  return (
    <div className="tp-cta-graphic" aria-hidden="true">
      <svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="tpCtaBaseGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#14d8ff" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#14d8ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tpCtaBar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5feaff" />
            <stop offset="100%" stopColor="#0a60b0" />
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="108" rx="74" ry="20" fill="url(#tpCtaBaseGlow)" />
        <ellipse cx="90" cy="108" rx="64" ry="13" fill="#07224a" stroke="#42daff" strokeWidth="1.5" />
        <rect x="44" y="80" width="18" height="24" rx="4" fill="url(#tpCtaBar)" stroke="#8ff3ff" strokeWidth="1" />
        <rect x="68" y="66" width="18" height="38" rx="4" fill="url(#tpCtaBar)" stroke="#8ff3ff" strokeWidth="1" />
        <rect x="92" y="50" width="18" height="54" rx="4" fill="url(#tpCtaBar)" stroke="#8ff3ff" strokeWidth="1" />
        <rect x="116" y="34" width="18" height="70" rx="4" fill="url(#tpCtaBar)" stroke="#8ff3ff" strokeWidth="1" />
        <path
          d="M36 74C64 62 94 42 128 14M128 14H112M128 14V29"
          stroke="#9df7ff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export default function TeamPage() {
  const [expandedLeader, setExpandedLeader] = useState<string | null>(null)

  const toggleLeader = (name: string) => {
    setExpandedLeader((prev) => (prev === name ? null : name))
  }

  return (
    <div className="tp-page">
      {/* 1 & 2. Existing Header (via Layout) & Existing Hero Section */}
      <div className="tp-hero-shell">
        <PageHero
          label="OUR LEADERSHIP"
          title="The people behind what's next."
          description="Meet the team shaping PROLOERA's vision, technology and execution."
        />
        <div className="tp-hero-curve" aria-hidden="true" />
      </div>

      {/* 3. Our Team Title Divider */}
      <div className="tp-team-divider-wrap">
        <div className="container tp-team-divider">
          <span className="tp-divider-line" aria-hidden="true" />
          <div className="tp-team-pill">
            <UsersRound size={22} strokeWidth={2} aria-hidden="true" />
            <span>
              Our <em>Team</em>
            </span>
          </div>
          <span className="tp-divider-line" aria-hidden="true" />
        </div>
      </div>

      {/* 4. Leadership & Management Section */}
      <section
        className="tp-leadership-section"
        aria-labelledby="leadership-heading"
      >
        <div className="container">
          <div className="tp-leadership-head">
            <div className="tp-eyebrow-rule">
              <span aria-hidden="true" />
              <div className="eyebrow">OUR LEADERSHIP &amp; MANAGEMENT</div>
              <span aria-hidden="true" />
            </div>
            <h2 id="leadership-heading">
              Leadership &amp; <span>Management</span>
            </h2>
            <p>
              The strategic leadership driving PROLOERA&apos;s vision, growth
              and technology innovation.
            </p>
          </div>

          <div className="tp-leaders-grid">
            {leaders.map((leader, index) => {
              const isOpen = expandedLeader === leader.name
              const panelId = `leader-details-${index}`

              return (
                <article
                  className={`tp-leader-card${isOpen ? ' is-open' : ''}`}
                  key={leader.name}
                  onClick={() => toggleLeader(leader.name)}
                  onMouseLeave={() => {
                    if (isOpen) setExpandedLeader(null)
                  }}
                >
                  <div className="tp-leader-surface" aria-hidden="true">
                    <CardPortraitBackdrop uid={String(index)} />
                    <div className="tp-leader-streaks" />
                    <ProloeraWatermark />
                  </div>

                  <img
                    className={`tp-leader-cutout ${leader.photoClass}`}
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role}`}
                    loading="eager"
                    decoding="async"
                  />

                  <div className="tp-leader-content">
                    <h3>{leader.name}</h3>
                    <span className="tp-leader-badge">{leader.role}</span>
                    <p>{leader.description}</p>
                  </div>

                  <div
                    id={panelId}
                    className="tp-leader-overlay"
                  >
                    <div className="tp-overlay-head">
                      <h4>{leader.name}</h4>
                      <span className="tp-leader-badge">{leader.role}</span>
                    </div>

                    <div className="tp-overlay-block">
                      <span className="tp-overlay-label">Leadership Focus</span>
                      <p>{leader.description}</p>
                    </div>

                    <div className="tp-overlay-block">
                      <span className="tp-overlay-label">Profile Overview</span>
                      <p>{leader.intro}</p>
                    </div>

                    <div className="tp-overlay-block">
                      <span className="tp-overlay-label">Core Expertise</span>
                      <div className="tp-overlay-tags">
                        {leader.expertise.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className="tp-leader-footer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="tp-leader-actions">
                      {leader.linkedin ? (
                        <a
                          className="tp-social-btn"
                          href={leader.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${leader.name} LinkedIn profile`}
                          title="LinkedIn profile"
                        >
                          <LinkedInIcon />
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="tp-social-btn is-disabled"
                          disabled
                          aria-label={`${leader.name} LinkedIn profile unavailable`}
                          title="LinkedIn profile coming soon"
                        >
                          <LinkedInIcon />
                        </button>
                      )}

                      {leader.email ? (
                        <a
                          className="tp-social-btn"
                          href={`mailto:${leader.email}`}
                          aria-label={`Email ${leader.name}`}
                          title={`Email ${leader.name}`}
                        >
                          <Mail size={17} aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="tp-social-btn is-disabled"
                          disabled
                          aria-label={`${leader.name} email unavailable`}
                          title="Email coming soon"
                        >
                          <Mail size={17} aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      className="tp-card-info-btn"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      aria-label={
                        isOpen
                          ? `Hide additional profile details for ${leader.name}`
                          : `View additional profile details for ${leader.name}`
                      }
                      title={isOpen ? 'Close profile details' : 'Profile details'}
                      onClick={() => toggleLeader(leader.name)}
                    >
                      {isOpen ? (
                        <X size={16} aria-hidden="true" />
                      ) : (
                        <Info size={16} aria-hidden="true" />
                      )}
                      <span>{isOpen ? 'Close' : 'Profile'}</span>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          {/* 5. Leadership Focus Areas Strip */}
          <div className="tp-focus-strip" role="region" aria-label="Leadership Focus Areas">
            {focusAreas.map(({ icon: Icon, title, detail }) => (
              <div className="tp-focus-item" key={title}>
                <span className="tp-focus-icon" aria-hidden="true">
                  <Icon size={26} strokeWidth={1.75} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Core Team Section */}
      <section className="tp-core-section" aria-labelledby="core-team-heading">
        <div className="container tp-core-layout">
          <div className="tp-core-main">
            <div className="tp-core-head">
              <div className="eyebrow">OUR CORE TEAM</div>
              <h2 id="core-team-heading">
                The Core <span>Team</span>
              </h2>
              <p>
                A skilled and dedicated team responsible for operations, finance,
                marketing and business growth, ensuring PROLOERA&apos;s vision
                turns into real impact.
              </p>
            </div>

            <div className="tp-core-cards">
              {coreRoles.map(({ status, role, detail }) => (
                <article className="tp-core-card" key={role}>
                  <div className="tp-core-avatar" aria-hidden="true">
                    <UserRound size={26} strokeWidth={1.9} />
                  </div>
                  <h3>{status}</h3>
                  <span className="tp-core-badge">{role}</span>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="tp-core-aside" aria-hidden="true">
            <CoreTeamCubesIllustration />
          </aside>
        </div>
      </section>

      {/* 7. Our People Values */}
      <section
        className="tp-values-section"
        aria-labelledby="people-values-heading"
      >
        <div className="container">
          <div className="tp-values-head">
            <span aria-hidden="true" />
            <h2 id="people-values-heading" className="eyebrow tp-values-eyebrow">
              OUR PEOPLE VALUES
            </h2>
            <span aria-hidden="true" />
          </div>

          <div className="tp-values-grid">
            {peopleValues.map(({ icon: Icon, title, detail }) => (
              <article className="tp-value-item" key={title}>
                <span className="tp-value-icon" aria-hidden="true">
                  <Icon size={34} strokeWidth={1.65} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Let's Build Together CTA */}
      <section className="tp-cta-section" aria-labelledby="team-cta-heading">
        <div className="container">
          <div className="tp-cta-banner">
            <div className="tp-cta-visual">
              <CtaGrowthIllustration />
            </div>
            <div className="tp-cta-copy">
              <h2 id="team-cta-heading">
                Let&apos;s Build <em>Together</em>
              </h2>
              <p>
                Collaborate with our leadership and core team to explore
                opportunities, partnerships and solutions for your business.
              </p>
            </div>
            <Link to="/contact" className="btn btn-cyan tp-cta-btn">
              Get in Touch <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
