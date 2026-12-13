'use client'

import { useRef, useSyncExternalStore, type PointerEvent, type ReactNode } from 'react'
import {
  LazyMotion,
  domMin,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import * as m from 'motion/react-m'
import { wave } from './wave'
import styles from './living-wave.module.scss'

const spring = { stiffness: 110, damping: 23 }
const motionAllowed = () => window.matchMedia('(prefers-reduced-motion: no-preference)')

function subscribe(notify: () => void) {
  const query = motionAllowed()
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

// Mount the frame loop only while visible. Keep the phase when scrolling away.
function WaveClock({ time }: { time: MotionValue<number> }) {
  useAnimationFrame((_, delta) => time.set(time.get() + delta * 0.00075))
  return null
}

type WaveLineProps = {
  index: number
  time: MotionValue<number>
  left: MotionValue<number>
  right: MotionValue<number>
}

function WaveLine({ index, time, left, right }: WaveLineProps) {
  const d = useTransform(() => wave(index, time.get(), left.get(), right.get()))
  return <m.path d={d} />
}

export function LivingWave({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref)
  const enabled = useSyncExternalStore(
    subscribe,
    () => motionAllowed().matches,
    () => false,
  )
  const time = useMotionValue(0)
  const left = useSpring(0, spring)
  const right = useSpring(0, spring)

  function move({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLDivElement>) {
    if (pointerType === 'touch') return
    const rect = currentTarget.getBoundingClientRect()
    const x = (clientX - rect.left) / rect.width
    const offset = ((clientY - rect.top) / rect.height - 0.5) * 124
    left.set(offset * (1 - x))
    right.set(offset * x)
  }

  function reset() {
    left.set(0)
    right.set(0)
  }

  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={enabled ? move : undefined}
      onPointerLeave={reset}
    >
      {visible && enabled && <WaveClock time={time} />}
      <LazyMotion features={domMin}>
        <svg
          className={styles.wave}
          aria-hidden="true"
          viewBox="0 0 1180 210"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 24 }, (_, index) => (
            <WaveLine key={index} index={index} time={time} left={left} right={right} />
          ))}
        </svg>
      </LazyMotion>
      {children}
    </div>
  )
}
