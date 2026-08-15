import { objective } from '../data/profile'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'

function About() {
  return (
    <Reveal as="section" className="section container" id="about">
      <SectionLabel index="01">About</SectionLabel>
      <h2 className="section-title">Summary</h2>
      <p className="about-text">{objective}</p>
    </Reveal>
  )
}

export default About
