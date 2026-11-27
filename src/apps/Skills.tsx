import { education, skills } from '../data/profile'

export function Skills() {
  return (
    <div className="app">
      <h2 className="app-heading">Technical Stack</h2>
      <div className="skill-grid">
        {skills.map((group) => (
          <div key={group.group} className="card">
            <p className="card-label">{group.group}</p>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="card">
          <p className="card-label">Core Concepts</p>
          <div className="tags">
            {education.coursework.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
