import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { env } from '../config/env'
import LaceDivider from './LaceDivider'
import LanguageSwitcher from './LanguageSwitcher'

const PLAY_DURATION_MS = 2 * 60 * 1000

export default function Hero() {
  const { t } = useTranslation()
  const audioRef = useRef<HTMLAudioElement>(null)
  const stopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [playing, setPlaying] = useState(false)

  const clearStopTimeout = () => {
    if (stopTimeoutRef.current) {
      clearTimeout(stopTimeoutRef.current)
      stopTimeoutRef.current = null
    }
  }

  const stopMusic = () => {
    const audio = audioRef.current
    if (audio) audio.pause()
    setPlaying(false)
    clearStopTimeout()
  }

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio || !env.musicUrl) return

    clearStopTimeout()
    audio.currentTime = 0
    audio
      .play()
      .then(() => {
        setPlaying(true)
        stopTimeoutRef.current = setTimeout(stopMusic, PLAY_DURATION_MS)
      })
      .catch(() => setPlaying(false))
  }

  useEffect(() => {
    startMusic()
    return clearStopTimeout
  }, [])

  return (
    <section className="hero">
      <div className="hero__top">
        <LanguageSwitcher />
      </div>

      <div className="hero__content">
        <p className="hero__script hero__wedding-day">{t('hero.weddingDay')}</p>
        <h1 className="hero__names">{env.coupleNames || '—'}</h1>

        <div className="hero__frame">
          {/* MAIN_HERO_IMAGE — ГЛАВНОЕ ФОТО МОЛОДОЖЁНОВ (ОВАЛЬНАЯ РАМКА) */}
          {env.mainHeroImage ? (
            <img src={env.mainHeroImage} alt="" className="hero__photo" />
          ) : (
            <div className="hero__photo-placeholder">
              <span>MAIN_HERO_IMAGE</span>
            </div>
          )}
        </div>

        <button
          type="button"
          className={`hero__vinyl ${playing ? 'hero__vinyl--playing' : ''}`}
          onClick={startMusic}
          aria-label="Play music"
        >
          <svg viewBox="0 0 80 80" className="hero__vinyl-icon">
            <circle cx="40" cy="40" r="38" fill="#2c3e2d" stroke="#c9a84c" strokeWidth="2" />
            <circle cx="40" cy="40" r="28" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.5" />
            <circle cx="40" cy="40" r="18" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.5" />
            <circle cx="40" cy="40" r="8" fill="#c9a84c" />
            <circle cx="40" cy="40" r="3" fill="#2c3e2d" />
          </svg>
        </button>
        <p className="hero__music-hint">{t('hero.musicHint')}</p>
      </div>

      {env.musicUrl && <audio ref={audioRef} src={env.musicUrl} />}

      <LaceDivider />
    </section>
  )
}
