import type { ReactNode } from 'react'
import styles from './masthead.module.scss'
export function Masthead({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.hero}>
      <svg aria-hidden="true" viewBox="0 0 1180 210" preserveAspectRatio="none">
        {Array.from({ length: 24 }, (_, i) => (
          <path
            key={i}
            d={`M-5 ${50 + i * 6} C180 ${-130 + i * 13} 270 ${270 - i * 5} 590 120 S980 ${-90 + i * 13} 1185 ${164 - i * 5}`}
          />
        ))}
      </svg>
      <span>{label}</span>
      <h1>{children}</h1>
    </div>
  )
}
