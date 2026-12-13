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
type TextareaProps = ComponentProps<'textarea'> &
  ({ label: string } | { label?: never; 'aria-label': string })

export function Textarea({ label, ...props }: TextareaProps) {
  return (
    <label className={styles.field}>
      {label}
      <textarea {...props} />
    </label>
  )
}
