import { extracurricular, languages } from '../data/profile'

function Extras() {
  return (
    <section className="section container" id="extras">
      <p className="section-label">Beyond the Classroom</p>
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
    </section>
  )
}

export default Extras
