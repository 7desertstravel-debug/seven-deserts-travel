import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  MapPin, Star, Users, Globe, Award, ChevronRight, ChevronLeft,
  Compass, Shield,
  Leaf, Clock, HeartHandshake, Map
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SafeImage } from '@/components/ui/SafeImage'
import { images } from '@/lib/images'
import { useContentList } from '@/context/SiteContentContext'

type Testimonial = {
  name: string
  country: string
  rating: string
  text: string
  avatar: string
}

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    name: 'Sarah M.',
    country: 'Germany',
    rating: '5',
    text: 'Our desert safari in Wahiba Sands was absolutely magical. The local guides knew exactly the best spots and timings — an experience we will never forget.',
    avatar: 'SM',
  },
  {
    name: 'Ahmad Al-Rashidi',
    country: 'UAE',
    rating: '5',
    text: '7 Deserts organised the perfect family trip across Oman. Every detail was taken care of, from the hotel to the guides. Truly exceptional service.',
    avatar: 'AR',
  },
  {
    name: 'Marco Bianchi',
    country: 'Italy',
    rating: '5',
    text: 'Wadi Shab was breathtaking. The team made us feel like VIP travellers throughout the journey. I would recommend 7 Deserts to anyone visiting Oman.',
    avatar: 'MB',
  },
  {
    name: 'Sophie Laurent',
    country: 'France',
    rating: '5',
    text: 'The tailor-made itinerary was perfectly suited to our interests. Jebel Akhdar and Nizwa Fort were highlights we will treasure forever.',
    avatar: 'SL',
  },
]

