import { profile, objective } from '../data/profile'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <p className="hero-eyebrow">{profile.tagline}</p>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-intro">{objective}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#contact">
            Get in touch
          </a>
          <a className="btn btn-secondary" href="#experience">
            View experience
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
