/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_COUPLE_NAMES: string
  readonly VITE_OWNER_NAMES: string
  readonly VITE_WEDDING_DATE: string
  readonly VITE_WEDDING_TIME: string
  readonly VITE_VENUE_NAME: string
  readonly VITE_VENUE_MAP_URL: string
  readonly VITE_PROGRAM_TIME_1: string
  readonly VITE_PROGRAM_EVENT_1: string
  readonly VITE_PROGRAM_TIME_2: string
  readonly VITE_PROGRAM_EVENT_2: string
  readonly VITE_PROGRAM_TIME_3: string
  readonly VITE_PROGRAM_EVENT_3: string
  readonly VITE_CONTACT_NAME: string
  readonly VITE_CONTACT_LINK: string
  readonly VITE_DRESSCODE_REFERENCES_URL: string
  readonly VITE_MUSIC_URL: string
  readonly VITE_MAIN_HERO_IMAGE: string
  readonly VITE_FLOWERS_BACKGROUND_1: string
  readonly VITE_VENUE_IMAGE: string
  readonly VITE_DRESSCODE_BG_IMAGE: string
  readonly VITE_RSVP_BG_IMAGE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
