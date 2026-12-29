import { Columns } from './Columns'
import { PinnedImage } from './PinnedImage'
import styles from './TabContent.module.css'
import { TextList } from './TextList'
import { ZoomImage } from './ZoomImage'

/** What a tab shows: whichever of these its content has. */
export function TabContent({ tab }) {
  const { note, text, photo, columns, image, pins, listTitle, list, isNumbered } = tab

  if (photo) {
    return (
      <div className={styles.person}>
        <div>
          <p className={styles.note}>{note}</p>
          <p>{text}</p>
        </div>
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
      </div>
    )
  }

  return (
    <>
      {columns && <Columns columns={columns} />}
      {image && (image.fullSize ? <ZoomImage image={image} /> : <PinnedImage image={image} text={text} pins={pins} />)}
      {listTitle && <h3 className={styles.listTitle}>{listTitle}</h3>}
      {list && <TextList items={list} isNumbered={isNumbered} />}
    </>
  )
}
