import { profile } from '../data/profile'
import Reveal from './Reveal'
import SectionLabel from './SectionLabel'
import { PhoneIcon, MailIcon, LinkedinIcon, ArrowUpRightIcon } from './Icons'

const rows = [
  {
    key: 'phone',
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone}`,
    icon: PhoneIcon,
  },
  {
    key: 'email',
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: MailIcon,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: profile.linkedin,
    href: profile.linkedinUrl,
    icon: LinkedinIcon,
    external: true,
  },
]

function Contact() {
  return (
    <Reveal as="section" className="section container" id="contact">
      <SectionLabel index="07">Contact</SectionLabel>
      <h2 className="section-title">Let’s connect</h2>
      <p className="contact-text">
        Open to teaching, tutoring, and mentoring opportunities alongside my engineering studies.
        Reach out via phone, email, or LinkedIn.
      </p>
      <div className="contact-list">
        {rows.map(({ key, label, value, href, icon: Icon, external }) => (
          <a
            className="contact-row"
            key={key}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className="contact-row-icon">
              <Icon />
            </span>
            <span className="contact-row-body">
              <span className="contact-row-label">{label}</span>
              <span className="contact-row-value">{value}</span>
            </span>
            <span className="contact-row-arrow">
              <ArrowUpRightIcon />
            </span>
          </a>
        ))}
      </div>
    </Reveal>
  )
}

export default Contact
