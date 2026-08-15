import { education } from '../data/profile'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

function Education() {
  return (
    <Reveal as="section" className="section container" id="education">
      <SectionLabel index="05">Education</SectionLabel>
      <h2 className="section-title">Academic background</h2>
      {education.map((item) => (
        <div className="edu-card" key={item.degree}>
          <p className="edu-degree">{item.degree}</p>
          <p className="edu-institution">{item.institution}</p>
          <p className="edu-period">{item.period}</p>
        </div>
      ))}
    </Reveal>
  )
}

export default Education
