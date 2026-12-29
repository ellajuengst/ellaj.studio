import styles from './LineDrawing.module.css'
import { getLinePath } from './lines'

/**
 * A drawing's wide and narrow lines; CSS shows the one that fits the window.
 * The paths are put in lineRefs.current[size][name], for drawing them later.
 */
export function LineDrawing({ drawings, lineRefs }) {
  return Object.entries(drawings).map(([size, { viewBox, lines }]) => (
    <svg key={size} viewBox={viewBox} className={`${styles.lines} ${styles[size]}`} aria-hidden="true">
      {Object.entries(lines).map(([name, line]) => (
        <path
          key={name}
          data-line={name}
          ref={(path) => {
            lineRefs.current[size][name] = path
          }}
          d={getLinePath(line)}
          pathLength="1"
        />
      ))}
    </svg>
  ))
}
