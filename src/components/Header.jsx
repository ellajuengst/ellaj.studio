import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'
import Mark from '../assets/logo/mark-dice.svg?react'
import styles from './Header.module.css'
import { Menu } from './Menu'
import { useDiceRoll } from './useDiceRoll'

/**
 * The small logo in the left-hand corner, and the menu on the right. The logo is
 * a die, which rolls when it's hovered or clicked, and on the way to each new page.
 */
export function Header({ isHome }) {
  const { pathname } = useLocation()
  const lastPathRef = useRef(pathname)
  const homeLinkRef = useRef(null)
  const rollDice = useDiceRoll(homeLinkRef)

  useEffect(() => {
    if (pathname !== lastPathRef.current) rollDice()
    lastPathRef.current = pathname
  }, [pathname, rollDice])

  return (
    <header className={isHome ? `${styles.header} ${styles.floating}` : styles.header}>
      <Link ref={homeLinkRef} to="/" className={styles.homeLink} onMouseEnter={rollDice} onClick={rollDice}>
        <Mark className={styles.mark} />
      </Link>
      <Menu className={styles.menu} />
    </header>
  )
}
