import { profile } from '../data/profile'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          © {year} {profile.name}
        </p>
        <p>Built with React</p>
      </div>
    </footer>
  )
}

export default Footer
