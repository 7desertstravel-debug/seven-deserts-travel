import { ImageLibrary } from '@/components/admin/ImageLibrary'

export function AdminImagesPage() {
  return (
    <div className="max-w-5xl">
      <h1 className="font-display text-2xl font-bold text-sand-900">Image Library</h1>
      <p className="mt-1 text-sm text-sand-500">
        Upload photos here, then pick them from any page or tour's image field.
      </p>
      <div className="mt-6 rounded-3xl border border-sand-200 bg-white p-6">
        <ImageLibrary />
      </div>
    </div>
  )
}
