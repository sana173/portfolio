import { navLinks } from '../data/profile'

function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <a href="#top" className="brand">
          Sana<span>.</span>
        </a>
        <nav className="nav-links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header
