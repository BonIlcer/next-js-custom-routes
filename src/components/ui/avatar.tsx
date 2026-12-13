import { memo } from 'react'
import { createAvatar } from '@dicebear/core'
import * as bottts from '@dicebear/bottts'

export const Avatar = memo(function Avatar({ seed, size = 36 }: { seed: string; size?: number }) {
  const src = createAvatar(bottts, {
    seed: seed.trim().toLowerCase(),
    backgroundColor: ['dcffaa', 'b9b5ff', 'ffc9ac', 'a0ebf6', 'ffb9d9', 'ffe49d'],
    scale: 85,
    radius: 50,
  }).toDataUri()

  return <img src={src} alt="" width={size} height={size} style={{ flexShrink: 0 }} />
})
