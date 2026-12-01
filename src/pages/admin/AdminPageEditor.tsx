import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ChevronDown, ChevronUp, Loader2, Plus, Trash2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { getPageDef, type FieldSchema, type SectionDef } from '@/lib/adminPageRegistry'
import { LanguageTabStrip } from '@/components/admin/LanguageTabStrip'
import { Modal } from '@/components/admin/Modal'
import { ImagePickerField } from '@/components/admin/ImagePickerField'
import type { ContentSectionRow, ContentItemRow, LocalizedFields } from '@/context/SiteContentContext'

function bucketFor(field: FieldSchema, activeLocale: string) {
  return field.localized === false ? '_shared' : activeLocale
}

function FieldInput({
  field,
  value,
  onChange,
  placeholder,
}: {
  field: FieldSchema
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  if (field.type === 'boolean') {
    return (
      <label className="flex items-center gap-2 text-sm font-medium text-sand-700">
        <input type="checkbox" checked={value === 'true'} onChange={(e) => onChange(e.target.checked ? 'true' : 'false')} />
        {field.label}
      </label>
    )
  }
  if (field.type === 'image') {
    return <ImagePickerField label={field.label} value={value || null} onChange={(url) => onChange(url ?? '')} />
  }
  return (
    <label className="block text-sm font-medium text-sand-700">
      {field.label}
      {field.type === 'textarea' ? (
        <textarea rows={3} className="input-field resize-none" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      ) : (
        <input type={field.type === 'number' ? 'number' : 'text'} className="input-field" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      )}
    </label>
  )
}

function FieldsForm({
  fields,
  schema,
  activeLocale,
  onChange,
}: {
  fields: LocalizedFields
  schema: FieldSchema[]
  activeLocale: string
  onChange: (next: LocalizedFields) => void
}) {
  const setValue = (field: FieldSchema, value: string) => {
    const bucket = bucketFor(field, activeLocale)
    onChange({ ...fields, [bucket]: { ...(fields[bucket] ?? {}), [field.key]: value } })
  }
  const getValue = (field: FieldSchema) => {
    const bucket = bucketFor(field, activeLocale)
    return (fields[bucket]?.[field.key] as string) ?? ''
  }

  const shared = schema.filter((f) => f.localized === false)
  const localized = schema.filter((f) => f.localized !== false)

  return (
    <div className="space-y-4">
      {shared.map((field) => (
        <FieldInput key={field.key} field={field} value={getValue(field)} onChange={(v) => setValue(field, v)} />
      ))}
      {localized.map((field) => (
        <FieldInput
          key={field.key}
          field={{ ...field, label: `${field.label} (${activeLocale.toUpperCase()})` }}
          value={getValue(field)}
          onChange={(v) => setValue(field, v)}
          placeholder={activeLocale !== 'en' ? 'Leave blank to fall back to English' : ''}
        />
      ))}
    </div>
  )
}

function hasLocalizedField(schema: FieldSchema[]) {
  return schema.some((f) => f.localized !== false)
}

function SingletonSection({ section, def }: { section: ContentSectionRow; def: SectionDef }) {
  const [fields, setFields] = useState<LocalizedFields>(section.fields ?? {})
  const [locale, setLocale] = useState('en')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const save = async () => {
    if (!supabase) return
    setSaving(true)
    await supabase.from('content_sections').update({ fields }).eq('id', section.id)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-5">
      <h3 className="font-display text-lg font-semibold text-sand-900">{def.title}</h3>
      <div className="mt-4 space-y-4">
        {hasLocalizedField(def.fields) && <LanguageTabStrip active={locale} onChange={setLocale} />}
        <FieldsForm fields={fields} schema={def.fields} activeLocale={locale} onChange={setFields} />
      </div>
      <button
        type="button"
        onClick={save}
        disabled={saving}
        className="mt-5 rounded-full bg-gold-500 px-5 py-2 text-sm font-semibold text-white hover:bg-gold-600 disabled:opacity-50"
      >
        {saving ? 'Saving…' : saved ? 'Saved ✓' : 'Save'}
      </button>
    </div>
  )
}

function ListSection({ section, def }: { section: ContentSectionRow; def: SectionDef }) {
  const [items, setItems] = useState<ContentItemRow[]>([])
  const [loading, setLoading] = useState(true)
  const [editingItem, setEditingItem] = useState<ContentItemRow | 'new' | null>(null)

  const load = async () => {
    if (!supabase) return
    setLoading(true)
    const { data } = await supabase
      .from('content_items')
      .select('*')
      .eq('section_id', section.id)
      .order('order_index')
    setItems((data ?? []) as ContentItemRow[])
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [section.id])

  const move = async (id: string, direction: -1 | 1) => {
    if (!supabase) return
    const idx = items.findIndex((i) => i.id === id)
    const swapWith = items[idx + direction]
    if (!swapWith) return
    const a = items[idx]
    await Promise.all([
      supabase.from('content_items').update({ order_index: swapWith.order_index }).eq('id', a.id),
      supabase.from('content_items').update({ order_index: a.order_index }).eq('id', swapWith.id),
    ])
    load()
  }

  const remove = async (id: string) => {
    if (!supabase) return
    if (!confirm('Remove this item? This cannot be undone.')) return
    await supabase.from('content_items').delete().eq('id', id)
    load()
  }

  const labelFor = (item: ContentItemRow) => {
    const key = def.itemLabelField ?? def.fields[0]?.key
    if (!key) return '(item)'
    const field = def.fields.find((f) => f.key === key)
    const bucket = field?.localized === false ? '_shared' : 'en'
    return (item.fields[bucket]?.[key] as string) || '(untitled)'
  }

  return (
    <div className="rounded-2xl border border-sand-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-sand-900">{def.title}</h3>
        <button
          type="button"
          onClick={() => setEditingItem('new')}
          className="flex items-center gap-1.5 rounded-full bg-gold-500 px-3.5 py-2 text-sm font-semibold text-white hover:bg-gold-600"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>

      {loading ? (
        <Loader2 className="mt-4 h-5 w-5 animate-spin text-sand-400" />
      ) : (
        <ul className="mt-4 divide-y divide-sand-100">
          {items.map((item, i) => (
            <li key={item.id} className="flex items-center gap-2 py-3">
              <span className="flex-1 text-sm text-sand-800">
                {labelFor(item)}
                {!item.is_active && <span className="ms-1.5 text-xs text-sand-400">(hidden)</span>}
              </span>
              <button type="button" onClick={() => move(item.id, -1)} disabled={i === 0} className="p-1 text-sand-400 hover:text-sand-700 disabled:opacity-30">
                <ChevronUp className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => move(item.id, 1)} disabled={i === items.length - 1} className="p-1 text-sand-400 hover:text-sand-700 disabled:opacity-30">
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={() => setEditingItem(item)} className="rounded-full border border-sand-200 px-3 py-1.5 text-xs font-medium text-sand-600 hover:bg-sand-50">
                Edit
              </button>
              <button type="button" onClick={() => remove(item.id)} className="p-1.5 text-sand-400 hover:text-red-600">
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
          {items.length === 0 && <p className="py-6 text-sm text-sand-400">Nothing here yet.</p>}
        </ul>
      )}

      {editingItem && (
        <ItemEditor
          item={editingItem === 'new' ? null : editingItem}
          sectionId={section.id}
          schema={def.fields}
          nextOrderIndex={items.length}
          onClose={() => setEditingItem(null)}
          onSaved={() => {
            setEditingItem(null)
            load()
          }}
        />
      )}
    </div>
  )
}

function ItemEditor({
  item,
  sectionId,
  schema,
  nextOrderIndex,
  onClose,
  onSaved,
}: {
  item: ContentItemRow | null
  sectionId: string
  schema: FieldSchema[]
  nextOrderIndex: number
  onClose: () => void
  onSaved: () => void
}) {
  const [fields, setFields] = useState<LocalizedFields>(item?.fields ?? {})
  const [isActive, setIsActive] = useState(item?.is_active ?? true)
  const [locale, setLocale] = useState('en')
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!supabase) return
    setSaving(true)
    if (item) {
      await supabase.from('content_items').update({ fields, is_active: isActive }).eq('id', item.id)
    } else {
      await supabase.from('content_items').insert({ section_id: sectionId, fields, is_active: isActive, order_index: nextOrderIndex })
    }
    setSaving(false)
    onSaved()
  }

  return (
    <Modal title={item ? 'Edit Item' : 'Add Item'} onClose={onClose}>
      <div className="space-y-4">
        {hasLocalizedField(schema) && <LanguageTabStrip active={locale} onChange={setLocale} />}
        <FieldsForm fields={fields} schema={schema} activeLocale={locale} onChange={setFields} />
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

export function AdminPageEditor() {
  const { pageSlug } = useParams<{ pageSlug: string }>()
  const def = pageSlug ? getPageDef(pageSlug) : undefined
  const [sections, setSections] = useState<ContentSectionRow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase || !def || def.sections.length === 0) {
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)

    const run = async () => {
      for (const sectionDef of def.sections) {
        await supabase!
          .from('content_sections')
          .upsert(
            { page_slug: def.slug, section_key: sectionDef.key, section_type: sectionDef.type, fields: {} },
            { onConflict: 'page_slug,section_key', ignoreDuplicates: true },
          )
      }
      const { data } = await supabase!.from('content_sections').select('*').eq('page_slug', def.slug)
      if (!cancelled) {
        setSections((data ?? []) as ContentSectionRow[])
        setLoading(false)
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [def])

  if (!def) {
    return <p className="text-sand-500">Unknown page.</p>
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl font-bold text-sand-900">{def.title}</h1>

      {def.sections.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed border-sand-300 bg-sand-50 p-8 text-center text-sm text-sand-500">
          Editing for this page is coming soon.
        </p>
      ) : loading ? (
        <Loader2 className="mt-6 h-6 w-6 animate-spin text-sand-400" />
      ) : (
        <div className="mt-6 space-y-6">
          {def.sections.map((sectionDef) => {
            const section = sections.find((s) => s.section_key === sectionDef.key)
            if (!section) return null
            return sectionDef.type === 'list' ? (
              <ListSection key={sectionDef.key} section={section} def={sectionDef} />
            ) : (
              <SingletonSection key={sectionDef.key} section={section} def={sectionDef} />
            )
          })}
        </div>
      )}
    </div>
  )
}
