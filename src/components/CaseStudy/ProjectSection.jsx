import { Columns } from './Columns'
import { HighlightedText } from './HighlightedText'
import styles from './ProjectSection.module.css'
import { TabContent } from './TabContent'
import { Tabs } from './Tabs'
import { TextList } from './TextList'
import { ZoomImage } from './ZoomImage'

/**
 * One part of a case study: a heading with text, then whichever of these its content has.
 * README.md lists them.
 */
export function ProjectSection({ section }) {
  const { heading, note, paragraphs, quote, list, isNumbered, isBoxed, columns, tabs, image } = section
  const hasText = Boolean(paragraphs || quote || list)

  return (
    <section className={styles.section}>
      {heading && (
        <div className={styles.text} data-boxed={isBoxed} data-wide={!hasText}>
          <h2>{heading}</h2>
          {note && <p className={styles.note}>{note}</p>}
          {quote && <p className={styles.quote}>{quote}</p>}
          {paragraphs?.map((paragraph) => (
            <p key={paragraph}>
              <HighlightedText text={paragraph} />
            </p>
          ))}
          {list && <TextList items={list} isNumbered={isNumbered} />}
        </div>
      )}

      {columns && <Columns columns={columns} />}
      {tabs && <Tabs name={heading} tabs={tabs} renderTab={(tab) => <TabContent tab={tab} />} />}
      {image && (image.fullSize ? <ZoomImage image={image} /> : <Picture image={image} />)}
    </section>
  )
}

function Picture({ image }) {
  return (
    <img
      className={styles.image}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
    />
  )
}
