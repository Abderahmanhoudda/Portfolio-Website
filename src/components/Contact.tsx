import { PROFILE } from '../data/site'
import { IconArrow, IconGithub, IconLinkedIn } from './Icons'

export default function Contact() {
  return (
    <section className="section section-anchor" id="contact" aria-labelledby="contact-title">
      <div className="container contact-panel">
        <div className="section-heading">
          <h2 id="contact-title">Let's connect.</h2>
          <p className="section-subtitle">
            Reach out directly on GitHub or LinkedIn. No contact form is used because no submission endpoint is configured.
          </p>
        </div>
        <div className="contact-links">
          <a
            className="contact-card"
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
          >
            <IconGithub size={22} />
            <span><strong>GitHub</strong><small>{PROFILE.github}</small></span>
            <span className="sr-only">GitHub profile (opens in a new tab)</span>
            <IconArrow size={18} />
          </a>
          <a
            className="contact-card"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <IconLinkedIn size={22} />
            <span><strong>LinkedIn</strong><small>{PROFILE.linkedin}</small></span>
            <span className="sr-only">LinkedIn profile (opens in a new tab)</span>
            <IconArrow size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}
