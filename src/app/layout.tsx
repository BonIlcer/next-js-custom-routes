import '@fontsource-variable/golos-text'
import '@/styles/globals.scss'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import styles from './page.module.scss'
import { FeedQueryProvider } from './_providers/feed-query-provider'
import { FeedNavigationProvider } from './_providers/feed-navigation-provider'

export const metadata: Metadata = { title: 'Лента постов' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <FeedQueryProvider>
          <FeedNavigationProvider>
            <main className={styles.page}>{children}</main>
          </FeedNavigationProvider>
        </FeedQueryProvider>
      </body>
    </html>
  )
}
