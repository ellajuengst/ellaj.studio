import styles from './Overlap.module.css'

/**
 * A sentence in three parts, and three balls. With the sentence's second part a ball grows
 * out of nothing. With the third, two more balls roll in from the sides and overlap with
 * it, as a Venn diagram.
 * HomeScene.jsx moves it all along with the scrolling. It gets the parts in partRefs.
 */
export function Overlap({ partRefs }) {
  const getPartProps = (name) => ({
    className: styles.part,
    ref: (part) => {
      partRefs.current[name] = part
    },
  })

  return (
    <>
      <p className={styles.sentence}>
        <span {...getPartProps('fields')}>
          my skills sort into <span className={styles.graphic}>fields</span>,
        </span>{' '}
        <span {...getPartProps('work')}>
          but I do my best <span className={styles.digital}>work</span>
        </span>{' '}
        <span {...getPartProps('overlap')}>
          where they <span className={styles.branding}>overlap</span>
        </span>
      </p>

      <div className={styles.balls} aria-hidden="true">
        <span className={`${styles.side} ${styles.graphic}`} />
        <span className={`${styles.side} ${styles.branding}`} />
        <span className={`${styles.top} ${styles.digital}`} />
        {/* See-through copies, which only show where they tint another ball. */}
        <span className={`${styles.side} ${styles.tint} ${styles.graphic}`} />
        <span className={`${styles.side} ${styles.tint} ${styles.branding}`} />
      </div>
    </>
  )
}
