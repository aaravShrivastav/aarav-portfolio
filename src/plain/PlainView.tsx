import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  HeartHandshake,
  Layers,
  MapPin,
  Monitor,
  Send,
  Trophy,
  Wrench,
} from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import { ContactForm } from '../apps/Contact'
import { contactLinks } from '../data/contactLinks'
import { education, experience, heroStats, profile, projects, ratings, responsibility, skills } from '../data/profile'

const YEAR = new Date().getFullYear()

const NAV = ['about', 'experience', 'projects', 'skills', 'contact'] as const
const ROLES = ['Full-Stack Developer', 'Competitive Programmer', 'React + TypeScript Engineer', 'FastAPI Backend Dev']
const SKILL_ICONS: Record<string, ReactNode> = {
  Languages: <Code2 size={14} />,
  Frontend: <Layers size={14} />,
  Backend: <Cpu size={14} />,
  'Databases & Cloud': <Database size={14} />,
  Tools: <Wrench size={14} />,
}
const SKILL_COLORS = ['#a78bfa', '#f472b6', '#22d3ee', '#34d399', '#fbbf24']

function useActiveSection() {
  const [active, setActive] = useState<string>('about')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function useTypedRole() {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = ROLES[index]
    if (!deleting && text === word) {
      const t = window.setTimeout(() => setDeleting(true), 1600)
      return () => window.clearTimeout(t)
    }
    if (deleting && text === '') {
      const t = window.setTimeout(() => {
        setDeleting(false)
        setIndex((i) => (i + 1) % ROLES.length)
      }, 250)
      return () => window.clearTimeout(t)
    }
    const t = window.setTimeout(
      () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      deleting ? 35 : 70,
    )
    return () => window.clearTimeout(t)
  }, [text, index, deleting])

  return text
}

function SectionHeader({ icon, badge, title, text }: { icon: ReactNode; badge: string; title: string; text: string }) {
  return (
    <header className="p-section-head reveal">
      <span className="p-badge">
        {icon} {badge}
      </span>
      <h2 className="p-title">{title}</h2>
      <p className="p-sub">{text}</p>
    </header>
  )
}

