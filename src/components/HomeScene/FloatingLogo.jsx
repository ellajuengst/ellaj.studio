import { useRef } from 'react'
import Logo from '../../assets/logo/logo-smooth.svg?react'
import styles from './FloatingLogo.module.css'
import { useFloatingShapes } from './useFloatingShapes'
import { useDroppingShapes } from './useDroppingShapes'

/**
 * The large logo, whose letters drift when the mouse pushes them. Its dots
 * have a data-dot name in the SVG, and onDotMove hears where they drift to.
 * With isDropping, the letters first drop in from the top, one after another.
 */
export function FloatingLogo({ onDotMove, isDropping }) {
  const wrapperRef = useRef(null)
  useDroppingShapes(wrapperRef)
  useFloatingShapes(wrapperRef, onDotMove)

  return (
    <div ref={wrapperRef}>
      <Logo className={isDropping ? `${styles.logo} ${styles.dropping}` : styles.logo} />
    </div>
  )
}
