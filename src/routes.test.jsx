import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, beforeAll, expect, test, vi } from 'vitest'
import { ABOUT } from './content/about'
import { FEATURED_PROJECTS, PROJECTS } from './content/projects'
import { SITE } from './content/site'
import { routes } from './routes'

// jsdom has no scrolling or media queries.
beforeAll(() => {
  vi.stubGlobal('scrollTo', () => {})
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
})
afterEach(cleanup)

function renderPath(path) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)
}

test('the logo links to the home page', () => {
  renderPath('/about')
  expect(screen.getByRole('link', { name: 'ellaj.studio' }).getAttribute('href')).toBe('/')
})

test('the switch turns dark mode on and off', () => {
  renderPath('/')
  const toggle = screen.getByRole('button', { name: 'Dark mode' })
  fireEvent.click(toggle)
  expect(document.documentElement.dataset.theme).toBe('dark')
  fireEvent.click(toggle)
  expect(document.documentElement.dataset.theme).toBe('light')
})

test('the phone menu opens, and closes with Escape or by following a link', () => {
  renderPath('/about')
  const button = screen.getByRole('button', { name: 'Menu' })
  const isOpen = () => button.getAttribute('aria-expanded') === 'true'
  expect(isOpen()).toBe(false)
  fireEvent.click(button)
  expect(isOpen()).toBe(true)
  fireEvent.keyDown(button, { key: 'Escape' })
  expect(isOpen()).toBe(false)
  fireEvent.click(button)
  fireEvent.click(screen.getByRole('link', { name: 'work' }))
  expect(isOpen()).toBe(false)
})

test('scrolling down turns the menu into a button, and going back up closes it', () => {
  renderPath('/work')
  const menu = screen.getByRole('navigation', { name: 'Main' })
  const button = screen.getByRole('button', { name: 'Menu' })
  function scrollTo(y) {
    vi.stubGlobal('scrollY', y)
    fireEvent.scroll(window)
  }
  expect(menu.dataset.compact).toBeUndefined()
  scrollTo(600)
  expect(menu.dataset.compact).toBe('true')
  fireEvent.click(button)
  expect(button.getAttribute('aria-expanded')).toBe('true')
  scrollTo(0)
  expect(menu.dataset.compact).toBeUndefined()
  expect(button.getAttribute('aria-expanded')).toBe('false')
})

test('the home page lists the featured projects, and links to those with a page', () => {
  renderPath('/')
  for (const { slug, listTitle, isUpcoming } of FEATURED_PROJECTS) {
    expect(screen.getByRole('heading', { level: 3, name: listTitle })).toBeTruthy()
    const link = screen.queryByRole('link', { name: listTitle })
    expect(link?.getAttribute('href')).toBe(isUpcoming ? undefined : `/work/${slug}`)
  }
  expect(screen.getByRole('link', { name: 'view all work' }).getAttribute('href')).toBe('/work')
})

test.each(['/', '/about'])('%s ends with contact details', (path) => {
  renderPath(path)
  for (const { text, href } of SITE.contact) {
    const link = screen.getByRole('link', { name: text })
    expect(link.getAttribute('href')).toBe(href)
    expect(link.target).toBe(href.startsWith('mailto:') ? '' : '_blank')
  }
})

test('the about page tells about each milestone', () => {
  renderPath('/about')
  for (const { text } of ABOUT.milestones.filter(({ text }) => text)) {
    expect(screen.getByRole('button', { name: text })).toBeTruthy()
  }
})

test('the about page lists the design principles', () => {
  renderPath('/about')
  for (const { name } of ABOUT.principles) {
    expect(screen.getByRole('heading', { level: 3, name })).toBeTruthy()
  }
})

test('a case study shows the tab that was chosen', () => {
  renderPath('/work/float')
  const screens = within(screen.getByRole('tablist', { name: 'The outcome' }))
  fireEvent.click(screens.getByRole('tab', { name: 'Search' }))
  expect(screen.getByRole('img', { name: /^Search results/ })).toBeTruthy()
  fireEvent.keyDown(screens.getByRole('tab', { name: 'Search' }), { key: 'ArrowDown' })
  expect(screens.getByRole('tab', { name: 'Profiles and reviews' }).ariaSelected).toBe('true')
})

test('the work page can show one type of project', () => {
  renderPath('/work')
  const getTitles = () => screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)
  const all = PROJECTS.map(({ listTitle }) => listTitle)
  expect(getTitles()).toEqual(all)
  const filter = screen.getByRole('button', { name: 'infographic' })
  fireEvent.click(filter)
  const infographics = PROJECTS.filter(({ disciplines }) => disciplines.includes('infographic'))
  expect(getTitles()).toEqual(infographics.map(({ listTitle }) => listTitle))
  fireEvent.click(screen.getByRole('button', { name: 'all' }))
  expect(getTitles()).toEqual(all)
})

test.each([
  ['/', 'ellaj.studio'],
  ['/work', 'Work'],
  ['/about', ABOUT.title],
  ['/nowhere', 'Page not found'],
  ['/work/not-a-project', 'Page not found'],
  ...PROJECTS.map(({ slug, title }) => [`/work/${slug}`, title]),
])('%s shows its page', (path, heading) => {
  renderPath(path)
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeTruthy()
})
