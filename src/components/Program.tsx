import { useTranslation } from 'react-i18next'
import { env } from '../config/env'

export default function Program() {
  const { t } = useTranslation()

  if (env.program.length === 0) return null

  return (
    <section className="program">
      <p className="section-label">{t('program.label')}</p>

      <ul className="program__timeline">
        {env.program.map((item) => (
          <li key={`${item.time}-${item.event}`} className="program__item">
            <span className="program__time">{item.time}</span>
            <span className="program__event">{item.event}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
