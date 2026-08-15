import { experience } from '../data/profile'

function Experience() {
  return (
    <section className="section container" id="experience">
      <p className="section-label">Experience</p>
      <h2 className="section-title">Work &amp; teaching experience</h2>
      <div className="timeline">
        {experience.map((item) => (
          <div className="timeline-item" key={item.role}>
            <div className="timeline-header">
              <span className="timeline-role">{item.role}</span>
              <span className="timeline-period">{item.period}</span>
            </div>
            <p className="timeline-org">{item.org}</p>
            <ul className="timeline-points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
