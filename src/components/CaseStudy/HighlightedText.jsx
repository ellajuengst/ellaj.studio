import styles from './HighlightedText.module.css'

/** Text where {{words in double braces}} are bold and in the project's color. */
export function HighlightedText({ text }) {
  // Splitting on the braces leaves the highlighted parts at the odd places.
  return text
    .split(/\{\{(.*?)\}\}/)
    .map((part, index) => (index % 2 ? <strong key={index} className={styles.highlight}>{part}</strong> : part))
}
