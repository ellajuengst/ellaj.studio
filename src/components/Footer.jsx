import { SITE } from '../content/site'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer>
      <ul className={styles.links}>
        {SITE.contact.map(({ label, color, text, href }) => (
          <li key={label} style={{ color: `var(--color-${color})` }}>
            {/* The email address opens an email instead, so a new tab would stay empty. */}
            <a
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              aria-label={`${label}: ${text}`}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
