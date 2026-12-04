import { skills } from '../data/portfolioData.js'
export default function Skills() {
  return (
    <section id="skills" className="section" data-accent="teal" aria-labelledby="skills-t">
      <div className="wrap">
        <h2 id="skills-t">Skills</h2>
        <p className="muted">Everything listed here appears in my resume or projects.</p>
        <div className="skill-grid">
          {skills.map((g) => (
            <div key={g.group} className="skill-group">
              <h3>{g.group}</h3>
              <ul className="chips">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
