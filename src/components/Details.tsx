import { useTranslation } from 'react-i18next'
import { env } from '../config/env'

export default function Details() {
  const { t } = useTranslation()

  return (
    <section className="details">
      <p className="section-label">{t('details.label')}</p>

      <div className="details__block">
        <h3 className="details__title">{t('details.giftsTitle')}</h3>
        <p className="details__text">{t('details.giftsText')}</p>
      </div>

      <div className="details__block">
        <h3 className="details__title">{t('details.contactsTitle')}</h3>
        <p className="details__text">
          {t('details.contactsText', { name: env.contactName || '—' })}
        </p>
        {env.contactLink && (
          <a
            href={env.contactLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            {t('details.write')}
          </a>
        )}
      </div>
    </section>
  )
}
