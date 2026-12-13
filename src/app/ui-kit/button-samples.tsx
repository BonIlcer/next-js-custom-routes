'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Icon } from '@/components/ui/icons'
import styles from './page.module.scss'
export function ButtonSamples() {
  const [selected, setSelected] = useState('Нажмите кнопку для проверки')
  return (
    <div className={styles.buttons}>
      <Button size="lg" glow onClick={() => setSelected('Большая · lg · glow')}>
        Большая <Icon name="forward" />
      </Button>
      <Button onClick={() => setSelected('Основная · primary')}>Основная</Button>
      <Button variant="secondary" onClick={() => setSelected('Вторичная · secondary')}>
        Вторичная
      </Button>
      <Button variant="ghost" onClick={() => setSelected('Текстовая · ghost')}>
        Текстовая
      </Button>
      <Button loading>Загрузка…</Button>
      <Button disabled>Недоступна</Button>
      <span role="status">{selected}</span>
    </div>
  )
}
