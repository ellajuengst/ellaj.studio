import { HighlightedText } from './HighlightedText'
import styles from './TextList.module.css'

export function TextList({ items, isNumbered }) {
  const List = isNumbered ? 'ol' : 'ul'
  return (
    <List className={styles.list}>
      {items.map((item) => (
        <li key={item}>
          <HighlightedText text={item} />
        </li>
      ))}
    </List>
  )
}
