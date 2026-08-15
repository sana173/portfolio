import { objective } from '../data/profile'

function About() {
  return (
    <section className="section container" id="about">
      <p className="section-label">About</p>
      <h2 className="section-title">Summary</h2>
      <p className="about-text">{objective}</p>
    </section>
  )
}

export default About
