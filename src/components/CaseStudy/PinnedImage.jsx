import { useState } from 'react'
import styles from './PinnedImage.module.css'

const getLetter = (index) => String.fromCharCode('A'.charCodeAt(0) + index)

/**
 * A screen with lettered pins, and a list of what each one points at. Pointing at a pin
 * or its text lights up both. x and y are percentages of the image's size.
 */
export function PinnedImage({ image, text, pins = [] }) {
  const [active, setActive] = useState(0)

  const getHandlers = (index) => ({
    'aria-pressed': index === active,
    onPointerEnter: () => setActive(index),
    onFocus: () => setActive(index),
    onClick: () => setActive(index),
  })

  return (
    <>
      {text && <p className={styles.text}>{text}</p>}
      {pins.length > 0 && (
        <ol className={styles.notes}>
          {pins.map((pin, index) => (
            <li key={pin.text}>
              <button type="button" className={styles.note} {...getHandlers(index)}>
                <span className={styles.letter}>{getLetter(index)}</span>
                {pin.text}
              </button>
            </li>
          ))}
        </ol>
      )}
      <div className={styles.screen}>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
        {pins.map((pin, index) => (
          <button
            key={pin.text}
            type="button"
            className={styles.pin}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            aria-label={`${getLetter(index)}: ${pin.text}`}
            {...getHandlers(index)}
          >
            {getLetter(index)}
          </button>
        ))}
      </div>
    </>
  )
}
