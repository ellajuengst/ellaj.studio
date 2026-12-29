import { useCallback, useState } from 'react'
import Arrow from '../../assets/icons/arrow.svg?react'
import { ABOUT } from '../../content/about'
import { TypedText } from '../TypedText'
import styles from './AboutScene.module.css'
import { SQUIGGLES } from './squiggle'

// What happens, in order. Birth and now appear while the line draws.
const STEPS = ['line', 'title', 'ending', 'milestones']
const TYPING_PAUSE_MS = 300 // before each text starts typing

/** A dot's places in the wide and narrow drawings, for the CSS. */
const getPlace = ({ wide, narrow }) => ({
  '--wide-x': wide[0],
  '--wide-y': wide[1],
  '--narrow-x': narrow[0],
  '--narrow-y': narrow[1],
})

/** The dots pop up from top to bottom, whatever order they happened in. */
const getPopOrder = ({ wide }) => ABOUT.milestones.filter((other) => other.wide[1] < wide[1]).length

/** The first or last dot, with an arrow and a word that point it out. */
function Endpoint({ point, className, onAnimationEnd }) {
  return (
    <p className={`${styles.place} ${className}`} style={getPlace(point)} onAnimationEnd={onAnimationEnd}>
      <span className={styles.dot} />
      <span className={styles.label}>
        <Arrow className={styles.arrow} aria-hidden="true" />
        {point.label}
      </span>
    </p>
  )
}

/** A dot on the way. Its note shows on hover, with the Tab key, or with a tap. */
function Milestone({ milestone }) {
  const { text, noteAt } = milestone
  return (
    <li style={{ '--index': getPopOrder(milestone) }}>
      {text ? (
        <button type="button" className={`${styles.place} ${styles.milestone}`} style={getPlace(milestone)} aria-label={text}>
          <span className={styles.dot} />
        </button>
      ) : (
        <span className={`${styles.place} ${styles.milestone}`} style={getPlace(milestone)}>
          <span className={styles.dot} />
        </span>
      )}
      {text && (
        <p className={`${styles.note} ${styles[noteAt]}`} aria-hidden="true">
          {text}
        </p>
      )}
    </li>
  )
}

/**
 * The about page: a line that draws itself, tangled up on its way from birth to now.
 * Then the title types itself out, then the ending, and then the dots on the way pop up.
 * AboutScene.module.css has the timing of the line and the dots.
 */
export function AboutScene() {
  const [isStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [step, setStep] = useState(isStill ? 'milestones' : 'line')
  const hasReached = (name) => STEPS.indexOf(step) >= STEPS.indexOf(name)

  const startTitle = () => setStep((current) => (current === 'line' ? 'title' : current))
  const startEnding = useCallback(() => setStep('ending'), [])
  const startMilestones = useCallback(() => setStep('milestones'), [])

  /** The text takes up its room from the start, but only shows once it's typed. */
  function renderText(text, isStarted, onDone) {
    if (isStill) return text
    if (!isStarted) return <span className={styles.untyped}>{text}</span>
    return <TypedText text={text} delay={TYPING_PAUSE_MS} onDone={onDone} />
  }

  return (
    <div className={styles.window}>
      <div className={styles.scene}>
        {Object.entries(SQUIGGLES).map(([size, { viewBox, path }]) => (
          <svg key={size} viewBox={viewBox} className={`${styles.line} ${styles[size]}`} aria-hidden="true">
            <path d={path} pathLength="1" />
          </svg>
        ))}

        <Endpoint point={ABOUT.start} className={styles.start} />
        <h1 className={`${styles.text} ${styles.title}`}>
          {/* Its cursor goes when it's the ending's turn. */}
          {hasReached('ending') ? ABOUT.title : renderText(ABOUT.title, hasReached('title'), startEnding)}
        </h1>
        <ul className={styles.milestones} data-waiting={hasReached('milestones') ? undefined : ''}>
          {ABOUT.milestones.map((milestone) => (
            <Milestone key={milestone.wide.join()} milestone={milestone} />
          ))}
        </ul>
        <Endpoint point={ABOUT.end} className={styles.end} onAnimationEnd={startTitle} />
        <p className={`${styles.text} ${styles.ending}`}>{renderText(ABOUT.ending, hasReached('ending'), startMilestones)}</p>
      </div>
    </div>
  )
}
