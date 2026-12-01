import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { supabase } from '@/lib/supabase'
import { normalizeLanguageCode } from '@/i18n/languages'

export type LocalizedFields = Record<string, Record<string, unknown>>

export type ContentSectionRow = {
  id: string
  page_slug: string
  section_key: string
  section_type: 'richtext' | 'stats' | 'hero_image' | 'list' | 'fields'
  order_index: number
  fields: LocalizedFields
}

export type ContentItemRow = {
  id: string
  section_id: string
  order_index: number
  is_active: boolean
  fields: LocalizedFields
}

export type TourCategoryRow = {
  id: string
  slug: string
  order_index: number
  title: Record<string, string>
  is_active: boolean
}

export type TourRow = {
  id: string
  category_id: string
  tour_slug: string
  order_index: number
  title: Record<string, string>
  description: Record<string, string>
  notes: Record<string, string>
  image_url: string | null
  is_active: boolean
}

type SiteContentState = {
  loading: boolean
  categories: TourCategoryRow[]
  tours: TourRow[]
  sections: ContentSectionRow[]
  items: ContentItemRow[]
  images: Record<string, string>
  refresh: () => void
}

const SiteContentContext = createContext<SiteContentState | null>(null)

async function fetchAll() {
  if (!supabase) {
    return { categories: [], tours: [], sections: [], items: [], images: {} }
  }
  const [categoriesRes, toursRes, sectionsRes, itemsRes, imagesRes] = await Promise.all([
    supabase.from('tour_categories').select('*').order('order_index'),
    supabase.from('tours').select('*').order('order_index'),
    supabase.from('content_sections').select('*').order('order_index'),
    supabase.from('content_items').select('*').order('order_index'),
    supabase.from('site_images').select('*'),
  ])
  const images: Record<string, string> = {}
  for (const row of imagesRes.data ?? []) images[row.key] = row.url

  return {
    categories: (categoriesRes.data ?? []) as TourCategoryRow[],
    tours: (toursRes.data ?? []) as TourRow[],
    sections: (sectionsRes.data ?? []) as ContentSectionRow[],
    items: (itemsRes.data ?? []) as ContentItemRow[],
    images,
  }
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Omit<SiteContentState, 'loading' | 'refresh'>>({
    categories: [],
    tours: [],
    sections: [],
    items: [],
    images: {},
  })
  const [loading, setLoading] = useState(true)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchAll().then((data) => {
      if (!cancelled) {
        setState(data)
        setLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [version])

  const refresh = () => setVersion((v) => v + 1)

  return (
    <SiteContentContext.Provider value={{ ...state, loading, refresh }}>
      {children}
    </SiteContentContext.Provider>
  )
}

function useSiteContent() {
  const ctx = useContext(SiteContentContext)
  if (!ctx) throw new Error('useSiteContent must be used within SiteContentProvider')
  return ctx
}

/**
 * Locale-invariant fields (e.g. an email address, a rating number) are stored
 * once under the pseudo-locale key `_shared` and apply regardless of the
 * active language, merged underneath the per-locale entry.
 */
function localize<T extends Record<string, unknown>>(
  fields: LocalizedFields,
  locale: string,
  fallback: T,
): T {
  const shared = fields._shared as Partial<T> | undefined
  const localized = (fields[locale] ?? fields.en) as Partial<T> | undefined
  if (!shared && !localized) return fallback
  return { ...fallback, ...shared, ...localized }
}

/** Singleton section content (section_type: 'fields' | 'richtext' | 'stats' | 'hero_image'). */
export function useContentSection<T extends Record<string, unknown>>(
  pageSlug: string,
  sectionKey: string,
  fallback: T,
): T {
  const { sections, loading } = useSiteContent()
  const { i18n } = useTranslation()
  const locale = normalizeLanguageCode(i18n.language)

  if (loading) return fallback
  const section = sections.find((s) => s.page_slug === pageSlug && s.section_key === sectionKey)
  if (!section) return fallback
  return localize(section.fields, locale, fallback)
}

/** Repeatable card list belonging to a 'list'-type section. */
export function useContentList<T extends Record<string, unknown>>(
  pageSlug: string,
  sectionKey: string,
  fallback: T[],
): T[] {
  const { sections, items, loading } = useSiteContent()
  const { i18n } = useTranslation()
  const locale = normalizeLanguageCode(i18n.language)

  if (loading) return fallback
  const section = sections.find((s) => s.page_slug === pageSlug && s.section_key === sectionKey)
  if (!section) return fallback
  const sectionItems = items
    .filter((item) => item.section_id === section.id && item.is_active)
    .sort((a, b) => a.order_index - b.order_index)
  if (sectionItems.length === 0) return fallback
  return sectionItems.map((item) => localize(item.fields, locale, {} as T))
}

export function useSiteImage(key: string, fallbackUrl: string): string {
  const { images, loading } = useSiteContent()
  if (loading) return fallbackUrl
  return images[key] ?? fallbackUrl
}

export { useSiteContent }
