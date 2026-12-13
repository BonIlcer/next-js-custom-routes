'use client'

import type { PointerEvent, ReactNode } from 'react'
import { useMotionTemplate, useSpring, type MotionStyle } from 'motion/react'
import * as m from 'motion/react-m'
import { Card } from '@/components/ui/card'
import styles from './spotlight.module.scss'

const MotionCard = m.create(Card)
const spring = { stiffness: 500, damping: 32, mass: 0.5 }

export function SpotlightCard({ children, className }: { children: ReactNode; className: string }) {
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)
  const position = useMotionTemplate`${x}px ${y}px`

  function track({
    currentTarget,
    clientX,
    clientY,
    pointerType,
    type,
  }: PointerEvent<HTMLDivElement>) {
    if (pointerType === 'touch') return
    const rect = currentTarget.getBoundingClientRect()
    const update = type === 'pointerenter' ? 'jump' : 'set'
    x[update](clientX - rect.left)
    y[update](clientY - rect.top)
  }

  return (
    <MotionCard
      className={styles.spotlight + ' ' + className}
      style={{ '--spot': position } as MotionStyle}
      onPointerEnter={track}
      onPointerMove={track}
    >
      {children}
    </MotionCard>
  )
}
