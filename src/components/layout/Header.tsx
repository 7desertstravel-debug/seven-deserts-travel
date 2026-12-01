import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrolled } from '@/hooks/useScrolled'
import { LanguageSelector } from '@/components/layout/LanguageSelector'

function Dropdown({
  label,
  items,
  transparent,
}: {
  label: string
  items: { to: string; label: string }[]
  transparent: boolean
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1 text-sm font-medium transition ${
          transparent ? 'text-white/90 hover:text-white' : 'text-sand-700 hover:text-gold-600'
        }`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className={`absolute start-0 top-full z-[60] mt-2 min-w-[11rem] overflow-hidden rounded-xl border py-1 shadow-xl ${
              transparent
                ? 'border-white/20 bg-sand-900/95 backdrop-blur-xl'
                : 'border-sand-200 bg-white shadow-sand-900/10'
            }`}
          >
            {items.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 text-sm transition ${
                  transparent
                    ? 'text-white/90 hover:bg-white/10 hover:text-gold-300'
                    : 'text-sand-700 hover:bg-sand-50 hover:text-gold-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Header() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false)
  const scrolled = useScrolled(40)
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const transparent = onHome && !scrolled && !open

  // Core nav links shown directly
  const mainLinks = [
    { to: '/', label: t('nav.home'), end: true },
    { to: '/tours', label: t('nav.tours') },
    { to: '/tailor-made', label: t('nav.tailoredTrips') },
    { to: '/contact', label: t('nav.contact') },
  ]

  // "More" dropdown — secondary pages tucked away
  const moreLinks = [
    { to: '/travel-guide', label: t('nav.travelGuide') },
    { to: '/about-oman', label: t('nav.aboutOman') },
    { to: '/about', label: t('nav.about') },
    { to: '/visa', label: t('nav.visa') },
  ]

  // Mobile-only: links shown directly (More links are collapsed under a toggle below)
  const mobileLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/tours', label: t('nav.tours') },
    { to: '/tailor-made', label: t('nav.tailoredTrips') },
    { to: '/contact', label: t('nav.contact') },
    { to: '/rent-car', label: t('nav.rentCar') },
  ]

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-sm font-medium transition-colors after:absolute after:-bottom-1 after:start-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-gold-400 after:transition-transform hover:after:scale-x-100 ${
      isActive ? 'text-gold-500 after:scale-x-100' : transparent ? 'text-white/90 hover:text-white' : 'text-sand-700 hover:text-gold-600'
    }`

  const planBtnClass = transparent
    ? 'rounded-full bg-gold-400 px-4 py-2 text-sm font-semibold text-sand-900 shadow-lg shadow-gold-400/30 hover:bg-gold-300 transition whitespace-nowrap'
    : 'rounded-full bg-gradient-to-r from-gold-500 to-gold-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-gold-500/25 hover:from-gold-600 hover:to-gold-600 transition whitespace-nowrap'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        transparent
          ? 'border-transparent bg-transparent'
          : 'border-b border-sand-200/50 bg-sand-50/90 shadow-sm shadow-sand-900/5 backdrop-blur-xl'
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:py-3"
      >
        {/* Logo */}
        <Link to="/" className="group flex shrink-0 items-center gap-3">
          <div className="relative">
            <img
              src="/logo.jpg"
              alt={t('brand')}
              className={`relative z-10 h-14 w-14 rounded-full object-cover ring-2 transition sm:h-16 sm:w-16 ${
                transparent ? 'ring-white/40' : 'ring-gold-400/50'
              }`}
            />
          </div>
          <div>
            <span
              className={`block font-display text-xl font-bold tracking-wide leading-tight transition sm:text-2xl ${
                transparent ? 'text-white' : 'text-sand-900'
              }`}
            >
              {t('brand')}
            </span>
            <p className={`hidden text-xs leading-tight sm:block ${transparent ? 'text-white/65' : 'text-sand-500'}`}>
              {t('tagline')}
            </p>
          </div>
        </Link>

        {/* Desktop nav — shown at xl (1280px+) */}
        <nav className="hidden items-center gap-5 xl:flex">
          {mainLinks.map((l, i) => (
            <motion.div
              key={l.to}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 + i * 0.04, duration: 0.35 }}
            >
              <NavLink to={l.to} className={navClass} end={l.end}>
                {l.label}
              </NavLink>
            </motion.div>
          ))}

          {/* More dropdown */}
          <Dropdown label={t('nav.more')} items={moreLinks} transparent={transparent} />
        </nav>

        {/* Right side */}
        <div className="hidden items-center gap-2 xl:flex">
          <LanguageSelector transparent={transparent} />
          <Link to="/tailor-made" className={planBtnClass}>
            {t('nav.planTrip')}
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={`rounded-xl p-2.5 xl:hidden ${transparent ? 'text-white' : 'text-sand-800'}`}
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-sand-200/50 bg-sand-50/98 backdrop-blur-xl xl:hidden"
          >
            <nav className="flex flex-col gap-0.5 px-4 py-4">
              {mobileLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium transition ${
                      isActive ? 'bg-gold-50 text-gold-700' : 'text-sand-800 hover:bg-sand-200/60'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}

              {/* More — collapsed by default */}
              <button
                type="button"
                onClick={() => setMobileMoreOpen((v) => !v)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-sand-800 transition hover:bg-sand-200/60"
              >
                {t('nav.more')}
                <ChevronDown className={`h-4 w-4 transition-transform ${mobileMoreOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {mobileMoreOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-0.5 ps-4">
                      {moreLinks.map((l) => (
                        <NavLink
                          key={l.to}
                          to={l.to}
                          onClick={() => setOpen(false)}
                          className={({ isActive }) =>
                            `rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                              isActive ? 'bg-gold-50 text-gold-700' : 'text-sand-600 hover:bg-sand-200/60'
                            }`
                          }
                        >
                          {l.label}
                        </NavLink>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="px-4 pt-2">
                <LanguageSelector variant="mobile" onSelect={() => setOpen(false)} />
              </div>
              <hr className="my-2 border-sand-200" />
              <Link
                to="/tailor-made"
                onClick={() => setOpen(false)}
                className="mx-4 rounded-full bg-gold-500 py-3 text-center font-semibold text-white"
              >
                {t('nav.planTrip')}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
