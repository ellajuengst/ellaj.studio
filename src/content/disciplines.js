/**
 * What the studio does, in display order. Projects refer to these by id, so
 * renaming a label here changes it everywhere.
 */
export const DISCIPLINES = [
  { id: 'graphic-design', label: 'graphic' },
  { id: 'ux-design', label: 'ux' },
  { id: 'infographic', label: 'infographic' },
  { id: 'branding', label: 'branding' },
  { id: 'data-visualization', label: 'data visualization' },
  { id: 'development', label: 'development' },
  { id: 'illustration', label: 'illustration' },
]

export function getDisciplineLabel(id) {
  return DISCIPLINES.find((discipline) => discipline.id === id)?.label
}
