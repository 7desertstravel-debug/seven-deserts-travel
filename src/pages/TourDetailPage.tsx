import { Link, useNavigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, CheckCircle2, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useCategory, useTour } from '@/data/tours'
import { getTourImage } from '@/lib/images'
import { SafeImage } from '@/components/ui/SafeImage'

export function TourDetailPage() {
  const { categorySlug, tourId } = useParams<{ categorySlug: string; tourId: string }>()
  const { t } = useTranslation()
  const navigate = useNavigate()
  const category = useCategory(categorySlug ?? '')
  const tour = useTour(categorySlug ?? '', tourId ?? '')

  if (!category || !tour) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center">
        <p className="text-sand-600">Tour not found.</p>
        <Link to="/tours" className="mt-4 inline-block font-semibold text-gold-600">
          {t('tours.back')}
        </Link>
      </div>
    )
  }

  const image = tour.image ?? getTourImage(tour.id, category.slug)

  return (
    <>
      <section className="relative min-h-[50vh] overflow-hidden">
        <SafeImage src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6">
          <Link
            to={`/tours?category=${category.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md transition hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {t('tours.back')}
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-500/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              <MapPin className="h-3 w-3" />
              {category.title}
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold text-white md:text-5xl lg:text-6xl">{tour.title}</h1>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-sand-50 to-transparent" />
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-12">
          <div className="-mt-8 lg:-mt-12">
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-3xl p-6 md:p-10"
            >
              <div className="prose-content">{tour.fullText || tour.description}</div>
            </motion.article>

            {tour.notes && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-6 overflow-hidden rounded-2xl border border-gold-400/30 bg-gradient-to-br from-gold-500/10 to-gold-600/5"
              >
                <div className="flex items-center gap-2 border-b border-gold-400/20 bg-gold-500/10 px-6 py-4">
                  <CheckCircle2 className="h-5 w-5 text-gold-600" />
                  <h2 className="font-semibold text-gold-800">{t('tours.includes')}</h2>
                </div>
                <p className="prose-content p-6 text-sm">{tour.notes}</p>
              </motion.div>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-xl shadow-sand-900/10"
            >
              <SafeImage src={image} alt="" className="h-44 w-full object-cover" />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-sand-500">{category.title}</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-sand-900 line-clamp-2">{tour.title}</h2>
                <hr className="my-5 border-sand-100" />
                <Button className="w-full" onClick={() => navigate(`/book/${category.slug}/${tour.id}`)}>
                  <Calendar className="h-4 w-4" />
                  {t('tours.bookNow')}
                </Button>
              </div>
            </motion.div>
          </aside>
        </div>
      </div>
    </>
  )
}
