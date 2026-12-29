import styles from './Columns.module.css'
import { TextList } from './TextList'

/** Cards side by side. Each has a heading, and text or a list. */
export function Columns({ columns }) {
  return (
    <div className={styles.columns}>
      {columns.map(({ heading, text, list }) => (
        <div key={heading}>
          <h3>{heading}</h3>
          {text && <p>{text}</p>}
          {list && <TextList items={list} />}
        </div>
      ))}
    </div>
  )
}
