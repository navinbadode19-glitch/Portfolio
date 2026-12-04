import { profile } from '../data/portfolioData.js'
import { NAV } from './Navbar.jsx'
import SocialLinks from './SocialLinks.jsx'
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot">
        <div><strong>{profile.name}</strong><p className="muted">AI/ML and software projects, built to be understood.</p></div>
        <nav aria-label="Footer">{NAV.slice(1, 6).map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
        <div><SocialLinks /><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
      </div>
      <p className="wrap muted copy">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}
