import { useEffect, useState } from 'react'
import { NAV_ITEMS, PROFILE } from '../data/site'
import { IconClose, IconGithub, IconLinkedIn, IconMenu } from './Icons'

type SectionId = (typeof NAV_ITEMS)[number]['id']

export default function Header() {
  const [active, setActive] = useState<SectionId>('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (node): node is HTMLElement => Boolean(node)
    )
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id as SectionId)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5] }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const navLinks = (
    <ul className="nav-list">
      {NAV_ITEMS.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="nav-link"
            aria-current={active === item.id ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container header-inner">
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true">AH</span>
          <span className="brand-text">Abde-Rahman</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navLinks}
        </nav>

        <div className="header-social">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <IconGithub size={19} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <IconLinkedIn size={19} />
          </a>
        </div>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <IconClose size={21} /> : <IconMenu size={21} />}
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav${open ? ' mobile-nav--open' : ''}`}
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {navLinks}
      </nav>
    </header>
  )
}
