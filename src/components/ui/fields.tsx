import type { ComponentProps } from 'react'
import styles from './fields.module.scss'
export function Input({ label, ...props }: ComponentProps<'input'> & { label: string }) {
  return (
    <label className={styles.field}>
      {label}
      <input {...props} />
    </label>
  )
}
export function Textarea({ label, ...props }: ComponentProps<'textarea'> & { label: string }) {
  return (
    <label className={styles.field}>
      {label}
      <textarea {...props} />
    </label>
  )
}
