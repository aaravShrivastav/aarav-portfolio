import { ExternalLink, HeartHandshake } from 'lucide-react'
import { ratings, responsibility } from '../data/profile'

const MAX_RATING = 2400

export function Achievements() {
  return (
    <div className="app">
      <h2 className="app-heading">Competitive Programming</h2>
      <div className="rating-grid">
        {ratings.map((r) => (
          <a
            key={r.platform}
            className="card rating"
            href={r.url}
            target="_blank"
            rel="noreferrer"
            style={{ ['--accent' as string]: r.color }}
          >
            <div className="rating-head">
              <span>
                <span className="dot" /> {r.platform}
              </span>
              <ExternalLink size={12} className="muted" />
            </div>
            <strong className="rating-value">{r.rating}</strong>
            <span className="rating-title">{r.title}</span>
            <div className="rating-bar">
              <div style={{ width: `${Math.min(100, (r.rating / MAX_RATING) * 100)}%` }} />
            </div>
            <span className="muted small">{r.note}</span>
          </a>
        ))}
      </div>
      <h2 className="app-heading">Beyond Code</h2>
      <div className="card beyond">
        <HeartHandshake size={20} />
        <div>
          <strong>{responsibility.name}</strong>
          <p className="muted">{responsibility.text}</p>
        </div>
      </div>
    </div>
  )
}
