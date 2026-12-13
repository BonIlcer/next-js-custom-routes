'use client'

import { Icon } from '@/components/ui/icons'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useFeedNavigation } from '../_providers/feed-navigation-provider'

export function BackToFeedLink() {
  const router = useRouter()
  const { canReturnToFeed } = useFeedNavigation()

  return (
    <Link
      href="/"
      replace
      onNavigate={(event) => {
        if (canReturnToFeed) {
          event.preventDefault()
          router.back()
        }
      }}
    >
      <Icon name="back" />
      Назад
    </Link>
  )
}
