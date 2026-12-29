import photoBooth from '../../assets/photos/photo-booth.webp'
import tape from '../../assets/photos/tape.webp'
import { ContactDetails } from '../ContactDetails'
import styles from './AboutContact.module.css'

/** The end of the about page: how to get in touch, with a photo taped on. */
export function AboutContact() {
  return (
    <section className={styles.contact} aria-labelledby="contact">
      <ContactDetails headingId="contact" />
      <div className={styles.photo}>
        <img
          src={photoBooth}
          width="640"
          height="1729"
          alt="Ella twice in a photobooth strip, laughing behind one hand, and smiling with a tilted head"
        />
        <img src={tape} width="560" height="196" alt="" className={styles.tape} />
      </div>
    </section>
  )
}
