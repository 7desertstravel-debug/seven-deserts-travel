import { useEffect, useRef, useState } from 'react'
import { Check, Loader2, Upload } from 'lucide-react'
import { supabase } from '@/lib/supabase'

const BUCKET = 'site-media'

type StoredImage = { name: string; url: string }

export function ImageLibrary({
  onSelect,
  selectedUrl,
}: {
  onSelect?: (url: string) => void
  selectedUrl?: string
}) {
  const [images, setImages] = useState<StoredImage[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const load = async () => {
    const client = supabase
    if (!client) {
      setLoading(false)
      return
    }
    setLoading(true)
    const { data, error: listError } = await client.storage.from(BUCKET).list('', {
      sortBy: { column: 'created_at', order: 'desc' },
    })
    if (listError) {
      setError(listError.message)
      setLoading(false)
      return
    }
    const withUrls = (data ?? [])
      .filter((f) => f.name && !f.name.endsWith('/'))
      .map((f) => ({
        name: f.name,
        url: client.storage.from(BUCKET).getPublicUrl(f.name).data.publicUrl,
      }))
    setImages(withUrls)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const onUpload = async (file: File) => {
    if (!supabase) return
    setUploading(true)
    setError('')
    const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`
    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file)
    setUploading(false)
    if (uploadError) {
      setError(uploadError.message)
      return
    }
    await load()
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-sand-500">{images.length} image{images.length === 1 ? '' : 's'}</p>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-2 rounded-full bg-gold-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gold-600 disabled:opacity-50"
        >
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
          Upload Image
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) onUpload(file)
            e.target.value = ''
          }}
        />
      </div>

      {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      {loading ? (
        <p className="mt-6 text-sm text-sand-500">Loading images…</p>
      ) : images.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-sand-300 bg-sand-50 p-8 text-center text-sm text-sand-500">
          No images uploaded yet.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {images.map((img) => {
            const active = selectedUrl === img.url
            return (
              <button
                key={img.name}
                type="button"
                onClick={() => onSelect?.(img.url)}
                className={`group relative aspect-square overflow-hidden rounded-xl border-2 transition ${
                  active ? 'border-gold-500' : 'border-transparent hover:border-gold-300'
                }`}
              >
                <img src={img.url} alt="" className="h-full w-full object-cover" />
                {active && (
                  <span className="absolute inset-0 flex items-center justify-center bg-gold-500/30">
                    <Check className="h-6 w-6 text-white drop-shadow" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
