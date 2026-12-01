import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Globe } from 'lucide-react'
import { LANGUAGES, getLanguageLabel, normalizeLanguageCode, type LanguageCode } from '@/i18n/languages'

type LanguageSelectorProps = {
  transparent?: boolean
  variant?: 'desktop' | 'mobile'
  onSelect?: () => void
}

export function LanguageSelector({ transparent = false, variant = 'desktop', onSelect }: LanguageSelectorProps) {
  const { i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const current = normalizeLanguageCode(i18n.language)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onEscape)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onEscape)
    }
  }, [open])

  const selectLanguage = (code: LanguageCode) => {
    i18n.changeLanguage(code)
    setOpen(false)
    onSelect?.()
  }

  const triggerClass =
    variant === 'mobile'
      ? 'flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-start text-sand-700 hover:bg-sand-200/60'
      : `flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition ${
          transparent ? 'text-white/90 hover:bg-white/10' : 'text-sand-700 hover:bg-sand-200/80'
        }`

  const menuClass =
    variant === 'mobile'
      ? 'mt-1 max-h-64 overflow-y-auto rounded-xl border border-sand-200 bg-white py-1 shadow-lg'
      : `absolute end-0 top-full z-[60] mt-2 min-w-[11rem] overflow-hidden rounded-xl border py-1 shadow-xl ${
          transparent
            ? 'border-white/20 bg-sand-900/95 text-white backdrop-blur-xl'
            : 'border-sand-200 bg-white shadow-sand-900/10'
        }`

  const itemClass = (active: boolean) =>
    variant === 'mobile'
      ? `flex w-full items-center px-4 py-2.5 text-sm transition ${
          active ? 'bg-gold-50 font-semibold text-gold-700' : 'text-sand-700 hover:bg-sand-50'
        }`
      : `flex w-full items-center px-4 py-2.5 text-start text-sm transition ${
          active
            ? transparent
              ? 'bg-white/15 font-semibold text-gold-300'
              : 'bg-gold-50 font-semibold text-gold-700'
            : transparent
              ? 'text-white/90 hover:bg-white/10'
              : 'text-sand-700 hover:bg-sand-50'
        }`

  return (
    <div ref={rootRef} className={variant === 'mobile' ? 'px-0' : 'relative'}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={triggerClass}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
      >
        <span className="flex items-center gap-1.5">
          <Globe className="h-4 w-4 shrink-0" />
          <span>{getLanguageLabel(current)}</span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul className={menuClass} role="listbox" aria-label="Languages">
          {LANGUAGES.map((lang) => (
            <li key={lang.code} role="option" aria-selected={current === lang.code}>
              <button
                type="button"
                onClick={() => selectLanguage(lang.code)}
                className={itemClass(current === lang.code)}
              >
                {lang.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
