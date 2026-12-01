import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import siteContent from './site-content.json'
import { useSiteContent, type TourCategoryRow, type TourRow } from '@/context/SiteContentContext'
import { normalizeLanguageCode } from '@/i18n/languages'

export type Tour = {
  id: string
  title: string
  description: string
  notes: string
  fullText: string
  image?: string
}

export type TourCategory = {
  id: string
  title: string
  slug: string
  tours: Tour[]
}

/** Visa/About/Rent-a-Car body prose — not yet migrated to Supabase (Phase 2). */
export const staticPages = siteContent.staticPages

function localizeText(fields: Record<string, string> | undefined, locale: string): string {
  if (!fields) return ''
  return fields[locale] ?? fields.en ?? ''
}

function buildCategories(categoryRows: TourCategoryRow[], tourRows: TourRow[], locale: string): TourCategory[] {
  return categoryRows
    .filter((c) => c.is_active)
    .map((c) => ({
      id: c.id,
      slug: c.slug,
      title: localizeText(c.title, locale),
      tours: tourRows
        .filter((t) => t.category_id === c.id && t.is_active)
        .sort((a, b) => a.order_index - b.order_index)
        .map((t) => {
          const description = localizeText(t.description, locale)
          return {
            id: t.tour_slug,
            title: localizeText(t.title, locale),
            description,
            notes: localizeText(t.notes, locale),
            fullText: description,
            image: t.image_url ?? undefined,
          }
        }),
    }))
}

export function useCategories(): TourCategory[] {
  const { categories, tours } = useSiteContent()
  const { i18n } = useTranslation()
  const locale = normalizeLanguageCode(i18n.language)
  return useMemo(() => buildCategories(categories, tours, locale), [categories, tours, locale])
}

export function useCategory(slug: string) {
  return useCategories().find((c) => c.slug === slug)
}

export function useTour(categorySlug: string, tourId: string) {
  const category = useCategory(categorySlug)
  return category?.tours.find((t) => t.id === tourId)
}

export function useAllTours() {
  const categories = useCategories()
  return useMemo(
    () => categories.flatMap((c) => c.tours.map((t) => ({ ...t, categorySlug: c.slug, categoryTitle: c.title }))),
    [categories],
  )
}

export function useSearchTours(query: string) {
  const all = useAllTours()
  const q = query.toLowerCase().trim()
  if (!q) return all
  return all.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.categoryTitle.toLowerCase().includes(q),
  )
}
