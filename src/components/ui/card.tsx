import type { ComponentProps } from 'react'
import styles from './card.module.scss'
export function Card({ className = '', ...props }: ComponentProps<'div'>) {
  return <div className={styles.card + ' ' + className} {...props} />
}