export function HomePage() {
  const { t } = useTranslation()
  const testimonials = useContentList<Testimonial>('home', 'testimonials', FALLBACK_TESTIMONIALS)
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const [heroSlide, setHeroSlide] = useState(0)
  const [reviewIdx, setReviewIdx] = useState(0)

  const slides = images.heroSlides

  useEffect(() => {
    const id = setInterval(() => setHeroSlide((s) => (s + 1) % slides.length), 5000)
    return () => clearInterval(id)
  }, [slides.length])

  const prevSlide = () => setHeroSlide((s) => (s - 1 + slides.length) % slides.length)
  const nextSlide = () => setHeroSlide((s) => (s + 1) % slides.length)

  const whyUsItems = [
    { icon: Compass, title: t('home.whyUs1'), desc: t('home.whyUs1Desc') },
    { icon: Map, title: t('home.whyUs2'), desc: t('home.whyUs2Desc') },
    { icon: HeartHandshake, title: t('home.whyUs3'), desc: t('home.whyUs3Desc') },
    { icon: Award, title: t('home.whyUs4'), desc: t('home.whyUs4Desc') },
    { icon: Clock, title: t('home.whyUs5'), desc: t('home.whyUs5Desc') },
    { icon: Shield, title: t('home.whyUs6'), desc: t('home.whyUs6Desc') },
  ]

  const stats = [
    { n: t('home.stat1'), l: t('home.stat1Label'), icon: Users },
    { n: t('home.stat2'), l: t('home.stat2Label'), icon: Globe },
    { n: t('home.stat3'), l: t('home.stat3Label'), icon: Star },
    { n: t('home.stat4'), l: t('home.stat4Label'), icon: Leaf },
  ]

  return (
    <>
      {/* ── HERO CAROUSEL ── */}
      <section ref={heroRef} className="relative min-h-screen overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            key={heroSlide}
            style={{ y: bgY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 scale-110"
          >
            <SafeImage src={slides[heroSlide].src} alt="" className="h-full w-full object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="hero-overlay absolute inset-0" />
        <div className="pattern-dots absolute inset-0 opacity-20" />

        <motion.div style={{ opacity }} className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pb-24 pt-32 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5" />
              {slides[heroSlide].location}
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.1] text-white md:text-6xl lg:text-7xl">
              {t('hero.title')}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sand-100/90 md:text-xl">
              {t('hero.subtitle')}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/tailor-made">
                <Button variant="primary">{t('hero.planTrip')}</Button>
              </Link>
              <Link to="/tailor-made">
                <Button variant="white">{t('hero.tailoredItinerary')}</Button>
              </Link>
              <Link to="/tours">
                <button
                  type="button"
                  className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/10 transition"
                >
                  {t('hero.ctaTours')}
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Slide controls */}
          <div className="absolute bottom-10 start-4 flex items-center gap-3 sm:start-6">
            <button type="button" onClick={prevSlide} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30 transition">
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setHeroSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${i === heroSlide ? 'w-6 bg-gold-400' : 'w-1.5 bg-white/50'}`}
                />
              ))}
            </div>
            <button type="button" onClick={nextSlide} className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30 transition">
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute bottom-10 end-4 grid grid-cols-2 gap-3 sm:end-6 lg:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.l} className="glass-dark rounded-2xl px-4 py-3 text-center">
                <p className="font-display text-xl font-bold text-gold-400">{s.n}</p>
                <p className="text-[10px] uppercase tracking-wider text-white/70">{s.l}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="relative overflow-hidden bg-ocean-900 py-20 md:py-28">
        <div className="absolute inset-0 opacity-20">
          <SafeImage src={images.sections.desert} alt="" className="h-full w-full object-cover" />
        </div>
        <div className="hero-overlay-light absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading label="Our Advantage" title={t('home.whyUsTitle')} align="center" light />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyUsItems.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-4 rounded-2xl border border-white/10 bg-white/8 p-6 backdrop-blur-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-400/20 text-gold-400">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-sand-200/70">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 flex justify-center gap-4">
            <Link to="/tailor-made">
              <Button variant="primary">{t('hero.planTrip')}</Button>
            </Link>
            <Link to="/about">
              <Button variant="white">{t('nav.about')}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── TRUST STATS + REVIEWS ── */}
      <section className="relative overflow-hidden bg-sand-900 py-20 md:py-28">
        <div className="absolute inset-0 opacity-25">
          <SafeImage src={images.sections.wadi} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-sand-900/80" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          {/* Trust numbers */}
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map(({ n, l, icon: Icon }) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
              >
                <Icon className="h-8 w-8 text-gold-400" />
                <p className="font-display text-3xl font-bold text-white md:text-4xl">{n}</p>
                <p className="text-xs uppercase tracking-wider text-sand-400">{l}</p>
              </motion.div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="mt-20">
            <SectionHeading label="Reviews" title={t('home.reviewsTitle')} align="center" light />
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={reviewIdx}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4 }}
                  className="mx-auto max-w-2xl"
                >
                  <div className="rounded-3xl border border-white/10 bg-white/8 p-8 text-center backdrop-blur-sm md:p-10">
                    <div className="flex justify-center gap-1">
                      {Array.from({ length: Number(testimonials[reviewIdx].rating) || 5 }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
                      ))}
                    </div>
                    <p className="mt-6 text-lg leading-relaxed text-sand-200 md:text-xl">
                      "{testimonials[reviewIdx].text}"
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/20 font-bold text-gold-400">
                        {testimonials[reviewIdx].avatar}
                      </div>
                      <div className="text-start">
                        <p className="font-semibold text-white">{testimonials[reviewIdx].name}</p>
                        <p className="text-sm text-sand-400">{testimonials[reviewIdx].country}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* Review nav */}
              <div className="mt-8 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setReviewIdx((i) => (i - 1 + testimonials.length) % testimonials.length)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
                >
                  <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
                </button>
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setReviewIdx(i)}
                    className={`h-2 rounded-full transition-all ${i === reviewIdx ? 'w-6 bg-gold-400' : 'w-2 bg-white/30'}`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setReviewIdx((i) => (i + 1) % testimonials.length)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition"
                >
                  <ChevronRight className="h-5 w-5 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}