export function PlainView({ onDesktop }: { onDesktop: () => void }) {
  const active = useActiveSection()
  const role = useTypedRole()
  const [firstName, ...rest] = profile.name.split(' ')
  useReveal()

  return (
    <div className="plain">
      <nav className="p-nav">
        <div className="p-container p-nav-inner">
          <a href="#about" className="p-logo">
            {profile.initials}
          </a>
          <div className="p-nav-links">
            {NAV.map((id) => (
              <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''}>
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            ))}
            <a className="p-btn p-btn-sm" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
          </div>
        </div>
      </nav>

      <main>
        <section id="about" className="p-hero p-container">
          <div className="p-hero-text reveal">
            <span className="p-badge p-badge-green">
              <span className="pulse" /> {profile.available}
            </span>
            <h1 className="p-hero-title">
              Hi, I'm
              <br />
              <span className="gradient-text">{firstName}</span>
              <br />
              {rest.join(' ')}
            </h1>
            <p className="p-role">
              &lt;/&gt; {role}
              <span className="caret" />
            </p>
            <p className="p-hero-bio">{profile.bio}</p>
            <div className="p-hero-actions">
              <a className="p-btn" href="#projects">
                View My Work <ArrowDown size={15} />
              </a>
              <a className="p-btn-outline" href="#contact">
                Let's Talk
              </a>
              <a className="p-icon-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon size={17} />
              </a>
            </div>
            <p className="p-location">
              <MapPin size={13} /> {profile.location}
            </p>
          </div>

          <div className="p-code reveal" aria-hidden="true">
            <div className="p-code-bar">
              <span />
              <span />
              <span />
              <em>aarav.ts</em>
            </div>
            <pre>
              <span className="k">const</span> <span className="v">aarav</span> = {'{'}
              {'\n'}  role: <span className="s">'Full-Stack Developer'</span>,
              {'\n'}  education: <span className="s">'B.Tech IT @ IIIT Allahabad'</span>,
              {'\n'}  stack: [<span className="s">'React'</span>, <span className="s">'TS'</span>, <span className="s">'Node'</span>,{' '}
              <span className="s">'FastAPI'</span>],
              {'\n'}  leetcode: <span className="n">2120</span>, <span className="c">// Knight · top 1.37%</span>
              {'\n'}  codeforces: <span className="n">1762</span>, <span className="c">// Expert</span>
              {'\n'}  openTo: <span className="s">'SDE roles'</span>,
              {'\n'}
              {'}'}
            </pre>
          </div>

          <div className="p-stats reveal">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <strong className="gradient-text">{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="p-section p-container">
          <SectionHeader
            icon={<Briefcase size={13} />}
            badge="Work History"
            title="Experience"
            text="Building production features across full-stack web development and enterprise IT systems."
          />
          <div className="p-timeline">
            {experience.map((job) => (
              <article key={job.company} className="p-job reveal" style={{ ['--accent' as string]: job.color }}>
                <span className="p-job-dot" />
                <div className="p-card">
                  <div className="p-job-head">
                    <div>
                      <h3>
                        {job.company} <span className="p-chip">{job.badge}</span>
                      </h3>
                      <p className="p-muted">{job.role}</p>
                    </div>
                    <div className="p-job-meta">
                      <span>{job.period}</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <p className="p-job-summary">{job.summary}</p>
                  <ul className="p-points">
                    {job.points.map((point) => (
                      <li key={point}>
                        <ChevronRight size={14} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="p-tags">
                    {job.tags.map((tag) => (
                      <span key={tag} className="p-tag">
                        {tag}
                      </span>
                    ))}
                    {job.certificate && (
                      <a className="p-tag p-tag-link" href={job.certificate} target="_blank" rel="noreferrer">
                        <Award size={12} /> Certificate
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="p-section p-container">
          <SectionHeader
            icon={<Code2 size={13} />}
            badge="Selected Work"
            title="Projects"
            text="Real-time, full-stack products — from collaborative interview rooms to social language learning."
          />
          <div className="p-projects">
            {projects.map((project) => (
              <article key={project.name} className="p-card p-project reveal" style={{ ['--accent' as string]: project.accent }}>
                <div className="p-project-main">
                  <h3>
                    <span className="p-dot" /> {project.name} <span className="p-chip">LIVE</span>
                  </h3>
                  <p className="p-muted">{project.tagline}</p>
                  <p className="p-project-summary">{project.summary}</p>
                  <ul className="p-points">
                    {project.points.map((point) => (
                      <li key={point}>
                        <ChevronRight size={14} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="p-tags">
                    {project.tech.map((tech) => (
                      <span key={tech} className="p-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="p-project-links">
                    <a href={project.live} target="_blank" rel="noreferrer">
                      <ExternalLink size={14} /> Live Demo →
                    </a>
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <GithubIcon size={14} /> Source
                    </a>
                  </div>
                </div>
                <div className="p-project-stats">
                  {project.stats.map((stat) => (
                    <div key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="p-center">
            <a className="p-btn-outline" href={profile.links.github} target="_blank" rel="noreferrer">
              <GithubIcon size={15} /> View All Projects on GitHub
            </a>
          </div>
        </section>

        <section id="skills" className="p-section p-container">
          <SectionHeader
            icon={<Cpu size={13} />}
            badge="Technical Stack"
            title="Skills"
            text="A toolkit built across internships, academic coursework and independent projects."
          />
          <div className="p-skill-grid">
            {skills.map((group, i) => (
              <div key={group.group} className="p-card reveal" style={{ ['--accent' as string]: SKILL_COLORS[i] }}>
                <p className="p-card-label">
                  {SKILL_ICONS[group.group]} {group.group}
                </p>
                <div className="p-tags">
                  {group.items.map((item) => (
                    <span key={item} className="p-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="p-card reveal" style={{ ['--accent' as string]: '#60a5fa' }}>
              <p className="p-card-label">
                <GraduationCap size={14} /> Education
              </p>
              <div className="p-edu">
                <strong>{education.school}</strong>
                <span>{education.degree}</span>
                <span className="p-muted">
                  {education.period} · CGPA {education.cgpa}
                </span>
              </div>
              <p className="p-card-label p-mt">
                <BookOpen size={14} /> Core Concepts
              </p>
              <div className="p-tags">
                {education.coursework.map((item) => (
                  <span key={item} className="p-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-subhead reveal">
            <span className="p-badge p-badge-green">
              <Trophy size={13} /> Competitive Programming
            </span>
            <p className="p-sub">Active profiles where I solve algorithmic problems and compete in rated contests.</p>
          </div>
          <div className="p-ratings">
            {ratings.map((r) => (
              <a
                key={r.platform}
                className="p-card p-rating reveal"
                href={r.url}
                target="_blank"
                rel="noreferrer"
                style={{ ['--accent' as string]: r.color }}
              >
                <div className="p-rating-head">
                  <span>
                    <span className="p-dot" /> {r.platform}
                  </span>
                  <ExternalLink size={13} />
                </div>
                <strong>{r.rating}</strong>
                <span className="p-rating-title">{r.title}</span>
                <div className="p-rating-bar">
                  <div style={{ width: `${Math.min(100, (r.rating / 2400) * 100)}%` }} />
                </div>
                <span className="p-muted">{r.note}</span>
              </a>
            ))}
          </div>
          <div className="p-card p-beyond reveal">
            <HeartHandshake size={20} />
            <div>
              <strong>{responsibility.name}</strong>
              <span className="p-muted"> — {responsibility.text}</span>
            </div>
          </div>
        </section>

        <section id="contact" className="p-section p-container">
          <SectionHeader
            icon={<Send size={13} />}
            badge="Get In Touch"
            title="Contact Me"
            text="Open to full-time opportunities and interesting collaborations. Let's connect!"
          />
          <div className="p-contact">
            <div className="p-contact-list">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  className="p-card p-contact-card reveal"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ ['--accent' as string]: link.color }}
                >
                  <span className="p-contact-icon">{link.icon}</span>
                  <span className="p-contact-text">
                    <small>{link.label}</small>
                    {link.value}
                  </span>
                  <span className="p-chip">{link.note}</span>
                </a>
              ))}
            </div>
            <div className="p-card reveal">
              <h3 className="p-form-title">Send a message</h3>
              <p className="p-muted">Tell me about the role or project — it opens your email app with everything filled in.</p>
              {profile.calendly ? (
                <iframe className="p-calendly" src={profile.calendly} title="Schedule a meeting" />
              ) : (
                <ContactForm />
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="p-footer">
        <div className="p-container">
          <span>
            © {YEAR} {profile.name} · Built with React + TypeScript
          </span>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
            <FileText size={13} /> Resume
          </a>
        </div>
      </footer>

      <button className="view-toggle" onClick={onDesktop}>
        <Monitor size={16} /> Try OS View <ArrowRight size={15} />
      </button>
    </div>
  )
}
