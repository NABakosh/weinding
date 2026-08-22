import { useTranslation } from 'react-i18next'
import i18n from '../i18n'

export default function LanguageSwitcher() {
  const { t, i18n: i18nInstance } = useTranslation()
  const current = i18nInstance.language

  const switchLang = (lang: 'ru' | 'kk') => {
    i18n.changeLanguage(lang)
    document.documentElement.lang = lang
  }

  return (
    <div className="lang-switcher">
      <button
        type="button"
        className={`lang-switcher__btn ${current === 'ru' ? 'lang-switcher__btn--active' : ''}`}
        onClick={() => switchLang('ru')}
      >
        {t('lang.ru')}
      </button>
      <span className="lang-switcher__sep">|</span>
      <button
        type="button"
        className={`lang-switcher__btn ${current === 'kk' ? 'lang-switcher__btn--active' : ''}`}
        onClick={() => switchLang('kk')}
      >
        {t('lang.kk')}
      </button>
    </div>
  )
}
