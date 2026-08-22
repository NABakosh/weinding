import { useTranslation } from 'react-i18next'
import { env } from '../config/env'
import LaceDivider from './LaceDivider'

const DRESS_COLORS = ['#f5f0e8', '#d4c4a8', '#a8b5a0', '#8a9aab', '#5a5a5a', '#3d3d3d']

export default function DressCode() {
  const { t } = useTranslation()

  const bgStyle = env.dresscodeBgImage
    ? { backgroundImage: `url(${env.dresscodeBgImage})` }
    : undefined

  return (
    <section className="dresscode" style={bgStyle}>
      {/* DRESSCODE_BG_IMAGE — ФОН СЕКЦИИ DRESS-CODE (СТОЛ С СВЕЧАМИ) */}
      {!env.dresscodeBgImage && (
        <div className="dresscode__bg-placeholder">DRESSCODE_BG_IMAGE</div>
      )}
      <div className="dresscode__overlay" />

      <div className="dresscode__card">
        <p className="dresscode__label">{t('dresscode.label')}</p>
        <p className="dresscode__text">{t('dresscode.text')}</p>

        <div className="dresscode__swatches">
          {DRESS_COLORS.map((color) => (
            <span key={color} className="dresscode__swatch" style={{ backgroundColor: color }} />
          ))}
        </div>

        {env.dresscodeReferencesUrl && (
          <a
            href={env.dresscodeReferencesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            {t('dresscode.references')}
          </a>
        )}
      </div>

      <LaceDivider />
    </section>
  )
}
