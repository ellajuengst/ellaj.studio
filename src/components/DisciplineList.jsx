import { getDisciplineLabel } from '../content/disciplines'

export function DisciplineList({ ids }) {
  return (
    <ul>
      {ids.map((id) => (
        <li key={id}>{getDisciplineLabel(id)}</li>
      ))}
    </ul>
  )
}
