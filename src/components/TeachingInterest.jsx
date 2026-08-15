import { teachingInterests } from '../data/profile'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

function TeachingInterest() {
  return (
    <Reveal as="section" className="section container" id="teaching">
      <SectionLabel index="02">Teaching Interest</SectionLabel>
      <h2 className="section-title">Passion for teaching &amp; mentoring</h2>
      <ul className="list-plain">
        {teachingInterests.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Reveal>
  )
}

export default TeachingInterest
