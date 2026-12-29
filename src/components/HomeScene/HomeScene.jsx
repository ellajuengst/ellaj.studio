import { useCallback, useRef } from 'react'
import { SITE } from '../../content/site'
import { SKILLS } from '../../content/skills'
import { FloatingLogo } from './FloatingLogo'
import styles from './HomeScene.module.css'
import { LineDrawing } from './LineDrawing'
import { drawLine, getLinePath, SCENE_DRAWINGS } from './lines'
import { clamp, easeInOut, fadeIn, getShare } from './motion'
import { Overlap } from './Overlap'
import { TypedText } from '../TypedText'
import { ALL_LETTERS_MS } from './useDroppingShapes'
import { useIntro } from './useIntro'
import { useScrollProgress } from './useScrollProgress'

const TYPING_PAUSE_MS = 450 // between the last letter landing and the typing

// When things happen, as a share of the scroll through the scene.
const COLOR_DOTS_AT = 0.0015 // as soon as scrolling starts, before the lines set off
const LINE_TIMES = {
  graphic: { start: 0.026, end: 0.285 },
  digital: { start: 0.041, end: 0.345 },
  branding: { start: 0.034, end: 0.315 },
  sentence: { start: 0.63, end: 0.75 },
}
const LIST_FADE = 0.0225 // how long a list takes to appear, once its line arrives
const PAN_TO_LISTS = { start: 0.075, end: 0.36 }
// Overlaps the last pan, so the page never stops. The lists stay in their columns
// as they move up, until DROP starts.
const PAN_TO_GATHER = { start: 0.315, end: 0.54 }
const DROP = { start: 0.4875, end: 0.566 } // the lists line up below each other...
const GATHER = { start: 0.521, end: 0.6225 } // ...then slide together
const PAN_TO_OVERLAP = { start: 0.61, end: 0.76 }
// The sentence's parts, and the balls that go with them (see Overlap.jsx).
const SENTENCE = {
  fields: { start: 0.745, end: 0.785 },
  work: { start: 0.8, end: 0.84 },
  overlap: { start: 0.875, end: 0.915 },
}
const GROW = { start: 0.805, end: 0.87 }
const MEET = { start: 0.875, end: 0.985 }

/**
 * The top of the home page. It opens on the large logo. Scrolling colors the
 * logo's dots and draws a line out of each, and each line leads to a list of skills. Then
 * the skills gather into one list, and a sentence and three balls show how they overlap.
 */
export function HomeScene() {
  const isIntro = useIntro()
  const sceneRef = useRef(null)
  const drawingRef = useRef(null)
  const listRefs = useRef({})
  const partRefs = useRef({}) // of the sentence, by name
  const lineRefs = useRef({ wide: {}, narrow: {} })
  const gatheredRef = useRef(0)
  const driftRefs = useRef({}) // how far each dot has floated, by its name

  // Keeps the lines attached to the logo's dots and to the skills.
  const updateLinePaths = useCallback(() => {
    for (const [size, { lines, logoScale }] of Object.entries(SCENE_DRAWINGS)) {
      for (const { category } of SKILLS) {
        const line = lines[category]
        const { x, y } = driftRefs.current[line.dot] ?? { x: 0, y: 0 }
        const drift = { x: x * logoScale, y: y * logoScale }
        const path = getLinePath(line, { drift, gathered: gatheredRef.current })
        lineRefs.current[size][category].setAttribute('d', path)
      }
    }
  }, [])

  const showProgress = useCallback(
    (progress) => {
      const drawing = drawingRef.current
      const gathered = easeInOut(getShare(progress, GATHER))

      // FloatingLogo.module.css colors the logo's dots and makes them bounce, and
      // Header.module.css colors the small logo's.
      drawing.toggleAttribute('data-colored', progress > COLOR_DOTS_AT)

      // HomeScene.module.css turns these into positions.
      drawing.style.setProperty('--pan-to-lists', easeInOut(getShare(progress, PAN_TO_LISTS)))
      drawing.style.setProperty('--pan-to-gather', easeInOut(getShare(progress, PAN_TO_GATHER)))
      drawing.style.setProperty('--pan-to-overlap', easeInOut(getShare(progress, PAN_TO_OVERLAP)))
      drawing.style.setProperty('--dropped', easeInOut(getShare(progress, DROP)))
      drawing.style.setProperty('--gathered', gathered)

      if (gathered !== gatheredRef.current) {
        gatheredRef.current = gathered
        updateLinePaths()
      }

      for (const [size, drawingData] of Object.entries(SCENE_DRAWINGS)) {
        for (const [name, time] of Object.entries(LINE_TIMES)) {
          drawLine(lineRefs.current[size][name], getShare(progress, time), drawingData, drawing.offsetWidth)
        }
      }

      for (const { category } of SKILLS) {
        fadeIn(listRefs.current[category], clamp((progress - LINE_TIMES[category].end) / LIST_FADE + 0.5))
      }

      for (const [name, time] of Object.entries(SENTENCE)) {
        fadeIn(partRefs.current[name], getShare(progress, time))
      }
      // Overlap.module.css turns these into the balls' movements.
      drawing.style.setProperty('--grown', getShare(progress, GROW))
      drawing.style.setProperty('--met', getShare(progress, MEET))
    },
    [updateLinePaths],
  )

  useScrollProgress(sceneRef, showProgress)

  const handleDotMove = useCallback(
    (dot, drift) => {
      driftRefs.current[dot] = drift
      updateLinePaths()
    },
    [updateLinePaths],
  )

  return (
    <div ref={sceneRef} className={styles.scene}>
      <div className={styles.stage}>
        <div ref={drawingRef} className={styles.drawing}>
          <LineDrawing drawings={SCENE_DRAWINGS} lineRefs={lineRefs} />

          <div className={styles.hero}>
            <h1 className={styles.title}>
              <FloatingLogo onDotMove={handleDotMove} isDropping={isIntro} />
            </h1>
            <p className={styles.tagline}>
              {isIntro ? <TypedText text={SITE.tagline} delay={ALL_LETTERS_MS + TYPING_PAUSE_MS} /> : SITE.tagline}
            </p>
          </div>

          {SKILLS.map(({ category, skills }) => (
            <section
              key={category}
              ref={(list) => {
                listRefs.current[category] = list
              }}
              className={`${styles.skills} ${styles[category]}`}
            >
              <h2 className={styles.category}>{category}</h2>
              <ul className={styles.list}>
                {skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          ))}

          <Overlap partRefs={partRefs} />
        </div>
      </div>
    </div>
  )
}
