import { useState } from 'react'
import { projects } from '../data/portfolioData.js'
import ProjectModal from '../components/ProjectModal.jsx'
export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <section id="projects" className="section" data-accent="lime" aria-labelledby="proj-t">
      <div className="wrap">
        <h2 id="proj-t">Projects</h2>
        <div className="proj-list">
          {projects.map((p, i) => (
            <article key={p.id} className={i === 0 ? 'proj feature' : 'proj'}>
              <p className="metric">{p.metric}</p>
              <h3>{p.title}</h3>
              <p className="muted">{p.subtitle}</p>
              <p>{p.summary}</p>
              <ul className="chips">{p.stack.slice(0, 6).map((t) => <li key={t}>{t}</li>)}</ul>
              <button className="btn small" onClick={() => setSelected(p)} aria-haspopup="dialog">Read the details</button>
            </article>
          ))}
        </div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
