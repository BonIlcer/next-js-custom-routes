import type { Metadata } from "next";
import type { ReactNode } from "react";
import styles from "./page.module.scss";

export const metadata: Metadata = { title: "Лента постов" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <main className={styles.page}>{children}</main>
      </body>
    </html>
  );
}
