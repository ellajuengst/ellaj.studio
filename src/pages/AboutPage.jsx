import { AboutScene } from '../components/AboutScene/AboutScene'
import { AboutStory } from '../components/AboutStory/AboutStory'
import { PageTitle } from '../components/PageTitle'
import styles from './AboutPage.module.css'

export function AboutPage() {
  return (
    <div className={styles.page}>
      <PageTitle>About</PageTitle>
      <AboutScene />
      <AboutStory />
    </div>
  )
}
