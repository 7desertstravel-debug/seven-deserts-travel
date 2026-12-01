import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, Loader2, Pencil, Plus, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { slugify } from '@/lib/slugify'
import { LanguageTabStrip } from '@/components/admin/LanguageTabStrip'
import { ImagePickerField } from '@/components/admin/ImagePickerField'
import { Modal } from '@/components/admin/Modal'
import type { TourCategoryRow, TourRow } from '@/context/SiteContentContext'

type LocaleMap = Record<string, string>

function textAt(map: LocaleMap | null | undefined, locale: string) {
  return map?.[locale] ?? ''
}

export function AdminToursPage() {
  const [categories, setCategories] = useState<TourCategoryRow[]>([])
  const [tours, setTours] = useState<TourRow[]>([])
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [editingCategory, setEditingCategory] = useState<TourCategoryRow | 'new' | null>(null)
  const [editingTour, setEditingTour] = useState<TourRow | 'new' | null>(null)

  const load = async () => {
    if (!supabase) {
      setLoading(false)
      return
    }
    setLoading(true)
    const [categoriesRes, toursRes] = await Promise.all([
      supabase.from('tour_categories').select('*').order('order_index'),
      supabase.from('tours').select('*').order('order_index'),
    ])
    const nextCategories = (categoriesRes.data ?? []) as TourCategoryRow[]
    setCategories(nextCategories)
    setTours((toursRes.data ?? []) as TourRow[])
    setSelectedCategoryId((current) => current ?? nextCategories[0]?.id ?? null)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const categoryTours = tours
    .filter((t) => t.category_id === selectedCategoryId)
    .sort((a, b) => a.order_index - b.order_index)

  const moveCategory = async (id: string, direction: -1 | 1) => {
    if (!supabase) return
    const sorted = [...categories].sort((a, b) => a.order_index - b.order_index)
    const idx = sorted.findIndex((c) => c.id === id)
    const swapWith = sorted[idx + direction]
    if (!swapWith) return
    const a = sorted[idx]
    await Promise.all([
      supabase.from('tour_categories').update({ order_index: swapWith.order_index }).eq('id', a.id),
      supabase.from('tour_categories').update({ order_index: a.order_index }).eq('id', swapWith.id),
    ])
    load()
  }

  const moveTour = async (id: string, direction: -1 | 1) => {
    if (!supabase) return
    const idx = categoryTours.findIndex((t) => t.id === id)
    const swapWith = categoryTours[idx + direction]
    if (!swapWith) return
    const a = categoryTours[idx]
    await Promise.all([
      supabase.from('tours').update({ order_index: swapWith.order_index }).eq('id', a.id),
      supabase.from('tours').update({ order_index: a.order_index }).eq('id', swapWith.id),
    ])
    load()
  }

  const deleteCategory = async (id: string) => {
    if (!supabase) return
    if (!confirm('Delete this category and all its tours? This cannot be undone.')) return
    await supabase.from('tour_categories').delete().eq('id', id)
    if (selectedCategoryId === id) setSelectedCategoryId(null)
    load()
  }

  const deleteTour = async (id: string) => {
    if (!supabase) return
    if (!confirm('Delete this tour? This cannot be undone.')) return
    await supabase.from('tours').delete().eq('id', id)
    load()
  }

  if (loading) {
    return <Loader2 className="h-6 w-6 animate-spin text-sand-400" />
  }

  return (
    <div className="max-w-6xl">
      <h1 className="font-display text-2xl font-bold text-sand-900">Tours & Categories</h1>
      <p className="mt-1 text-sm text-sand-500">Manage tour categories and the individual tours inside each one.</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="rounded-2xl border border-sand-200 bg-white p-3">
          <div className="flex items-center justify-between px-1 pb-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-sand-400">Categories</p>
            <button
              type="button"
              onClick={() => setEditingCategory('new')}
              className="flex items-center gap-1 rounded-full bg-gold-50 px-2.5 py-1 text-xs font-semibold text-gold-700 hover:bg-gold-100"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
          <ul className="space-y-1">
            {categories
              .sort((a, b) => a.order_index - b.order_index)
              .map((c, i) => (
                <li key={c.id}>
                  <div
                    className={`flex items-center gap-1 rounded-xl px-2 py-2 text-sm ${
                      selectedCategoryId === c.id ? 'bg-gold-50 text-gold-800' : 'text-sand-700 hover:bg-sand-50'
                    }`}
                  >
                    <button type="button" onClick={() => setSelectedCategoryId(c.id)} className="flex-1 text-start">
                      {textAt(c.title, 'en') || '(untitled)'}
                      {!c.is_active && <span className="ms-1.5 text-xs text-sand-400">(hidden)</span>}
                    </button>
                    <button type="button" onClick={() => moveCategory(c.id, -1)} disabled={i === 0} className="p-1 text-sand-400 hover:text-sand-700 disabled:opacity-30">
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => moveCategory(c.id, 1)} disabled={i === categories.length - 1} className="p-1 text-sand-400 hover:text-sand-700 disabled:opacity-30">
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => setEditingCategory(c)} className="p-1 text-sand-400 hover:text-gold-600">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => deleteCategory(c.id)} className="p-1 text-sand-400 hover:text-red-600">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            {categories.length === 0 && <p className="px-2 py-4 text-sm text-sand-400">No categories yet.</p>}
          </ul>
        </div>

        <div className="rounded-2xl border border-sand-200 bg-white p-5">
          {!selectedCategoryId ? (
            <p className="text-sm text-sand-500">Select or add a category to manage its tours.</p>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-sand-900">
                  Tours in "{textAt(categories.find((c) => c.id === selectedCategoryId)?.title, 'en')}"
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingTour('new')}
                  className="flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-2 text-sm font-semibold text-white hover:bg-gold-600"
                >
                  <Plus className="h-4 w-4" /> Add Tour
                </button>
              </div>

              <ul className="mt-4 divide-y divide-sand-100">
                {categoryTours.map((t, i) => (
                  <li key={t.id} className="flex items-center gap-2 py-3">
                    {t.image_url && (
                      <img src={t.image_url} alt="" className="h-10 w-14 rounded-lg object-cover" />
                    )}
                    <span className="flex-1 text-sm text-sand-800">
                      {textAt(t.title, 'en') || '(untitled)'}
                      {!t.is_active && <span className="ms-1.5 text-xs text-sand-400">(hidden)</span>}
                    </span>
                    <button type="button" onClick={() => moveTour(t.id, -1)} disabled={i === 0} className="p-1 text-sand-400 hover:text-sand-700 disabled:opacity-30">
                      <ChevronUp className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => moveTour(t.id, 1)} disabled={i === categoryTours.length - 1} className="p-1 text-sand-400 hover:text-sand-700 disabled:opacity-30">
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => setEditingTour(t)} className="rounded-full border border-sand-200 px-3 py-1.5 text-xs font-medium text-sand-600 hover:bg-sand-50">
                      Edit
                    </button>
                    <button type="button" onClick={() => deleteTour(t.id)} className="p-1.5 text-sand-400 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
                {categoryTours.length === 0 && <p className="py-6 text-sm text-sand-400">No tours in this category yet.</p>}
              </ul>
            </>
          )}
        </div>
      </div>

      {editingCategory && (
        <CategoryEditor
          category={editingCategory === 'new' ? null : editingCategory}
          nextOrderIndex={categories.length}
          onClose={() => setEditingCategory(null)}
          onSaved={() => {
            setEditingCategory(null)
            load()
          }}
        />
      )}

      {editingTour && selectedCategoryId && (
        <TourEditor
          tour={editingTour === 'new' ? null : editingTour}
          categoryId={selectedCategoryId}
          nextOrderIndex={categoryTours.length}
          onClose={() => setEditingTour(null)}
          onSaved={() => {
            setEditingTour(null)
            load()
          }}
        />
      )}
    </div>
  )
}

function CategoryEditor({
  category,
  nextOrderIndex,
  onClose,
  onSaved,
}: {
  category: TourCategoryRow | null
  nextOrderIndex: number
  onClose: () => void
  onSaved: () => void
}) {
  const [title, setTitle] = useState<LocaleMap>(category?.title ?? {})
  const [isActive, setIsActive] = useState(category?.is_active ?? true)
  const [locale, setLocale] = useState('en')
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!supabase) return
    setSaving(true)
    if (category) {
      await supabase.from('tour_categories').update({ title, is_active: isActive }).eq('id', category.id)
    } else {
      const slug = slugify(title.en || 'category')
      await supabase.from('tour_categories').insert({
        slug,
        title,
        is_active: isActive,
        order_index: nextOrderIndex,
      })
    }
    setSaving(false)
    onSaved()
  }

  return (
    <Modal title={category ? 'Edit Category' : 'Add Category'} onClose={onClose}>
      <div className="space-y-4">
        <LanguageTabStrip active={locale} onChange={setLocale} />
        <label className="block text-sm font-medium text-sand-700">
          Title ({locale.toUpperCase()})
          <input
            className="input-field"
            value={title[locale] ?? ''}
            onChange={(e) => setTitle((f) => ({ ...f, [locale]: e.target.value }))}
            placeholder={locale !== 'en' ? 'Leave blank to fall back to English' : ''}
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-sand-700">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
          Visible on the site
        </label>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="w-full rounded-full bg-gold-500 py-2.5 text-sm font-semibold text-white hover:bg-gold-600 disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </Modal>
  )
}

