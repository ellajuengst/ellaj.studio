import { useEffect, useRef, useState } from 'react'
import styles from './ZoomImage.module.css'

/** An image too detailed for the page: pressing it opens the full-size one over the whole window. */
export function ZoomImage({ image }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button type="button" className={styles.image} data-upright={image.height > image.width} onClick={() => setIsOpen(true)}>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" />
        <span className={styles.hint}>zoom in</span>
      </button>
      {isOpen && <Viewer image={image} onClose={() => setIsOpen(false)} />}
    </>
  )
}

/** Shows the whole image first. Pressing a spot moves in on it, and pressing again moves back out. */
function Viewer({ image, onClose }) {
  const dialogRef = useRef(null)
  const [spot, setSpot] = useState(null) // where it's zoomed in, as shares of the image's size

  useEffect(() => dialogRef.current.showModal(), [])

  useEffect(() => {
    if (!spot) return
    const dialog = dialogRef.current
    dialog.scrollTo(
      spot.x * dialog.scrollWidth - dialog.clientWidth / 2,
      spot.y * dialog.scrollHeight - dialog.clientHeight / 2,
    )
  }, [spot])

  function toggleZoom(event) {
    if (spot) return setSpot(null)
    const isKeyboard = event.detail === 0 // a click made with Enter or Space has no place
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    setSpot(isKeyboard ? { x: 0.5, y: 0.5 } : { x: (event.clientX - left) / width, y: (event.clientY - top) / height })
  }

  return (
    <dialog ref={dialogRef} className={styles.viewer} data-zoomed={Boolean(spot)} aria-label={image.alt} onClose={onClose}>
      <button type="button" className={styles.close} onClick={() => dialogRef.current.close()}>
        close
      </button>
      <button type="button" className={styles.fullSize} aria-label={spot ? 'Zoom out' : 'Zoom in'} onClick={toggleZoom}>
        <img src={image.fullSize} alt="" />
      </button>
    </dialog>
  )
}
