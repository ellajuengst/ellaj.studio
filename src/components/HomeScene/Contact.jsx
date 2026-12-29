import { useCallback, useRef } from 'react'
import { ContactDetails } from '../ContactDetails'
import styles from './Contact.module.css'
import { LineDrawing } from './LineDrawing'
import { CONTACT_DRAWINGS, drawLine } from './lines'
import { useScrollProgress } from './useScrollProgress'

const SCROLL = { startAt: 1 } // from when the section comes into view

/** The end of the home page: how to get in touch. The line from FeaturedWork leads to it. */
export function Contact() {
  const sectionRef = useRef(null)
  const drawingRef = useRef(null)
  const lineRefs = useRef({ wide: {}, narrow: {} })

  const showProgress = useCallback((progress) => {
    for (const [size, drawing] of Object.entries(CONTACT_DRAWINGS)) {
      drawLine(lineRefs.current[size].contact, progress, drawing, drawingRef.current.offsetWidth)
    }
  }, [])

  useScrollProgress(sectionRef, showProgress, SCROLL)

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="contact">
      <div ref={drawingRef} className={styles.drawing}>
        <LineDrawing drawings={CONTACT_DRAWINGS} lineRefs={lineRefs} />
      </div>
      <div className={styles.details}>
        <ContactDetails headingId="contact" />
      </div>
    </section>
  )
}
