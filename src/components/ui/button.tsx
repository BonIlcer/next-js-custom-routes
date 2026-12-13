import type { ComponentProps } from 'react'
import { Icon } from './icons'
import styles from './button.module.scss'
type Props = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'md' | 'lg'
  glow?: boolean
  loading?: boolean
}
export function Button({
  variant = 'primary',
  size = 'md',
  glow = false,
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
      data-glow={glow || undefined}
      disabled={disabled || loading}
      aria-busy={loading}
    >
      {loading && <Icon name="loader" />}
      {children}
    </button>
  )
}
