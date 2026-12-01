import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  Sun, Thermometer, Plane, Car, CreditCard, Shirt, Shield, Phone
} from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { images } from '@/lib/images'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { useContentList } from '@/context/SiteContentContext'

type MonthCard = { month: string; weather: string; temp: string; icon: string; best: string }
type Tip = { title: string; desc: string }

const FALLBACK_MONTHS: MonthCard[] = [
  { month: 'Sep – Nov', weather: 'Warm & sunny', temp: '25–33°C', icon: '🌤️', best: 'true' },
  { month: 'Dec – Feb', weather: 'Cool & pleasant', temp: '18–28°C', icon: '☀️', best: 'true' },
  { month: 'Mar – May', weather: 'Warm & clear', temp: '25–35°C', icon: '🌤️', best: 'true' },
  { month: 'Jun – Aug', weather: 'Very hot & humid', temp: '35–45°C', icon: '🌡️', best: 'false' },
]

const TIP_ICONS = [Shirt, Shield, CreditCard, Phone, Plane, Car, Thermometer, Sun]

const FALLBACK_TIPS: Tip[] = [
  { title: 'Dress Code', desc: 'Oman is a conservative Muslim country. Cover shoulders and knees in public areas and mosques. Swimwear is fine at beaches and hotel pools.' },
  { title: 'Safety', desc: 'Oman is extremely safe. Crime rates are very low. Exercise normal caution — it is one of the safest destinations in the world.' },
  { title: 'Currency & Payments', desc: 'The Omani Rial (OMR) is the currency. Credit cards are accepted widely. ATMs available in all cities. 1 OMR ≈ 2.60 USD.' },
  { title: 'Connectivity', desc: 'Mobile data is cheap and fast. Buy a local SIM at the airport (Omantel or Ooredoo). WhatsApp and other apps work freely.' },
  { title: 'Getting There', desc: 'Muscat International Airport (MCT) connects to over 60 countries. Direct flights from Europe, Asia, Africa, and the Gulf.' },
  { title: 'Getting Around', desc: 'Renting a 4WD is recommended for exploring wadis and mountains. Taxis and ride-sharing available in cities. Roads are excellent.' },
  { title: 'Health', desc: 'No vaccinations required. Tap water is safe in cities. Apply high-SPF sunscreen year-round. Stay hydrated in the heat.' },
  { title: 'Ramadan', desc: 'During Ramadan, eating/drinking in public is restricted during daylight hours. Many restaurants open after sunset. Respect local customs.' },
]

export function TravelGuidePage() {
  const { t } = useTranslation()
  const months = useContentList<MonthCard>('travel-guide', 'months', FALLBACK_MONTHS)
  const tips = useContentList<Tip>('travel-guide', 'tips', FALLBACK_TIPS).map((tip, i) => ({
    ...tip,
    icon: TIP_ICONS[i % TIP_ICONS.length],
  }))

  return (
    <>
      <PageHero
        image={images.hero.travelGuide}
        title={t('pages.travelGuide')}
        subtitle={t('pages.travelGuideSubtitle')}
        compact
      />

      {/* Best time to visit */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <SectionHeading label="Planning" title="Best Time to Visit Oman" align="center" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {months.map((m, i) => (
            <motion.div
              key={m.month}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border p-5 text-center shadow-md ${
                m.best === 'true'
                  ? 'border-gold-200 bg-gold-50'
                  : 'border-sand-200 bg-white'
              }`}
            >
              {m.best === 'true' && (
                <span className="absolute -top-2.5 start-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Recommended
                </span>
              )}
              <p className="text-3xl">{m.icon}</p>
              <p className="mt-2 font-display text-lg font-bold text-sand-900">{m.month}</p>
              <p className="text-sm text-sand-600">{m.weather}</p>
              <p className="mt-1 text-xs font-semibold text-gold-600">{m.temp}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Practical tips */}
      <section className="bg-sand-50 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading label="Essentials" title="Practical Travel Tips" align="center" />
          <div className="grid gap-5 sm:grid-cols-2">
            {tips.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex gap-4 rounded-2xl border border-sand-200 bg-white p-5 shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ocean-50 text-ocean-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sand-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-sand-600">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visa quick note */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-sand-200 bg-white p-8 text-center shadow-md md:flex-row md:text-start">
          <Plane className="h-14 w-14 shrink-0 text-gold-500" />
          <div className="flex-1">
            <h3 className="font-display text-xl font-bold text-sand-900">Visa for Oman</h3>
            <p className="mt-2 text-sand-600">
              Most nationalities can obtain an e-visa online or visa-on-arrival. Single-entry 10-day and 30-day visas
              are available. We recommend applying online at least 72 hours before arrival.
            </p>
          </div>
          <Link to="/visa" className="shrink-0">
            <Button variant="primary">Visa Details</Button>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ocean-900 py-16">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-bold text-white">Ready to Plan Your Oman Trip?</h2>
          <p className="mx-auto mt-4 max-w-md text-sand-300">
            Let our local experts handle every detail — from visa to accommodation to guided tours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/tailor-made">
              <Button variant="primary">{t('hero.planTrip')}</Button>
            </Link>
            <Link to="/tours">
              <Button variant="white">{t('hero.ctaTours')}</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
