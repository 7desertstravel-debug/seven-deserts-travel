import { FormEvent, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  CheckCircle, Send, Map, Award, Shield,
  Star, Users, Globe, Leaf
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SafeImage } from '@/components/ui/SafeImage'
import { images } from '@/lib/images'

const CONTACT_EMAIL = 'info@7desertstravel.com'

export function TailoredTripsPage() {
  const { t } = useTranslation()
  const [form, setForm] = useState({
    name: '', email: '', whatsapp: '', dates: '', duration: '',
    guests: '2', notes: '',
  })
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const body = [
      'Tailor-Made Trip Request – 7 Deserts Travel',
      '',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `WhatsApp: ${form.whatsapp}`,
      `Travel Dates: ${form.dates}`,
      `Duration: ${form.duration}`,
      `Number of Guests: ${form.guests}`,
      '',
      `Message: ${form.notes}`,
    ].join('\n')
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Tailor-Made Trip Request – 7 Deserts')}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setSent(true)
  }

  const features = [
    { icon: Map, title: t('tailored.feature1Title'), desc: t('tailored.feature1Desc') },
    { icon: Award, title: t('tailored.feature2Title'), desc: t('tailored.feature2Desc') },
    { icon: Shield, title: t('tailored.feature3Title'), desc: t('tailored.feature3Desc') },
  ]

  const stats = [
    { n: t('home.stat1'), l: t('home.stat1Label'), icon: Users },
    { n: t('home.stat2'), l: t('home.stat2Label'), icon: Globe },
    { n: t('home.stat3'), l: t('home.stat3Label'), icon: Star },
    { n: t('home.stat4'), l: t('home.stat4Label'), icon: Leaf },
  ]

  return (
    <>
      <PageHero
        image={images.hero.tailoredTrips}
        title={t('pages.tailoredTrips')}
        subtitle={t('pages.tailoredTripsSubtitle')}
        compact
      />

      {/* Why tailor-made */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading label="Custom Travel" title={t('tailored.title')} subtitle={t('tailored.intro')} align="center" />
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-sand-200 bg-white p-8 text-center shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-50 text-gold-600">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-lg font-semibold text-sand-900">{title}</h3>
              <p className="text-sm leading-relaxed text-sand-600">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-ocean-900 py-10">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4">
          {stats.map(({ n, l, icon: Icon }) => (
            <div key={l} className="flex flex-col items-center gap-2 text-center">
              <Icon className="h-7 w-7 text-gold-400" />
              <p className="font-display text-3xl font-bold text-white">{n}</p>
              <p className="text-xs uppercase tracking-wider text-sand-400">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The form */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0 opacity-10">
            <SafeImage src={images.sections.desert} alt="" className="h-full w-full object-cover" />
          </div>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative flex flex-col items-center gap-4 bg-white p-12 text-center shadow-2xl rounded-3xl"
            >
              <CheckCircle className="h-16 w-16 text-green-500" />
              <p className="font-display text-2xl font-bold text-sand-900">{t('home.planSuccess')}</p>
              <p className="text-sand-500">We'll create a personalised itinerary and reach out within 24 hours.</p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-2 text-sm text-sand-400 underline"
              >
                Submit another request
              </button>
            </motion.div>
          ) : (
            <form
              onSubmit={onSubmit}
              className="relative rounded-3xl border border-sand-200/60 bg-white p-6 shadow-2xl md:p-10"
            >
              <h2 className="font-display text-2xl font-bold text-sand-900">{t('tailored.formTitle')}</h2>
              <p className="mt-1 text-sm text-sand-500">No account needed — just fill in your dream and we'll do the rest.</p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-sand-700">
                  {t('home.planName')} *
                  <input type="text" required value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="input-field" />
                </label>
                <label className="block text-sm font-medium text-sand-700">
                  {t('home.planEmail')} *
                  <input type="email" required value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="input-field" />
                </label>
                <label className="block text-sm font-medium text-sand-700">
                  {t('home.planWhatsapp')}
                  <input type="tel" value={form.whatsapp}
                    onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))}
                    className="input-field" />
                </label>
                <label className="block text-sm font-medium text-sand-700">
                  {t('home.planGuests')}
                  <select value={form.guests}
                    onChange={(e) => setForm((f) => ({ ...f, guests: e.target.value }))}
                    className="input-field">
                    {['1', '2', '3', '4', '5', '6–10', '10+'].map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium text-sand-700">
                  {t('home.planDates')}
                  <input type="text" placeholder="e.g. Oct 15–25, 2025" value={form.dates}
                    onChange={(e) => setForm((f) => ({ ...f, dates: e.target.value }))}
                    className="input-field" />
                </label>
                <label className="block text-sm font-medium text-sand-700">
                  Trip Duration
                  <input type="text" placeholder="e.g. 7–10 days" value={form.duration}
                    onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
                    className="input-field" />
                </label>
              </div>

              {/* Message */}
              <label className="mt-5 block text-sm font-medium text-sand-700">
                {t('home.planNotes')}
                <textarea
                  rows={4}
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  className="input-field min-h-[100px] resize-none"
                  placeholder={t('home.planNotesPlaceholder')}
                />
              </label>

              <Button type="submit" className="mt-6 w-full gap-2 text-base">
                <Send className="h-4 w-4" />
                {t('home.planSubmit')}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
