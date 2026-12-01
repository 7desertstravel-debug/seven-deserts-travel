import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { MapPin, Sun, Wind, DollarSign, Clock, Globe, Mountain, Waves, Compass } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SafeImage } from '@/components/ui/SafeImage'
import { images } from '@/lib/images'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { useContentList, useContentSection } from '@/context/SiteContentContext'

type Region = { name: string; desc: string; image?: string }
type Fact = { label: string; value: string }
type Highlight = { title: string; desc: string }

const FALLBACK_REGIONS: Region[] = [
  { name: 'Muscat & Surroundings', image: images.sections.fort, desc: 'The cosmopolitan capital blends modern architecture with historic forts, the magnificent Sultan Qaboos Grand Mosque, and a vibrant coastal corniche.' },
  { name: 'Wahiba Sands', image: images.exploreOman.desert, desc: 'A vast, living desert of towering red-gold dunes stretching 180 km. Camp under the stars and experience Bedouin culture at its most authentic.' },
  { name: 'Wadi Shab & Bimmah', image: images.exploreOman.nature, desc: 'Emerald pools hidden deep inside dramatic canyon walls — one of the most rewarding hikes in Oman, rewarded by crystal-clear swimming holes.' },
  { name: 'Nizwa & the Interior', image: images.exploreOman.heritage, desc: 'Oman\'s ancient capital, home to a magnificent 17th-century fort and the most atmospheric Friday souq, overflowing with silver jewellery and frankincense.' },
  { name: 'Jebel Akhdar & Jebel Shams', image: images.exploreOman.mountains, desc: 'The Green Mountain and the Grand Canyon of Arabia — cool alpine air, terraced rose gardens, and views that stretch to the horizon.' },
  { name: 'Musandam Peninsula', image: images.exploreOman.luxury, desc: 'The "Norway of Arabia": dramatic fjords, crystal waters, and traditional dhow cruises through one of the most spectacular coastal landscapes on earth.' },
]

const FALLBACK_FACTS: Fact[] = [
  { label: 'Capital', value: 'Muscat' },
  { label: 'Language', value: 'Arabic (English widely spoken)' },
  { label: 'Currency', value: 'Omani Rial (OMR)' },
  { label: 'Best time to visit', value: 'October – April' },
  { label: 'Time zone', value: 'UTC+4 (GST)' },
  { label: 'Climate', value: 'Arid; pleasant Oct–Apr' },
]

const FACT_ICONS = [MapPin, Globe, DollarSign, Sun, Clock, Wind]

const FALLBACK_HIGHLIGHTS: Highlight[] = [
  { title: 'Ancient Forts & Souqs', desc: 'Over 500 forts dot the Omani landscape — each a window into a rich and proud history.' },
  { title: 'Dramatic Landscapes', desc: 'From 3,000m mountains to below-sea-level wadis — the geography is endlessly varied.' },
  { title: 'Pristine Coastline', desc: 'Over 3,165km of unspoiled coastline, home to nesting turtles and turquoise coves.' },
  { title: 'Safe & Welcoming', desc: 'Oman is globally recognised as one of the safest and most welcoming countries on earth.' },
]

const HIGHLIGHT_ICONS = [Compass, Mountain, Waves, Globe]

const FALLBACK_INTRO = {
  text: "Oman is one of the Arabian Peninsula's most unique and underexplored destinations. Unlike its neighbours, Oman has preserved its traditional character while embracing modernity. The result is a country of extraordinary contrasts: towering desert dunes border lush mountain wadis, ancient mud-brick villages sit alongside gleaming modern highways, and warm Omani hospitality welcomes visitors from every nation.",
}

export function AboutOmanPage() {
  const { t } = useTranslation()
  const regions = useContentList<Region>('about-oman', 'regions', FALLBACK_REGIONS)
  const facts = useContentList<Fact>('about-oman', 'facts', FALLBACK_FACTS).map((f, i) => ({ ...f, icon: FACT_ICONS[i % FACT_ICONS.length] }))
  const highlights = useContentList<Highlight>('about-oman', 'highlights', FALLBACK_HIGHLIGHTS).map((h, i) => ({ ...h, icon: HIGHLIGHT_ICONS[i % HIGHLIGHT_ICONS.length] }))
  const intro = useContentSection('about-oman', 'intro', FALLBACK_INTRO)

  return (
    <>
      <PageHero
        image={images.hero.aboutOman}
        title={t('pages.aboutOman')}
        subtitle={t('pages.aboutOmanSubtitle')}
        compact
      />

      {/* Why Oman intro */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading label="The Destination" title={t('aboutOman.whyTitle')} />
            <p className="mt-4 text-lg leading-relaxed text-sand-700">{t('aboutOman.whyDesc')}</p>
            <p className="mt-4 leading-relaxed text-sand-600">{intro.text}</p>
            <div className="mt-8 flex gap-4">
              <Link to="/tours">
                <Button variant="primary">{t('hero.ctaTours')}</Button>
              </Link>
              <Link to="/tailor-made">
                <Button variant="secondary">{t('hero.planTrip')}</Button>
              </Link>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <SafeImage src={images.sections.desert} alt="" className="h-52 rounded-2xl object-cover shadow-xl" />
            <SafeImage src={images.sections.wadi} alt="" className="mt-8 h-52 rounded-2xl object-cover shadow-xl" />
          </motion.div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="bg-ocean-900 py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="mb-10 text-center font-display text-3xl font-bold text-white">
            {t('aboutOman.factsTitle')}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-400/20 text-gold-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-sand-400">{label}</p>
                  <p className="mt-0.5 font-medium text-white">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key icons */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <SectionHeading label="Highlights" title="What Makes Oman Special" align="center" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 rounded-2xl border border-sand-200 bg-white p-6 text-center shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-base font-semibold text-sand-900">{title}</h3>
              <p className="text-sm leading-relaxed text-sand-600">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Regions grid */}
      <section className="bg-sand-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading label="Destinations" title="Key Regions of Oman" align="center" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-md"
              >
                <SafeImage src={r.image || images.sections.desert} alt="" className="h-44 w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-sand-900">{r.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand-600">{r.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold text-sand-900">Ready to Discover Oman?</h2>
        <p className="mx-auto mt-4 max-w-xl text-sand-600">
          Let our local experts craft the perfect Omani adventure for you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/tailor-made">
            <Button variant="primary">{t('hero.planTrip')}</Button>
          </Link>
          <Link to="/tours">
            <Button variant="secondary">{t('hero.ctaTours')}</Button>
          </Link>
        </div>
      </section>
    </>
  )
}
