import { skillGroups } from '../data/profile'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

function Skills() {
  return (
    <Reveal as="section" className="section container" id="skills">
      <SectionLabel index="03">Skills</SectionLabel>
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
    </Reveal>
  )
}

export default Skills
