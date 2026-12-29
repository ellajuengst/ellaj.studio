import { useState } from 'react'
import HalfCircle from '../assets/icons/half-circle.svg?react'
import { getTheme, setTheme } from '../theme'
import styles from './ThemeToggle.module.css'

/** Switches between light and dark colors. */
export function ThemeToggle() {
  const [theme, setThemeState] = useState(getTheme)

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    setThemeState(next)
  }

  return (
    <button type="button" className={styles.toggle} aria-label="Dark mode" aria-pressed={theme === 'dark'} onClick={toggle}>
      <HalfCircle className={styles.icon} aria-hidden="true" />
    </button>
  )
}
