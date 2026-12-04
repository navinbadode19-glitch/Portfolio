import { useEffect, useRef } from 'react'
import { social } from '../data/portfolioData.js'

export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => { const d = ref.current; if (project && d && !d.open) d.showModal() }, [project])
  if (!project) return null
  const gh = project.github || social[1].url
  return (
    <dialog ref={ref} className="modal" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="pm-title">
      <div className="modal-body">
        <button className="btn small ghost close" onClick={() => ref.current.close()}>Close</button>
        <h3 id="pm-title">{project.title}</h3>
        <p className="muted">{project.subtitle}</p>
        <h4>Problem</h4><p>{project.problem}</p>
        <h4>Solution</h4><p>{project.solution}</p>
        <h4>How it flows</h4>
        <ol className="flow">{project.workflow.map((s) => <li key={s}>{s}</li>)}</ol>
        <h4>Implementation notes</h4>
        <ul>{project.details.map((d) => <li key={d}>{d}</li>)}</ul>
        <h4>What I built</h4>
        <ul>{project.contributions.map((d) => <li key={d}>{d}</li>)}</ul>
        <h4>Tech stack</h4>
        <ul className="chips">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="actions">
          <a className="btn" href={gh} target="_blank" rel="noopener noreferrer">{project.github ? 'View repository' : 'GitHub profile'}</a>
          <a className="btn ghost" href={project.screenshots} target="_blank" rel="noopener noreferrer">View screenshots</a>
          {project.liveDemo && <a className="btn ghost" href={project.liveDemo} target="_blank" rel="noopener noreferrer">Live demo</a>}
        </div>
      </div>
    </dialog>
  )
}
