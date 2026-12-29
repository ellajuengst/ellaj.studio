import { coliving } from './coliving'
import { float } from './float'
import { oliviaRodrigo } from './olivia-rodrigo'
import { oneSuddenTurn } from './one-sudden-turn'
import { techHub } from './techhub'
import { theGrayWolf } from './the-gray-wolf'
import { wavelength } from './wavelength'
import { worldOfAvatar } from './world-of-avatar'

/** Every project, in the order it appears on the site. */
export const PROJECTS = [
  oneSuddenTurn,
  theGrayWolf,
  worldOfAvatar,
  oliviaRodrigo,
  float,
  techHub,
  wavelength,
  coliving,
]

/**
 * The home page's list. A project without a page yet can be in it too, as
 * { slug: 'benders', listTitle: 'benders', summary: 'Coming soon.', isUpcoming: true }
 */
export const FEATURED_PROJECTS = [oneSuddenTurn, theGrayWolf, techHub, worldOfAvatar]

const COLORS = ['graphic', 'digital', 'branding']

/** A project's color: the one its file names, or else the three take turns down the home page's list. */
export function getProjectColor(slug) {
  const index = FEATURED_PROJECTS.findIndex((project) => project.slug === slug)
  const color = getProjectBySlug(slug)?.color ?? COLORS[index % COLORS.length]
  return `var(--color-${color})`
}

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug)
}
