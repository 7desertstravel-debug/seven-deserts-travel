import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import ar from './locales/ar.json'
import de from './locales/de.json'
import fr from './locales/fr.json'
import it from './locales/it.json'
import es from './locales/es.json'
import zh from './locales/zh.json'
import ru from './locales/ru.json'
import { isRtlLanguage, normalizeLanguageCode } from './languages'

const saved = normalizeLanguageCode(localStorage.getItem('lang') ?? 'en')

function applyDocumentLanguage(lng: string) {
  document.documentElement.lang = lng
  document.documentElement.dir = isRtlLanguage(lng) ? 'rtl' : 'ltr'
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
    de: { translation: de },
    fr: { translation: fr },
    it: { translation: it },
    es: { translation: es },
    zh: { translation: zh },
    ru: { translation: ru },
  },
  lng: saved,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

i18n.on('languageChanged', (lng) => {
  const code = normalizeLanguageCode(lng)
  applyDocumentLanguage(code)
  localStorage.setItem('lang', code)
})

applyDocumentLanguage(saved)

export default i18n
