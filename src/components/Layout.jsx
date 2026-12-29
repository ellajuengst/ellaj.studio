import { useState } from 'react'
import { Outlet, ScrollRestoration, useMatch } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'
import styles from './Layout.module.css'
import { LineJourney } from './LineJourney/LineJourney'

/**
 * The frame around every page: header, page content, footer. The home and
 * about pages end with contact details of their own, so there the footer is left out.
 */
export function Layout() {
  const isHome = Boolean(useMatch('/'))
  const isAbout = Boolean(useMatch('/about'))
  const [journey, setJourney] = useState(null) // where the home page's line sets off from

  return (
    <div className={styles.layout}>
      <a className={styles.skipLink} href="#main">
        Skip to content
      </a>
      <Header isHome={isHome} />
      <main id="main" className={isHome ? `${styles.main} ${styles.home}` : styles.main} tabIndex={-1}>
        <Outlet context={{ startJourney: setJourney }} />
      </main>
      {!isHome && !isAbout && <Footer />}
      {journey && <LineJourney start={journey} onEnd={setJourney} />}
      <ScrollRestoration />
    </div>
  )
}
