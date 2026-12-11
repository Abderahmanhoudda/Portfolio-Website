import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'
import { PROFILE, PROJECTS } from './data/site'

describe('Portfolio app', () => {
  it('renders the hero with honest profile information and featured artifact switcher', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: PROFILE.name })).toBeInTheDocument()
    expect(screen.getAllByText(PROFILE.role).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: /View Projects/ })).toHaveAttribute('href', '#projects')
    expect(screen.getByRole('link', { name: 'Contact Me' })).toHaveAttribute('href', '#contact')

    const showcaseTabs = screen.getByRole('tablist', { name: 'Featured built projects' })
    const mlTab = within(showcaseTabs).getByRole('tab', { name: 'ML Insights' })
    await user.click(mlTab)
    expect(mlTab).toHaveAttribute('aria-selected', 'true')
  })

  it('renders all five navigation links and social links', () => {
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Primary navigation' })

    for (const label of ['Home', 'About', 'Skills', 'Projects', 'Contact']) {
      expect(within(nav).getByRole('link', { name: label })).toBeInTheDocument()
    }

    const githubLinks = screen.getAllByRole('link', { name: /GitHub profile \(opens in a new tab\)/ })
    const linkedinLinks = screen.getAllByRole('link', { name: /LinkedIn profile \(opens in a new tab\)/ })
    expect(githubLinks.length).toBeGreaterThan(0)
    expect(linkedinLinks.length).toBeGreaterThan(0)
    githubLinks.forEach((link) => expect(link).toHaveAttribute('href', PROFILE.github))
    linkedinLinks.forEach((link) => expect(link).toHaveAttribute('href', PROFILE.linkedin))
  })

  it('renders four project cards, filters by category, and opens preview dialog', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getAllByRole('heading', { level: 3, name: 'TaskFlow' })).toHaveLength(1)
    expect(screen.getAllByText('Published')).toHaveLength(3)
    expect(screen.getByText('Local MVP')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View repository — ShopSphere on GitHub/ })).toHaveAttribute('href', PROJECTS[1].github ?? '')
    expect(screen.getByRole('link', { name: /View repository — ML Insights on GitHub/ })).toHaveAttribute('href', PROJECTS[3].github ?? '')
    expect(screen.queryByRole('link', { name: /SmartCV AI on GitHub/ })).not.toBeInTheDocument()
    expect(screen.getByText(/Local project — repository not public yet/)).toBeInTheDocument()
    expect(screen.getByText(/Checkout is a demo; no real payments are processed/)).toBeInTheDocument()

    const filterTabs = screen.getByRole('tablist', { name: 'Filter projects by category' })
    await user.click(within(filterTabs).getByRole('tab', { name: /AI & ML/ }))
    expect(screen.queryByRole('heading', { level: 3, name: 'TaskFlow' })).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'SmartCV AI' })).toBeInTheDocument()

    await user.click(within(filterTabs).getByRole('tab', { name: /All/ }))
    await user.click(screen.getByRole('button', { name: 'Inspect TaskFlow screenshot preview' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Close project preview' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('organises skills without proficiency percentages', () => {
    render(<App />)

    for (const title of ['Frontend', 'Backend', 'Databases', 'AI & Machine Learning', 'Tools & Workflow']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    }
    expect(screen.queryByText(/\b\d{1,3}%\b/)).not.toBeInTheDocument()
  })

  it('toggles the mobile navigation with accessible state', async () => {
    const user = userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button', { name: 'Open navigation menu' })

    expect(button).toHaveAttribute('aria-expanded', 'false')
    await user.click(button)
    expect(screen.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
  })

  it('shows the learning journey and contact links without a form', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'A path built through implementation.' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: "Let's connect." })).toBeInTheDocument()
    expect(screen.queryByRole('form')).not.toBeInTheDocument()
    expect(screen.getByText(/No contact form is used/)).toBeInTheDocument()
  })
})
