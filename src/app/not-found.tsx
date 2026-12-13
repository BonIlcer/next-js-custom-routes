import styles from './page.module.scss'
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className={styles.state}>
      <h1>Страница не найдена</h1>
      <Link href="/">Все посты</Link>
    </div>
  )
}
