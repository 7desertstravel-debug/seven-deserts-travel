import { LANGUAGES } from '@/i18n/languages'

export function LanguageTabStrip({ active, onChange }: { active: string; onChange: (code: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => onChange(l.code)}
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase transition ${
            active === l.code ? 'bg-gold-500 text-white' : 'bg-sand-100 text-sand-600 hover:bg-sand-200'
          }`}
        >
          {l.code}
          {l.code === 'en' ? ' *' : ''}
        </button>
      ))}
    </div>
  )
}
