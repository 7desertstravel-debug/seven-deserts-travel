import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { TourCard } from '@/components/TourCard'
import { useCategories } from '@/data/tours'
import { images } from '@/lib/images'

export function ToursPage() {
  const { t } = useTranslation()
  const [params, setParams] = useSearchParams()
  const categorySlug = params.get('category') ?? ''
  const query = params.get('q') ?? ''
  const categories = useCategories()

  const filtered = useMemo(() => {
    let list = categories.flatMap((c) =>
      c.tours.map((tour) => ({ tour, categorySlug: c.slug, categoryTitle: c.title })),
    )
    if (categorySlug) list = list.filter((x) => x.categorySlug === categorySlug)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (x) =>
          x.tour.title.toLowerCase().includes(q) ||
          x.tour.description.toLowerCase().includes(q) ||
          x.categoryTitle.toLowerCase().includes(q),
      )
    }
    return list
  }, [categories, categorySlug, query])

  return (
    <>
      <PageHero
        image={images.hero.tours}
        title={t('tours.title')}
        subtitle={t('tours.subtitle')}
        compact
      />

      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="sticky top-[72px] z-40 -mt-6 mb-10 rounded-2xl border border-sand-200/80 bg-white/95 p-4 shadow-lg shadow-sand-900/5 backdrop-blur-xl md:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1 min-w-[200px]">
              <Search
                className="pointer-events-none absolute start-4 top-1/2 z-10 h-[18px] w-[18px] -translate-y-1/2 text-sand-400"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  const v = e.target.value
                  const next: Record<string, string> = {}
                  if (categorySlug) next.category = categorySlug
                  if (v) next.q = v
                  setParams(next)
                }}
                placeholder="Search tours…"
                className="search-input"
              />
            </div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-sand-500">
              <SlidersHorizontal className="h-4 w-4" />
              {filtered.length} results
            </div>
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            <button
              type="button"
              onClick={() => setParams(query ? { q: query } : {})}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                !categorySlug
                  ? 'bg-ocean-700 text-white shadow-md'
                  : 'bg-sand-100 text-sand-700 hover:bg-sand-200'
              }`}
            >
              {t('tours.allCategories')}
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setParams(query ? { category: c.slug, q: query } : { category: c.slug })}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  categorySlug === c.slug
                    ? 'bg-ocean-700 text-white shadow-md'
                    : 'bg-sand-100 text-sand-700 hover:bg-sand-200'
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center rounded-3xl border border-dashed border-sand-300 bg-sand-100/50 py-20 text-center"
          >
            <Search className="mb-4 h-12 w-12 text-sand-400" />
            <p className="text-lg text-sand-600">{t('tours.noTours')}</p>
          </motion.div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(({ tour, categorySlug: slug, categoryTitle }, i) => (
              <TourCard key={tour.id} tour={tour} categorySlug={slug} categoryTitle={categoryTitle} index={i} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
