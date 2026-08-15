import { education } from '../data/profile'

function Education() {
  return (
    <section className="section container" id="education">
      <p className="section-label">Education</p>
      <h2 className="section-title">Academic background</h2>
      {education.map((item) => (
        <div className="edu-card" key={item.degree}>
          <p className="edu-degree">{item.degree}</p>
          <p className="edu-institution">{item.institution}</p>
          <p className="edu-period">{item.period}</p>
        </div>
      ))}
    </section>
  )
}

export default Education
