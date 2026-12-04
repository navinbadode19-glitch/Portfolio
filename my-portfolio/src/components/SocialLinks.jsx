import { social } from '../data/portfolioData.js'
export default function SocialLinks() {
  return (
    <ul className="social">
      {social.map((s) => (
        <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} profile (opens in a new tab)`}>{s.label}</a></li>
      ))}
    </ul>
  )
}