function TourEditor({
  tour,
  categoryId,
  nextOrderIndex,
  onClose,
  onSaved,
}: {
  tour: TourRow | null
  categoryId: string
  nextOrderIndex: number
  onClose: () => void
  onSaved: () => void
}) {
  const [title, setTitle] = useState<LocaleMap>(tour?.title ?? {})
  const [description, setDescription] = useState<LocaleMap>(tour?.description ?? {})
  const [notes, setNotes] = useState<LocaleMap>(tour?.notes ?? {})
  const [imageUrl, setImageUrl] = useState<string | null>(tour?.image_url ?? null)
  const [isActive, setIsActive] = useState(tour?.is_active ?? true)
  const [locale, setLocale] = useState('en')
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!supabase) return
    setSaving(true)
    if (tour) {
      await supabase
        .from('tours')
        .update({ title, description, notes, image_url: imageUrl, is_active: isActive })
        .eq('id', tour.id)
    } else {
      const tourSlug = slugify(title.en || 'tour')
      await supabase.from('tours').insert({
        category_id: categoryId,
        tour_slug: tourSlug,
        title,
        description,
        notes,
        image_url: imageUrl,
        is_active: isActive,
        order_index: nextOrderIndex,
      })
    }
    setSaving(false)
    onSaved()
  }

  return (
    <Modal title={tour ? 'Edit Tour' : 'Add Tour'} onClose={onClose}>
      <div className="space-y-4">
        <LanguageTabStrip active={locale} onChange={setLocale} />
        <label className="block text-sm font-medium text-sand-700">
          Title ({locale.toUpperCase()})
          <input
            className="input-field"
            value={title[locale] ?? ''}
            onChange={(e) => setTitle((f) => ({ ...f, [locale]: e.target.value }))}
            placeholder={locale !== 'en' ? 'Leave blank to fall back to English' : ''}
          />
        </label>
        <label className="block text-sm font-medium text-sand-700">
          Description ({locale.toUpperCase()})
          <textarea
            rows={4}
            className="input-field resize-none"
            value={description[locale] ?? ''}
            onChange={(e) => setDescription((f) => ({ ...f, [locale]: e.target.value }))}
            placeholder={locale !== 'en' ? 'Leave blank to fall back to English' : ''}
          />
        </label>
        <label className="block text-sm font-medium text-sand-700">
          Notes / Inclusions ({locale.toUpperCase()})
          <textarea
            rows={3}
            className="input-field resize-none"
            value={notes[locale] ?? ''}
            onChange={(e) => setNotes((f) => ({ ...f, [locale]: e.target.value }))}
            placeholder={locale !== 'en' ? 'Leave blank to fall back to English' : ''}
          />
        </label>
        <ImagePickerField label="Tour Image" value={imageUrl} onChange={setImageUrl} />
        <label className="flex items-center gap-2 text-sm text-sand-700">
          <input type="checkbox" checked={isActive} onChange={(e) => setIsActive(e.target.checked)} />
          Visible on the site
        </label>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="w-full rounded-full bg-gold-500 py-2.5 text-sm font-semibold text-white hover:bg-gold-600 disabled:opacity-50"
        >
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </Modal>
  )
}
