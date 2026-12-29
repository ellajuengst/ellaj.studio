import { useId, useRef, useState } from 'react'
import styles from './Tabs.module.css'

/** How far each key moves in the list. */
const STEPS = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }

/** A numbered list on the left; what you choose shows on the right. */
export function Tabs({ name, tabs, renderTab }) {
  const [chosen, setChosen] = useState(0)
  const buttonRefs = useRef([])
  const id = useId()

  function handleKeyDown(event) {
    const step = STEPS[event.key]
    if (!step) return
    event.preventDefault()
    const next = (chosen + step + tabs.length) % tabs.length
    setChosen(next)
    buttonRefs.current[next].focus()
  }

  return (
    <div className={styles.tabs}>
      <div className={styles.list} role="tablist" aria-label={name}>
        {tabs.map(({ label }, index) => (
          <button
            key={label}
            ref={(button) => {
              buttonRefs.current[index] = button
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            className={styles.tab}
            aria-selected={index === chosen}
            aria-controls={`${id}-panel`}
            tabIndex={index === chosen ? 0 : -1}
            onClick={() => setChosen(index)}
            onKeyDown={handleKeyDown}
          >
            <span className={styles.number} aria-hidden="true">
              {index + 1}
            </span>
            {label}
          </button>
        ))}
      </div>
      {/* With the key, it fades in again for each tab. */}
      <div
        key={chosen}
        className={styles.panel}
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${chosen}`}
        tabIndex={0}
      >
        {renderTab(tabs[chosen])}
      </div>
    </div>
  )
}
