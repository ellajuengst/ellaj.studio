import { useCallback, useRef, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import Arrow from '../../assets/icons/arrow.svg?react'
import { FEATURED_PROJECTS, getProjectColor } from '../../content/projects'
import { getLineExit } from '../LineJourney/path'
import { BrushPicture } from './BrushPicture'
import styles from './FeaturedWork.module.css'
import { LineDrawing } from './LineDrawing'
import { drawLine, WORK_DRAWINGS } from './lines'
import { clamp, easeInOut, fadeIn, getShare } from './motion'
import { useScrollProgress } from './useScrollProgress'

// The section comes into view below HomeScene's three balls, then stays put while its
// extra height scrolls past.
const SCROLL = { startAt: 0.64 }

// When things happen, as a share of the scroll through the section.
const ARRIVE = { start: 0, end: 0.1 }
const LIST_FADE = { start: 0.01, end: 0.06 }
const PROJECTS_START = 0.05
const LINE_AFTER_ARRIVING = 0.38 // how much of the line is drawn by then

// And as a share of each project's turn.
const PAINT = { start: 0, end: 0.4 }
const UNPAINT = { start: 0.68, end: 1 }

const LAST = FEATURED_PROJECTS.length - 1

/** Which project's turn it is, and how far through its turn. */
function getTurn(progress) {
  const turns = getShare(progress, { start: PROJECTS_START, end: 1 }) * FEATURED_PROJECTS.length
  const index = Math.min(Math.floor(turns), LAST)
  return { index, share: clamp(turns - index) }
}

/**
 * The list of featured projects. Scrolling goes through them one by one: each one's
 * description opens and its picture is painted in, then the paint comes off again
 * before the next. The line from HomeScene carries on beside them.
 */
export function FeaturedWork() {
  const { startJourney } = useOutletContext()
  const [openIndex, setOpenIndex] = useState(0)
  const sectionRef = useRef(null)
  const drawingRef = useRef(null)
  const workRef = useRef(null)
  const listRef = useRef(null)
  const lineRefs = useRef({ wide: {}, narrow: {} })

  const showProgress = useCallback((progress) => {
    const { index, share } = getTurn(progress)
    const unpainted = index === LAST ? 0 : easeInOut(getShare(share, UNPAINT))
    const painted = easeInOut(getShare(share, PAINT)) * (1 - unpainted)

    setOpenIndex(index)
    ;[...listRef.current.children].forEach((item, i) => item.style.setProperty('--painted', i === index ? painted : 0))

    const shown = getShare(progress, LIST_FADE)
    fadeIn(workRef.current, shown)
    workRef.current.style.pointerEvents = shown > 0 ? 'auto' : 'none'

    const arrived = getShare(progress, ARRIVE)
    const lineShare = LINE_AFTER_ARRIVING * arrived + (1 - LINE_AFTER_ARRIVING) * getShare(progress, { start: ARRIVE.end, end: 1 })
    for (const [size, drawingData] of Object.entries(WORK_DRAWINGS)) {
      drawLine(lineRefs.current[size].work, lineShare, drawingData, drawingRef.current.offsetWidth)
    }
  }, [])

  useScrollProgress(sectionRef, showProgress, SCROLL)

  /** Someone moving through the links with the Tab key gets each one's turn too. */
  function scrollToTurn(event, index) {
    if (!event.target.matches(':focus-visible')) return
    const { top, height } = sectionRef.current.getBoundingClientRect()
    const start = window.scrollY + top - SCROLL.startAt * window.innerHeight
    const distance = height + (SCROLL.startAt - 1) * window.innerHeight
    const progress = PROJECTS_START + ((index + 0.55) / FEATURED_PROJECTS.length) * (1 - PROJECTS_START)
    window.scrollTo({ top: start + progress * distance })
  }

  /** Follows the line to the work page, unless the link is for a new tab. */
  function followLine(event) {
    const isNewTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    if (isNewTab || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    event.preventDefault()
    const lines = Object.entries(lineRefs.current).map(([size, { work }]) => ({ size, path: work }))
    const { size, path } = lines.find(({ path }) => path.getClientRects().length > 0)
    startJourney({ ...getLineExit(path), lineWidth: WORK_DRAWINGS[size].lineWidth })
  }

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      style={{ '--project-count': FEATURED_PROJECTS.length }}
      aria-labelledby="featured-work"
    >
      <div className={styles.stage}>
        <div ref={drawingRef} className={styles.drawing}>
          <LineDrawing drawings={WORK_DRAWINGS} lineRefs={lineRefs} />
        </div>
        <h2 id="featured-work" className={styles.heading}>
          Featured work
        </h2>
        <div ref={workRef} className={styles.work}>
          <ul ref={listRef} className={styles.list}>
            {FEATURED_PROJECTS.map(({ slug, listTitle, summary, closeUp, isUpcoming }, index) => (
              <li
                key={slug}
                className={index === openIndex ? `${styles.project} ${styles.open}` : styles.project}
                style={{ '--project-color': getProjectColor(slug) }}
              >
                <h3 className={styles.title}>
                  {isUpcoming ? (
                    listTitle
                  ) : (
                    <Link to={`/work/${slug}`} onFocus={(event) => scrollToTurn(event, index)}>
                      {listTitle}
                    </Link>
                  )}
                </h3>
                <div className={styles.details}>
                  <div className={styles.detailsInner}>
                    <p className={styles.summary}>{summary}</p>
                    {closeUp && (
                      // The title is the link for keyboards and screen readers.
                      <Link to={`/work/${slug}`} className={styles.picture} tabIndex={-1} aria-hidden="true">
                        <BrushPicture src={closeUp} isMirrored={index % 2 === 1} />
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/work" className={styles.viewAll} onClick={followLine}>
            view all work <Arrow className={styles.arrow} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
