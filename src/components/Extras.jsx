import { extracurricular, languages } from '../data/profile'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

function Extras() {
  return (
    <Reveal as="section" className="section container" id="extras">
      <SectionLabel index="06">Beyond the Classroom</SectionLabel>
      <h2 className="section-title">Extracurricular &amp; languages</h2>
      <div className="extra-grid">
        <div>
          <p className="skill-group-label">Extracurricular Activities</p>
          <div className="tag-list">
            {extracurricular.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="skill-group-label">Languages Known</p>
          <div className="tag-list">
            {languages.map((item) => (
              <span className="tag" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default Extras
