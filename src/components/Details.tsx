import { useTranslation } from 'react-i18next'

export default function Details() {
  const { t } = useTranslation()

  return (
    <section className="details">
      <p className="section-label">{t('details.label')}</p>

      <div className="details__block">
        <h3 className="details__title">{t('details.giftsTitle')}</h3>
        <p className="details__text">{t('details.giftsText')}</p>
      </div>
    </section>
  )
}
