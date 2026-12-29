import { useId } from 'react'
import styles from './BrushPicture.module.css'

const [WIDTH, HEIGHT] = [640, 560]

// Back and forth with a round brush, without lifting it. Each turn is a different
// height, and each pass bends a little, like a hand would.
const STROKE =
  'M84 372Q122 226 186 122Q216 276 212 444Q276 262 318 88Q352 270 346 470Q408 280 442 98Q478 262 470 432Q528 300 556 176'

/**
 * A picture that's painted in with a big round brush. The --painted value on it or
 * around it says how much of the stroke is there, from 0 to 1.
 */
export function BrushPicture({ src, isMirrored }) {
  const maskId = useId()

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className={styles.picture} aria-hidden="true">
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
        <g transform={isMirrored ? `translate(${WIDTH} 0) scale(-1 1)` : undefined}>
          <path d={STROKE} pathLength="1" className={styles.stroke} />
        </g>
      </mask>
      <image
        href={src}
        width={WIDTH}
        height={HEIGHT}
        preserveAspectRatio="xMidYMid slice"
        mask={`url(#${maskId})`}
      />
    </svg>
  )
}
