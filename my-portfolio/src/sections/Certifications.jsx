import { certifications } from '../data/portfolioData.js'
export default function Certifications() {
  return (
    <section id="certifications" className="section" data-accent="coral" aria-labelledby="cert-t">
      <div className="wrap">
        <h2 id="cert-t">Certifications</h2>
        <div className="cert-grid">
          {certifications.map((c) => (
            <article key={c.driveUrl} className="cert">
              <p className="muted">{c.category}</p>
              <h3>{c.title}</h3>
              <p className="muted">{c.issuer}{c.year ? `, ${c.year}` : ''}</p>
              <a className="btn small ghost" href={c.driveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${c.title} (opens in a new tab)`}>View certificate</a>
            </article>
          ))}
        </div>
        <p className="muted note">If a certificate does not open, its Drive sharing setting must be "Anyone with the link".</p>
      </div>
    </section>
  )
}
