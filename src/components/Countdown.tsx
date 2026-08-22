import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getWeddingDateTime } from '../config/env'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

function calcTimeLeft(target: Date): TimeLeft {
  const diff = target.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function Countdown() {
  const { t } = useTranslation()
  const target = getWeddingDateTime()
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    target ? calcTimeLeft(target) : { days: 0, hours: 0, minutes: 0, seconds: 0 },
  )

  useEffect(() => {
    if (!target) return
    const id = setInterval(() => setTimeLeft(calcTimeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  if (!target) return null

  const units = [
    { value: timeLeft.days, label: t('welcome.countdown.days') },
    { value: timeLeft.hours, label: t('welcome.countdown.hours') },
    { value: timeLeft.minutes, label: t('welcome.countdown.minutes') },
    { value: timeLeft.seconds, label: t('welcome.countdown.seconds') },
  ]

  return (
    <div className="countdown">
      <p className="countdown__label">{t('welcome.countdown.label')}</p>
      <div className="countdown__grid">
        {units.map(({ value, label }) => (
          <div key={label} className="countdown__unit">
            <span className="countdown__value">{String(value).padStart(2, '0')}</span>
            <span className="countdown__unit-label">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
