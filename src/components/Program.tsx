import { useTranslation } from 'react-i18next'
import { env } from '../config/env'

export default function Program() {
  const { t } = useTranslation()
  const defaultEvents = t('program.defaultEvents', { returnObjects: true }) as string[]

  return (
    <section className="program">
      <p className="section-label">{t('program.label')}</p>

      <ul className="program__timeline">
        {env.program.map((item, i) => (
          <li key={item.time} className="program__item">
            <span className="program__time">{item.time}</span>
            <span className="program__event">
              {item.event || defaultEvents[i] || '—'}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
