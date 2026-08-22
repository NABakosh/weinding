import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { env } from '../config/env'
import LaceDivider from './LaceDivider'

const WEBHOOK_URL = 'https://hook.eu1.make.com/9u4sdhk14wb6ib1xl5i616g9xld7d2t2'

type PresenceKey = 'yes' | 'plusOne' | 'no'

export default function RsvpForm() {
  const { t } = useTranslation()
  const [name, setName] = useState('')
  const [presence, setPresence] = useState<PresenceKey | ''>('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const presenceOptions: { key: PresenceKey; label: string }[] = [
    { key: 'yes', label: t('rsvp.presenceOptions.yes') },
    { key: 'plusOne', label: t('rsvp.presenceOptions.plusOne') },
    { key: 'no', label: t('rsvp.presenceOptions.no') },
  ]

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !presence) return

    setStatus('sending')
    const selectedLabel = presenceOptions.find((o) => o.key === presence)?.label ?? presence

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          presence: selectedLabel,
        }),
      })

      if (!res.ok) throw new Error('Failed')
      setStatus('success')
      setName('')
      setPresence('')
    } catch {
      setStatus('error')
    }
  }

  const bgStyle = env.rsvpBgImage
    ? { backgroundImage: `url(${env.rsvpBgImage})` }
    : undefined

  return (
    <section className="rsvp" id="rsvp" style={bgStyle}>
      {/* RSVP_BG_IMAGE — ФОН СЕКЦИИ АНКЕТА (ПАРК / ЛЕС) */}
      {!env.rsvpBgImage && (
        <div className="rsvp__bg-placeholder">RSVP_BG_IMAGE</div>
      )}
      <div className="rsvp__overlay" />

      <h2 className="rsvp__title">{t('rsvp.title')}</h2>

      <form className="rsvp__card" onSubmit={handleSubmit}>
        <p className="rsvp__intro">{t('rsvp.intro')}</p>

        <label className="rsvp__field">
          <span className="rsvp__label">{t('rsvp.nameLabel')}</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('rsvp.namePlaceholder')}
            required
            className="rsvp__input"
          />
        </label>

        <fieldset className="rsvp__field">
          <legend className="rsvp__label">{t('rsvp.presenceLabel')}</legend>
          {presenceOptions.map(({ key, label }) => (
            <label key={key} className="rsvp__radio">
              <input
                type="radio"
                name="presence"
                value={key}
                checked={presence === key}
                onChange={() => setPresence(key)}
                required
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>

        <button
          type="submit"
          className="btn-submit"
          disabled={status === 'sending'}
        >
          {status === 'sending' ? t('rsvp.sending') : t('rsvp.submit')}
        </button>

        {status === 'success' && (
          <p className="rsvp__message rsvp__message--success">{t('rsvp.success')}</p>
        )}
        {status === 'error' && (
          <p className="rsvp__message rsvp__message--error">{t('rsvp.error')}</p>
        )}
      </form>

      <LaceDivider />
    </section>
  )
}
