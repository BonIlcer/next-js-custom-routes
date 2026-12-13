import type { ReactNode } from 'react'
import { LivingWave } from '../effects/living-wave/living-wave'
import styles from './masthead.module.scss'

export function Masthead({ label, children }: { label: string; children: ReactNode }) {
  return (
    <LivingWave className={styles.hero}>
      <span>{label}</span>
      <h1>{children}</h1>
    </LivingWave>
  )
}
