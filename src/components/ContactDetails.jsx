import { SITE } from '../content/site'
import styles from './ContactDetails.module.css'

/** How to get in touch, in a table whose lines reach the window's sides. */
export function ContactDetails({ headingId }) {
  return (
    <div className={styles.details}>
      <h2 id={headingId}>contact me!</h2>
      <dl>
        {SITE.contact.map(({ label, color, text, href }) => (
          <div key={label} className={styles.row}>
            <dt style={{ color: `var(--color-${color})` }}>{label}</dt>
            <dd>
              {/* The email address opens an email instead, so a new tab would stay empty. */}
              <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
                {text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
