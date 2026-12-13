import { useSyncExternalStore } from 'react'

const motionAllowed = () => window.matchMedia('(prefers-reduced-motion: no-preference)')

function subscribe(notify: () => void) {
  const query = motionAllowed()
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}

export function useMotionAllowed() {
  return useSyncExternalStore(
    subscribe,
    () => motionAllowed().matches,
    () => false,
  )
}
