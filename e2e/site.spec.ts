import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const specDir = path.dirname(fileURLToPath(import.meta.url))
const shotDir = path.resolve(specDir, '../screenshots')
fs.mkdirSync(shotDir, { recursive: true })

const errors: string[] = []

test.beforeEach(({ page }) => {
  errors.length = 0
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
})

async function capture(page: Page, name: string) {
  const images = page.locator('img')
  for (let index = 0; index < (await images.count()); index += 1) {
    await images.nth(index).scrollIntoViewIfNeeded()
    await page.waitForTimeout(250)
  }
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      img.setAttribute('loading', 'eager')
    })
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (document.fonts?.ready) await document.fonts.ready
  })
  await page.waitForFunction(
    () => Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0),
    null,
    { timeout: 15000 }
  )
  await page.waitForTimeout(300)
  await page.screenshot({ path: path.join(shotDir, name), fullPage: true })
}

test('homepage renders accurate content and no console errors', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Abde-Rahman Houdda')
  await expect(page.getByRole('heading', { name: 'Four projects, built end to end.' })).toBeVisible()
  await expect(page.locator('.project-card')).toHaveCount(4)
  await expect(page.getByText('Local MVP', { exact: true })).toBeVisible()
  await page.getByRole('tablist', { name: 'Filter projects by category' }).getByRole('tab', { name: /Full-Stack/ }).click()
  await expect(page.locator('.project-card')).toHaveCount(2)
  await page.getByRole('tablist', { name: 'Filter projects by category' }).getByRole('tab', { name: /All/ }).click()
  await expect(page.locator('.project-card')).toHaveCount(4)

  await page.getByRole('button', { name: 'Inspect TaskFlow screenshot preview' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  expect(errors).toEqual([])
})

test('navigation and external links work', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/#projects$/)
  await expect(page.getByRole('heading', { name: 'Four projects, built end to end.' })).toBeInViewport()

  const github = page.getByRole('link', { name: /View repository — TaskFlow on GitHub/ })
  await expect(github).toHaveAttribute('href', 'https://github.com/Abderahmanhoudda/TaskFlow')
  await expect(page.getByRole('link', { name: /View repository — ML Insights on GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/Abderahmanhoudda/ML-Insights'
  )
  await expect(page.getByRole('link', { name: /LinkedIn profile/ }).first()).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/abde-rahman-houdda'
  )
  expect(await page.locator('a[href^="mailto:"]').count()).toBe(0)
})

test('keyboard focus and mobile menu are accessible', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.keyboard.press('Tab')
  const focused = await page.evaluate(() => document.activeElement?.className || '')
  expect(focused).toContain('skip-link')

  const menu = page.getByRole('button', { name: 'Open navigation menu' })
  await expect(menu).toBeVisible()
  await menu.click()
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden()
})

test('images load and no horizontal overflow at 1440, 768 and 375', async ({ page }) => {
  for (const [width, height, file] of [
    [1440, 900, '01-desktop.png'],
    [768, 1024, '02-tablet.png'],
    [375, 812, '03-mobile.png'],
  ] as const) {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await page.evaluate(() => {
      document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
        img.setAttribute('loading', 'eager')
      })
    })
    await page.locator('img').first().waitFor()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    )
    expect(overflow, `horizontal overflow at ${width}px`).toBe(false)
    const broken = await page.locator('img').evaluateAll((images) =>
      images.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.getAttribute('src'))
    )
    expect(broken, `broken images at ${width}px`).toEqual([])
    await capture(page, file)
  }
})

test('axe accessibility audit passes on desktop and mobile', async ({ page }) => {
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    if (results.violations.length) {
      console.log(
        'AXE violations:',
        JSON.stringify(results.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })))
      )
    }
    expect(results.violations, `axe violations at ${width}px`).toEqual([])
  }
})
