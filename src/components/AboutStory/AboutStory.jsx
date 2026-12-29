import { useCallback, useRef } from 'react'
import { ABOUT } from '../../content/about'
import { getShare } from '../HomeScene/motion'
import { useScrollProgress } from '../HomeScene/useScrollProgress'
import { AboutContact } from './AboutContact'
import styles from './AboutStory.module.css'
import { CIRCLE, ENTRY, getCurvePath, INTRO_CURVES } from './curves'

const INTRO_SCROLL = { startAt: 1, endAt: 0.8 }
const TO_INTRO = { start: 0, end: 0.5 }
const FROM_INTRO = { start: 0.5, end: 1 }
const QUOTE_SCROLL = { startAt: 0.75 }

const NARROW = '(width < 900px) or (aspect-ratio < 4/5)' // the same as in the CSS

/** The style for one of the site's colors, or none. */
const getColor = (color) => color && { color: `var(--color-${color})` }

/** A sentence with some of its words in color. */
function ColoredText({ parts }) {
  return parts.map(({ text, color }) => (
    <span key={text} style={getColor(color)}>
      {text}
    </span>
  ))
}

/** Shows a share of a line, from 0 to 1. */
function showLine(path, share) {
  path.style.strokeDashoffset = 1 - share
  path.style.visibility = share > 0 ? 'visible' : 'hidden'
}

/** The line goes on from the drawing above, up to the intro and around it, as you scroll. */
function Intro() {
  const introRef = useRef(null)
  const textRef = useRef(null)
  const entryRef = useRef(null)
  const toIntroRef = useRef(null)
  const fromIntroRef = useRef(null)

  const showProgress = useCallback((progress) => {
    const isNarrow = window.matchMedia(NARROW).matches
    const curves = isNarrow ? INTRO_CURVES.narrow : INTRO_CURVES.wide
    const unit = introRef.current.offsetWidth / curves.width
    const { left } = introRef.current.getBoundingClientRect()
    const entryX = entryRef.current.getBoundingClientRect().left - left
    const getX = (x) => (x === ENTRY ? entryX : x * unit)

    // On wide windows the line stops beside the greeting and goes on from just below it. On
    // narrow ones there's no room beside the text, so that's above and below.
    const { offsetTop: textTop, offsetHeight: textHeight } = textRef.current
    const greetingHeight = textRef.current.firstElementChild.offsetHeight
    const rowHeight = parseFloat(getComputedStyle(textRef.current).lineHeight) || 0
    const stopY = isNarrow ? textTop - rowHeight / 2 : textTop + greetingHeight / 2
    const goOnY = isNarrow ? textTop + textHeight + rowHeight / 2 : textTop + greetingHeight + rowHeight / 2
    const belowY = Math.max(goOnY, textTop + textHeight)
    const endY = introRef.current.offsetHeight
    const { besideText } = curves
    const getFromIntroY = (y) =>
      y < besideText
        ? goOnY + (y / besideText) * (belowY - goOnY)
        : belowY + ((y - besideText) / (1 - besideText)) * (endY - belowY)

    toIntroRef.current.setAttribute(
      'd',
      getCurvePath(curves.toIntro, ([x, y]) => [getX(x), y * stopY]),
    )
    fromIntroRef.current.setAttribute(
      'd',
      getCurvePath(curves.fromIntro, ([x, y]) => [getX(x), getFromIntroY(y)]),
    )
    showLine(toIntroRef.current, getShare(progress, TO_INTRO))
    showLine(fromIntroRef.current, getShare(progress, FROM_INTRO))
  }, [])

  useScrollProgress(introRef, showProgress, INTRO_SCROLL)

  return (
    <section ref={introRef} className={styles.intro}>
      <span ref={entryRef} className={styles.entry} />
      <svg className={styles.line} aria-hidden="true">
        <path ref={toIntroRef} pathLength="1" />
        <path ref={fromIntroRef} pathLength="1" />
      </svg>
      <div ref={textRef} className={styles.introText}>
        <p className={styles.greeting}>
          <ColoredText parts={ABOUT.greeting} />
        </p>
        {ABOUT.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}

function Principles() {
  return (
    <section className={styles.principles}>
      <h2 className={styles.principlesTitle}>
        <ColoredText parts={ABOUT.principlesTitle} />
      </h2>
      <ul className={styles.table}>
        {ABOUT.principles.map(({ name, color, text }) => (
          <li key={name}>
            <h3 style={getColor(color)}>{name}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** A sentence that gets circled, as if by hand, when it scrolls into view. */
function Quote() {
  const quoteRef = useRef(null)
  const circleRef = useRef(null)

  const showProgress = useCallback((progress) => {
    const { offsetWidth, offsetHeight } = quoteRef.current
    circleRef.current.setAttribute(
      'd',
      getCurvePath(CIRCLE, ([x, y]) => [x * offsetWidth, y * offsetHeight]),
    )
    if (progress > 0) circleRef.current.dataset.drawn = '' // the CSS draws it
  }, [])

  useScrollProgress(quoteRef, showProgress, QUOTE_SCROLL)

  return (
    <section ref={quoteRef} className={styles.quote}>
      <svg className={`${styles.line} ${styles.circle}`} aria-hidden="true">
        <path ref={circleRef} pathLength="1" />
      </svg>
      <p>
        <ColoredText parts={ABOUT.quote} />
      </p>
    </section>
  )
}

/** The about page below its drawing. */
export function AboutStory() {
  return (
    <div className={styles.story}>
      <Intro />
      <Principles />
      <Quote />
      <AboutContact />
    </div>
  )
}
