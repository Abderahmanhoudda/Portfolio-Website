import { NAV_ITEMS, PROFILE } from '../data/site'
import { IconGithub, IconLinkedIn } from './Icons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <a className="brand" href="#home">
            <span className="brand-mark" aria-hidden="true">AH</span>
            <span className="brand-text">{PROFILE.name}</span>
          </a>
          <p className="footer-role">{PROFILE.role}</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2>Explore</h2>
          <ul>
            {NAV_ITEMS.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2>Elsewhere</h2>
          <ul>
            <li>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub profile (opens in a new tab)">
                <IconGithub size={15} /> GitHub
              </a>
            </li>
            <li>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile (opens in a new tab)">
                <IconLinkedIn size={15} /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {CURRENT_YEAR} {PROFILE.name}</span>
        <span>Built with React and TypeScript.</span>
      </div>
    </footer>
  )
}
