import { useTranslation } from 'react-i18next'
import { env } from '../config/env'

export default function Location() {
  const { t } = useTranslation()

  return (
    <section className="location">
      <p className="section-label">{t('location.label')}</p>

      <div className="location__image-wrap">
        {/* VENUE_IMAGE — ФОТО ПЛОЩАДКИ / УСАДЬБЫ */}
        {env.venueImage ? (
          <img src={env.venueImage} alt="" className="location__image" />
        ) : (
          <div className="location__image-placeholder">VENUE_IMAGE</div>
        )}
      </div>

      <h3 className="location__name">{env.venueName || '—'}</h3>
      {env.venueAddress && (
        <p className="location__address">{env.venueAddress}</p>
      )}

      {env.venueMapUrl && (
        <a
          href={env.venueMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          {t('location.openMap')}
        </a>
      )}
    </section>
  )
}
