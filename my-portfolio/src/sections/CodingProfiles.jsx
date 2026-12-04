import { social, achievements } from '../data/portfolioData.js'
export default function CodingProfiles() {
  const gh = social[1], lc = social[2]
  return (
    <section id="coding" className="section" aria-labelledby="code-t">
      <div className="wrap narrow">
        <h2 id="code-t">Coding profiles</h2>
        <ul>{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
        <div className="actions">
          <a className="btn" href={lc.url} target="_blank" rel="noopener noreferrer">View coding profile (LeetCode)</a>
          <a className="btn ghost" href={gh.url} target="_blank" rel="noopener noreferrer">GitHub repositories</a>
        </div>
      </div>
    </section>
  )
}
