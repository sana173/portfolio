import { profile } from '../data/profile'

function Contact() {
  return (
    <section className="section container" id="contact">
      <p className="section-label">Contact</p>
      <h2 className="section-title">Let’s connect</h2>
      <p className="contact-text">
        Open to teaching, tutoring, and mentoring opportunities alongside my engineering studies.
        Reach out via phone, email, or LinkedIn.
      </p>
      <div className="contact-list">
        <div className="contact-row">
          <span className="contact-row-label">Phone</span>
          <a className="contact-row-value" href={`tel:${profile.phone}`}>
            {profile.phone}
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-row-label">Email</span>
          <a className="contact-row-value" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div className="contact-row">
          <span className="contact-row-label">LinkedIn</span>
          <a
            className="contact-row-value"
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {profile.linkedin}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
