import { profile } from '../data/portfolioData.js'
export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-t">
      <div className="wrap narrow">
        <h2 id="about-t">About me</h2>
        {profile.about.map((p) => <p key={p}>{p}</p>)}
        <ul className="chips">{profile.interests.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
    </section>
  )
}
