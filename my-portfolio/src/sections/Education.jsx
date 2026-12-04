import { education as e } from '../data/portfolioData.js'
export default function Education() {
  return (
    <section id="education" className="section" data-accent="blue" aria-labelledby="edu-t">
      <div className="wrap narrow">
        <h2 id="edu-t">Education</h2>
        <div className="edu">
          <h3>{e.degree}</h3>
          <p>{e.college}</p>
          <p className="muted">Graduation: {e.graduation} · CGPA: {e.cgpa}</p>
        </div>
      </div>
    </section>
  )
}
