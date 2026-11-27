import { ExternalLink, FileText, GraduationCap, Mail, MapPin, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { education, profile, ratings } from '../data/profile'
import type { AppId } from '../os/apps'

export function About({ onOpen }: { onOpen: (id: AppId) => void }) {
  const links = [
    { label: 'GitHub', href: profile.links.github, icon: <GithubIcon size={15} /> },
    { label: 'LinkedIn', href: profile.links.linkedin, icon: <LinkedinIcon size={15} /> },
    { label: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={15} /> },
    { label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: <Phone size={15} /> },
  ]

  return (
    <div className="app about">
      <div className="about-head">
        <div className="avatar">{profile.initials}</div>
        <div>
          <h1 className="display">{profile.name}</h1>
          <p className="about-title">{profile.title}</p>
          <p className="about-meta">
            <MapPin size={12} /> {profile.location}
            <span className="status-dot" /> {profile.available}
          </p>
        </div>
      </div>

      <p className="about-bio">{profile.bio}</p>

      <div className="about-grid">
        <div className="about-col">
          <div className="card">
            <p className="card-label">Education</p>
            <div className="edu">
              <span className="edu-icon">
                <GraduationCap size={20} />
              </span>
              <div>
                <strong>{education.school}</strong>
                <p>{education.degree}</p>
                <p className="muted">
                  {education.period} · CGPA {education.cgpa}
                </p>
              </div>
            </div>
          </div>
          <button className="btn-resume" onClick={() => onOpen('resume')}>
            <FileText size={14} /> View Resume
          </button>
          <div className="mini-ratings">
            {ratings.map((r) => (
              <a key={r.platform} href={r.url} target="_blank" rel="noreferrer" style={{ color: r.color }}>
                <strong>{r.rating}</strong>
                <span>{r.platform}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="about-col">
          {links.map((link) => (
            <a key={link.label} className="link-row" href={link.href} target="_blank" rel="noreferrer">
              {link.icon}
              <span>{link.label}</span>
              <ExternalLink size={12} className="muted" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
