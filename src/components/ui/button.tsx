import type { ComponentProps } from 'react'
import { Icon } from './icons'
import styles from './button.module.scss'
type Props = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  loading?: boolean
}
export function Button({
  variant = 'primary',
  size = 'md',
  loading,
  disabled,
  type = 'button',
  className = '',
  children,
  ...props
}: Props) {
  return (
    <button
      {...props}
      type={type}
      className={[styles.button, styles[variant], styles[size], className].join(' ')}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading && <Icon name="loader" />}
      {children}
    </button>
  )
}
