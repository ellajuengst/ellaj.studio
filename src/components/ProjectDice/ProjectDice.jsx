import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { DisciplineList } from '../DisciplineList'
import styles from './ProjectDice.module.css'
import { toCssTransform } from './rotation'
import { SIDES } from './sides'
import { useDiceSpin } from './useDiceSpin'

/**
 * A big dice with a project's picture on each side, which can be dragged, thrown and
 * spun. The text beside it is about the project it landed on.
 */
export function ProjectDice({ projects }) {
  const diceRef = useRef(null)
  const [landedOn, setLandedOn] = useState(0)
  const spinTo = useDiceSpin(diceRef, setLandedOn)

  const getProject = (sideIndex) => projects[sideIndex % projects.length]
  const { slug, title, summary, disciplines } = getProject(landedOn)

  return (
    <div className={styles.layout}>
      {/* The title is the link for keyboards and screen readers. */}
      <div className={styles.handle} aria-hidden="true">
        <div ref={diceRef} className={styles.dice}>
          {SIDES.map(({ name, turn }, index) => (
            <Link
              key={name}
              to={`/work/${getProject(index).slug}`}
              tabIndex={-1}
              className={styles.side}
              style={{ transform: `${toCssTransform(turn)} translateZ(calc(var(--dice-size) / 2))` }}
            >
              <img src={getProject(index).square} alt="" width="1200" height="1200" />
            </Link>
          ))}
        </div>
      </div>
      <article className={styles.text}>
        <div aria-live="polite">
          <h3 className={styles.title}>
            <Link to={`/work/${slug}`}>{title}</Link>
          </h3>
          <p>{summary}</p>
          <DisciplineList ids={disciplines} />
        </div>
        <button type="button" className={styles.button} onClick={() => spinTo((landedOn + 1) % SIDES.length)}>
          spin the dice
        </button>
      </article>
    </div>
  )
}
