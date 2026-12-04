import { profile, modelCard } from '../data/portfolioData.js'
import SocialLinks from '../components/SocialLinks.jsx'
export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div>
          <p className="muted">{profile.name}</p>
          <h1 id="hero-title">{profile.headline}</h1>
          <p className="lead">{profile.intro}</p>
          <div className="actions">
            <a className="btn" href="#projects">View my work</a>
            <a className="btn ghost" href={profile.resume} download="Navin_Badode_Resume.pdf">Download resume</a>
          </div>
          <SocialLinks />
        </div>
        <aside className="readout" aria-label="AgriGuard model summary">
          <p className="readout-title">AgriGuard, the model behind it</p>
          <dl>{modelCard.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </aside>
      </div>
    </section>
  )
}
