import { useEffect, useState } from 'react'
import { profile } from '../data/portfolioData.js'

export const NAV = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['coding', 'Coding'], ['certifications', 'Certifications'], ['education', 'Education'], ['contact', 'Contact']]
const IDS = NAV.map(([id]) => id)

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [ids])
  return active
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(IDS)
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#home" className="logo" aria-label="Home">{profile.initials}</a>
        <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="menu" className={open ? 'menu open' : 'menu'} aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="btn small" href={profile.resume} download="Navin_Badode_Resume.pdf">Resume</a>
        </nav>
      </div>
    </header>
  )
}
