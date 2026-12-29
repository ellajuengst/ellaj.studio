import { Contact } from '../components/HomeScene/Contact'
import { FeaturedWork } from '../components/HomeScene/FeaturedWork'
import { HomeScene } from '../components/HomeScene/HomeScene'
import { PageTitle } from '../components/PageTitle'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <div className={styles.page}>
      <PageTitle />
      <HomeScene />
      <FeaturedWork />
      <Contact />
    </div>
  )
}
