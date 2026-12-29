import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import HotDog from '../assets/icons/hot-dog.svg?react'
import styles from './Menu.module.css'
import { ThemeToggle } from './ThemeToggle'

const COMPACT_AFTER = 88 // pixels: by then the links have scrolled out of the window

/**
 * The links to each page and the dark mode switch. On phones, and on every page once it's
 * scrolled down, they're behind a hot dog button that stays in the corner.
 */
export function Menu({ className }) {
  // Remembering which visit it was opened on closes it as soon as a link is followed.
  const { key: visit } = useLocation()
  const [openedOn, setOpenedOn] = useState(null)
  const isOpen = openedOn === visit
  const [isCompact, setIsCompact] = useState(false)
  const buttonRef = useRef(null)

  useEffect(() => {
    function handleScroll() {
      const isScrolled = window.scrollY > COMPACT_AFTER
      setIsCompact(isScrolled)
      if (!isScrolled) setOpenedOn(null) // the links are back at the top of the page
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function close() {
    setOpenedOn(null)
  }

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !isOpen) return
    close()
    buttonRef.current.focus()
  }

  // Closes it when the Tab key moves on to something behind it.
  function handleBlur({ currentTarget, relatedTarget }) {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) close()
  }

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- listens for its buttons and links
    <nav
      aria-label="Main"
      className={`${styles.menu} ${className}`}
      data-compact={isCompact || undefined}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="menu-items"
        onClick={() => setOpenedOn(isOpen ? null : visit)}
      >
        <HotDog className={styles.icon} aria-hidden="true" />
      </button>
      <div id="menu-items" className={styles.items}>
        <NavLink to="/work">work</NavLink>
        <NavLink to="/about">about</NavLink>
        <ThemeToggle />
      </div>
    </nav>
  )
}
