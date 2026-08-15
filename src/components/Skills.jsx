import { skillGroups } from '../data/profile'

function Skills() {
  return (
    <section className="section container" id="skills">
      <p className="section-label">Skills</p>
      <h2 className="section-title">What I bring</h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <p className="skill-group-label">{group.label}</p>
            <div className="tag-list">
              {group.items.map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
