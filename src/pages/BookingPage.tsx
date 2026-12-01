import { FormEvent, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Calendar, CheckCircle, Send, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { useCategory, useTour } from '@/data/tours'
import { getTourImage, images } from '@/lib/images'
import { SafeImage } from '@/components/ui/SafeImage'

const CONTACT_EMAIL = 'info@7desertstravel.com'

export function BookingPage() {
  const { categorySlug, tourId } = useParams<{ categorySlug: string; tourId: string }>()
  const { t } = useTranslation()
  const category = useCategory(categorySlug ?? '')
  const tour = useTour(categorySlug ?? '', tourId ?? '')

  const [travelDate, setTravelDate] = useState('')
  const [guests, setGuests] = useState(2)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [sent, setSent] = useState(false)

  const image = tour && categorySlug ? tour.image ?? getTourImage(tour.id, categorySlug) : images.hero.booking

  if (!category || !tour) {
    return (
      <div className="px-4 py-32 text-center">
        <Link to="/tours" className="font-semibold text-gold-600">{t('tours.back')}</Link>
      </div>
    )
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const body = [
      `Tour: ${tour.title}`,
      `Category: ${category.title}`,
      '',
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Travel Date: ${travelDate}`,
      `Number of Guests: ${guests}`,
      '',
      `Message: ${notes}`,
    ].join('\n')
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Booking Request – ${tour.title}`)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setSent(true)
  }

  return (
    <>
      <PageHero image={images.hero.booking} title={t('booking.title')} subtitle={`${tour.title} · ${category.title}`} compact />

      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-12">
          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="-mt-8 flex flex-col items-center gap-4 rounded-3xl border border-green-200 bg-white p-12 text-center shadow-xl lg:-mt-12"
            >
              <CheckCircle className="h-16 w-16 text-green-500" />
              <p className="font-display text-2xl font-bold text-sand-900">{t('booking.success')}</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 text-sm text-sand-500 underline hover:text-gold-600"
              >
                Send another request
              </button>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={onSubmit}
              className="-mt-8 space-y-5 glass rounded-3xl p-6 md:p-10 lg:-mt-12"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-sand-700">
                  <span className="mb-1 flex items-center gap-1.5 text-sand-600">
                    <Calendar className="h-4 w-4" />
                    {t('booking.date')}
                  </span>
                  <input type="date" required value={travelDate} onChange={(e) => setTravelDate(e.target.value)} className="input-field !mt-0" />
                </label>
                <label className="block text-sm font-medium text-sand-700">
                  <span className="mb-1 flex items-center gap-1.5 text-sand-600">
                    <Users className="h-4 w-4" />
                    {t('booking.guests')}
                  </span>
                  <input type="number" min={1} max={20} required value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="input-field !mt-0" />
                </label>
              </div>
              <label className="block text-sm font-medium text-sand-700">
                {t('booking.name')}
                <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="input-field" />
              </label>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-sand-700">
                  {t('booking.email')}
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" />
                </label>
                <label className="block text-sm font-medium text-sand-700">
                  {t('booking.phone')}
                  <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="input-field" />
                </label>
              </div>
              <label className="block text-sm font-medium text-sand-700">
                {t('booking.notes')}
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="input-field resize-none" />
              </label>

              <Button type="submit" className="w-full gap-2">
                <Send className="h-4 w-4" />
                {t('booking.submit')}
              </Button>
            </motion.form>
          )}

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-sand-200 bg-white shadow-xl">
              <SafeImage src={image} alt="" className="h-52 w-full object-cover" />
              <div className="p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-600">{category.title}</p>
                <h2 className="mt-2 font-display text-xl font-semibold text-sand-900">{tour.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-sand-600">
                  {t('booking.hint')}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
