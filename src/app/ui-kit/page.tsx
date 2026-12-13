import { Avatar } from '@/components/ui/avatar'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Input, Textarea } from '@/components/ui/fields'
import { Icon } from '@/components/ui/icons'
import { Masthead } from '@/components/ui/masthead'
import { ButtonSamples } from './button-samples'
import styles from './page.module.scss'

export const metadata = { title: 'UI Kit · Лента постов', robots: { index: false } }
const colors = ['canvas', 'surface', 'action', 'accent', 'text', 'muted', 'danger']
const icons = ['back', 'forward', 'open', 'down', 'message', 'check', 'loader'] as const
export default function Kit() {
  return (
    <div className={styles.kit}>
      <label className={styles.switch}>
        <input type="checkbox" /> Светлая тема
      </label>
      <Masthead label="CyberYozh · Design system">UI Kit</Masthead>
      <section>
        <h2>Палитра</h2>
        <div className={styles.colors}>
          {colors.map((name) => (
            <div key={name}>
              <span style={{ background: 'var(--' + name + ')' }} />
              {name}
            </div>
          ))}
        </div>
      </section>
      <div className={styles.columns}>
        <section>
          <h2>Кнопки</h2>
          <Card>
            <ButtonSamples />
          </Card>
        </section>
        <section>
          <h2>Карточка поста</h2>
          <Card className={styles.sample}>
            <span>Публикация 01</span>
            <h3>Как устроена лента постов</h3>
            <p>
              Новые публикации подгружаются по мере чтения. При возврате из поста сохраняется
              позиция в ленте.
            </p>
            <Link href="/">
              Перейти к ленте <Icon name="forward" size={16} />
            </Link>
          </Card>
        </section>
        <section>
          <h2>Поля ввода</h2>
          <Card className={styles.sample}>
            <Input label="Имя" placeholder="Алексей" />
            <Input
              label="Email"
              type="email"
              aria-invalid="true"
              defaultValue="alex@"
              aria-describedby="error"
            />
            <small id="error">Укажите домен после @</small>
            <Textarea label="Комментарий" rows={3} placeholder="Напишите комментарий…" />
          </Card>
        </section>
        <section>
          <h2>Типографика</h2>
          <Card className={styles.sample}>
            <strong>Golos Text</strong>
            <h3>Заголовок карточки · 19 / 600</h3>
            <p>Основной текст · 16 / 400</p>
            <span>Подпись · 14 / 400</span>
          </Card>
          <h2>Аватары</h2>
          <div className={styles.avatars}>
            {[1, 2, 3, 4, 5, 6].map((id) => (
              <Avatar key={id} seed={`user-${id}`} />
            ))}
          </div>
          <h2>Иконки</h2>
          <div className={styles.icons}>
            {icons.map((name) => (
              <span key={name}>
                <Icon name={name} />
                {name}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
