import { existsSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { getDisciplineLabel } from '../disciplines'
import { FEATURED_PROJECTS, getProjectColor, PROJECTS } from './index'

test('every project has its own slug', () => {
  const slugs = PROJECTS.map(({ slug }) => slug)
  expect(new Set(slugs).size).toBe(slugs.length)
})

describe.each(PROJECTS)('$title', ({ slug, disciplines, listTitle, closeUp, preview, cover, sections }) => {
  test('uses known disciplines', () => {
    for (const id of disciplines) expect(getDisciplineLabel(id), id).toBeDefined()
  })

  test('has files and alt text for its images', () => {
    expect(listTitle).toBeTruthy()
    const isFeatured = FEATURED_PROJECTS.some((project) => project.slug === slug)
    for (const src of isFeatured ? [closeUp, preview] : [preview]) expect(existsSync(`public${src}`), src).toBe(true)
    const tabs = sections.flatMap((section) => section.tabs ?? [])
    const images = [cover, ...[...sections, ...tabs].flatMap(({ image, photo }) => [image, photo]).filter(Boolean)]
    for (const { src, alt, fullSize = src } of images) {
      expect(existsSync(`public${src}`), src).toBe(true)
      expect(existsSync(`public${fullSize}`), fullSize).toBe(true)
      expect(alt, src).toBeTruthy()
    }
  })
})

test.each(PROJECTS)('$title has a color', ({ slug }) => {
  expect(getProjectColor(slug)).toMatch(/^var\(--color-(graphic|digital|branding)\)$/)
})
