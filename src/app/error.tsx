'use client'

import { Button } from '@/components/ui/button'
import styles from './page.module.scss'
export default function LoadError() {
  return (
    <div className={styles.state}>
      <h1>Не удалось загрузить страницу</h1>
      <Button onClick={() => window.location.reload()}>Повторить</Button>
    </div>
  )
}
