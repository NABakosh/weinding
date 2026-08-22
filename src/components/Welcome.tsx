import { useTranslation } from 'react-i18next'
import i18n from '../i18n'
import { env, formatWeddingDate } from '../config/env'
import Countdown from './Countdown'
import LaceDivider from './LaceDivider'

export default function Welcome() {
  const { t } = useTranslation()
  const locale = i18n.language

  const bgStyle = env.flowersBackground
    ? { backgroundImage: `url(${env.flowersBackground})` }
    : undefined

  return (
    <section className="welcome" style={bgStyle}>
      {/* FLOWERS_BACKGROUND_1 — ФОН СЕКЦИИ WELCOME (БЕЛЫЕ ЦВЕТЫ) */}
      {!env.flowersBackground && (
        <div className="welcome__bg-placeholder">FLOWERS_BACKGROUND_1</div>
      )}
      <div className="welcome__overlay" />

      <h2 className="welcome__title">{t('welcome.title')}</h2>

      <div className="welcome__card">
        <p className="welcome__greeting">{t('welcome.greeting')}</p>
        <p className="welcome__date">{formatWeddingDate(locale)}</p>
        <Countdown />
      </div>

      <LaceDivider />
    </section>
  )
}
