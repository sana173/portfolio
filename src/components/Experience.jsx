import { experience } from '../data/profile'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

function Experience() {
  return (
    <Reveal as="section" className="section container" id="experience">
      <SectionLabel index="04">Experience</SectionLabel>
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
    </Reveal>
  )
}

export default Experience
