import { ChevronRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import { profile, projects } from '../data/profile'

export function Projects() {
  return (
    <div className="app">
      <h2 className="app-heading">Selected Work</h2>
      <div className="project-list">
        {projects.map((project) => (
          <article key={project.name} className="card project" style={{ ['--accent' as string]: project.accent }}>
            <div className="project-main">
              <h3>
                <span className="dot" /> {project.name} <span className="badge">LIVE</span>
              </h3>
              <p className="muted">{project.tagline}</p>
              <p>{project.summary}</p>
              <ul className="points">
                {project.points.map((point) => (
                  <li key={point}>
                    <ChevronRight size={13} />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="tags">
                {project.tech.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.live} target="_blank" rel="noreferrer">
                  <ExternalLink size={13} /> Live Demo
                </a>
                <a href={project.github} target="_blank" rel="noreferrer">
                  <GithubIcon size={13} /> Source
                </a>
              </div>
            </div>
            <div className="project-stats">
              {project.stats.map((stat) => (
                <div key={stat.label} className="stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <a className="btn-ghost center" href={profile.links.github} target="_blank" rel="noreferrer">
        <GithubIcon size={14} /> View all projects on GitHub
      </a>
    </div>
  )
}
