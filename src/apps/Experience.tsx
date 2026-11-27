import { Award, ChevronRight, MapPin } from 'lucide-react'
import { experience } from '../data/profile'

export function Experience() {
  return (
    <div className="app">
      <h2 className="app-heading">Work History</h2>
      <div className="timeline">
        {experience.map((job) => (
          <article key={job.company} className="timeline-item" style={{ ['--accent' as string]: job.color }}>
            <span className="timeline-dot" />
            <div className="card">
              <div className="job-head">
                <div>
                  <h3>
                    {job.company} <span className="badge">{job.badge}</span>
                  </h3>
                  <p className="muted">{job.role}</p>
                </div>
                <div className="job-meta">
                  <span>{job.period}</span>
                  <span>
                    <MapPin size={11} /> {job.location}
                  </span>
                </div>
              </div>
              <ul className="points">
                {job.points.map((point) => (
                  <li key={point}>
                    <ChevronRight size={13} />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="tags">
                {job.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
                {job.certificate && (
                  <a className="tag tag-link" href={job.certificate} target="_blank" rel="noreferrer">
                    <Award size={11} /> Certificate
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
