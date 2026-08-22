export const env = {
  coupleNames: import.meta.env.VITE_COUPLE_NAMES || '',
  ownerNames: import.meta.env.VITE_OWNER_NAMES || '',
  weddingDate: import.meta.env.VITE_WEDDING_DATE || '',
  weddingTime: import.meta.env.VITE_WEDDING_TIME || '',
  venueName: import.meta.env.VITE_VENUE_NAME || '',
  venueMapUrl: import.meta.env.VITE_VENUE_MAP_URL || '',
  contactName: import.meta.env.VITE_CONTACT_NAME || '',
  contactLink: import.meta.env.VITE_CONTACT_LINK || '',
  dresscodeReferencesUrl: import.meta.env.VITE_DRESSCODE_REFERENCES_URL || '',
  musicUrl: import.meta.env.VITE_MUSIC_URL || '',

  // MAIN_HERO_IMAGE — ГЛАВНОЕ ФОТО МОЛОДОЖЁНОВ (ОВАЛЬНАЯ РАМКА)
  mainHeroImage: import.meta.env.VITE_MAIN_HERO_IMAGE || '',
  // FLOWERS_BACKGROUND_1 — ФОН СЕКЦИИ WELCOME (БЕЛЫЕ ЦВЕТЫ)
  flowersBackground: import.meta.env.VITE_FLOWERS_BACKGROUND_1 || '',
  // VENUE_IMAGE — ФОТО ПЛОЩАДКИ / УСАДЬБЫ
  venueImage: import.meta.env.VITE_VENUE_IMAGE || '',
  // DRESSCODE_BG_IMAGE — ФОН СЕКЦИИ DRESS-CODE (СТОЛ С СВЕЧАМИ)
  dresscodeBgImage: import.meta.env.VITE_DRESSCODE_BG_IMAGE || '',
  // RSVP_BG_IMAGE — ФОН СЕКЦИИ АНКЕТА (ПАРК / ЛЕС)
  rsvpBgImage: import.meta.env.VITE_RSVP_BG_IMAGE || '',

  program: [
    {
      time: import.meta.env.VITE_PROGRAM_TIME_1 || '15:30',
      event: import.meta.env.VITE_PROGRAM_EVENT_1 || '',
    },
    {
      time: import.meta.env.VITE_PROGRAM_TIME_2 || '16:00',
      event: import.meta.env.VITE_PROGRAM_EVENT_2 || '',
    },
    {
      time: import.meta.env.VITE_PROGRAM_TIME_3 || '22:30',
      event: import.meta.env.VITE_PROGRAM_EVENT_3 || '',
    },
  ],
} as const

export function getWeddingDateTime(): Date | null {
  if (!env.weddingDate) return null
  const time = env.weddingTime || '00:00'
  const parsed = new Date(`${env.weddingDate}T${time}:00`)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

export function formatWeddingDate(locale: string): string {
  const dt = getWeddingDateTime()
  if (!dt) return env.weddingDate || '—'
  return dt.toLocaleDateString(locale === 'kk' ? 'kk-KZ' : 'ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}
