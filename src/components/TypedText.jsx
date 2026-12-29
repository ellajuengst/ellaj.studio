import { useCallback, useEffect, useState } from 'react'
import styles from './TypedText.module.css'
import { useHurryOnScroll } from './HomeScene/useIntro'

/** How long to wait after typing a character. A little uneven, like a person. */
function getPause(character) {
  const pause = 20 + Math.random() * 35
  return character === ',' ? pause + 220 : pause
}

/**
 * Text that types itself out behind a cursor, after a delay in milliseconds.
 * The untyped part is there from the start but see-through, so lines don't
 * jump as they fill, and screen readers get the whole text. Until it's done the
 * page has a data-typing element, which Header.module.css hides the home page's menu for. Then it calls onDone.
 */
export function TypedText({ text, delay, onDone }) {
  const [typedCount, setTypedCount] = useState(0)
  const isDone = typedCount >= text.length

  useEffect(() => {
    if (isDone) return
    const pause = typedCount === 0 ? delay : getPause(text[typedCount - 1])
    const timer = setTimeout(() => setTypedCount(typedCount + 1), pause)
    return () => clearTimeout(timer)
  }, [typedCount, isDone, text, delay])

  useEffect(() => {
    if (isDone) onDone?.()
  }, [isDone, onDone])

  const finish = useCallback(() => setTypedCount(text.length), [text])
  useHurryOnScroll(finish)

  let cursorState = styles.typing
  if (typedCount === 0) cursorState = styles.waiting
  if (isDone) cursorState = styles.done

  return (
    <>
      {text.slice(0, typedCount)}
      <span className={`${styles.cursor} ${cursorState}`} data-typing={isDone ? undefined : ''} />
      <span className={styles.untyped}>{text.slice(typedCount)}</span>
    </>
  )
}
