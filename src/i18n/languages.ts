export type LanguageCode =
  | 'en'
  | 'ar'
  | 'de'
  | 'fr'
  | 'it'
  | 'es'
  | 'zh'
  | 'ru'

export type LanguageOption = {
  code: LanguageCode
  label: string
  rtl?: boolean
}

/** Display order in the navbar language dropdown */
export const LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English' },
  { code: 'ar', label: 'العربية', rtl: true },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'it', label: 'Italiano' },
  { code: 'es', label: 'Español' },
  { code: 'zh', label: '中文（简体）' },
  { code: 'ru', label: 'Русский' },
]

export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code)

export function isRtlLanguage(lng: string): boolean {
  const base = lng.split('-')[0]
  return base === 'ar'
}

export function normalizeLanguageCode(lng: string): LanguageCode {
  const match = LANGUAGES.find((l) => l.code === lng)
  if (match) return match.code
  const byPrefix = LANGUAGES.find((l) => lng.startsWith(l.code))
  if (byPrefix) return byPrefix.code
  return 'en'
}

export function getLanguageLabel(code: string): string {
  return LANGUAGES.find((l) => l.code === code)?.label ?? 'English'
}
