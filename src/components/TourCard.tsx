import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { getTourImage } from '@/lib/images'
import { SafeImage } from '@/components/ui/SafeImage'
import type { Tour } from '@/data/tours'

export function TourCard({
  tour,
  categorySlug,
  categoryTitle,
  index = 0,
}: {
  tour: Tour
  categorySlug: string
  categoryTitle: string
  index?: number
}) {
  const { t } = useTranslation()
  const image = tour.image ?? getTourImage(tour.id, categorySlug)
  const excerpt = tour.description.replace(/\n+/g, ' ').trim()

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.05, duration: 0.45 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200/80 bg-white shadow-md shadow-sand-900/5 transition-shadow hover:shadow-xl hover:shadow-sand-900/10"
    >
      <Link to={`/tours/${categorySlug}/${tour.id}`} className="relative block aspect-[4/3] overflow-hidden">
        <SafeImage src={image} alt="" className="img-zoom h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-sand-900/80 via-sand-900/20 to-transparent" />
        <span className="absolute start-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ocean-700 shadow-sm backdrop-blur-sm">
          {categoryTitle}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="font-display text-xl font-semibold leading-snug text-sand-900 transition group-hover:text-ocean-700">
          <Link to={`/tours/${categorySlug}/${tour.id}`}>{tour.title}</Link>
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-sand-600">
          {excerpt.slice(0, 160)}
          {excerpt.length > 160 ? '…' : ''}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-sand-100 pt-4">
          <span className="flex items-center gap-1 text-xs text-sand-500">
            <Clock className="h-3.5 w-3.5" />
            {categoryTitle}
          </span>
          <Link
            to={`/tours/${categorySlug}/${tour.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-gold-600 transition group-hover:gap-2"
          >
            {t('tours.viewDetails')}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
