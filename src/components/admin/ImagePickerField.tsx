import { useState } from 'react'
import { ImageOff, X } from 'lucide-react'
import { ImageLibrary } from '@/components/admin/ImageLibrary'

export function ImagePickerField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string | null | undefined
  onChange: (url: string | null) => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <p className="mb-1.5 block text-sm font-medium text-sand-700">{label}</p>
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-sand-200 bg-sand-50">
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImageOff className="h-5 w-5 text-sand-300" />
          )}
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-sand-300 px-4 py-2 text-sm font-medium text-sand-700 transition hover:bg-sand-100"
        >
          {open ? 'Close' : value ? 'Change Image' : 'Choose Image'}
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange(null)}
            className="flex items-center gap-1 text-sm text-sand-400 hover:text-red-600"
          >
            <X className="h-3.5 w-3.5" />
            Remove
          </button>
        )}
      </div>

      {open && (
        <div className="mt-4 rounded-2xl border border-sand-200 bg-sand-50 p-4">
          <ImageLibrary
            selectedUrl={value ?? undefined}
            onSelect={(url) => {
              onChange(url)
              setOpen(false)
            }}
          />
        </div>
      )}
    </div>
  )
}
