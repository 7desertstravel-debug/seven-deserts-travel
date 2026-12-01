import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { images } from '@/lib/images'
import { SafeImage } from '@/components/ui/SafeImage'
import { MapPin, Mail, Phone, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import { useContentSection } from '@/context/SiteContentContext'
import { FALLBACK_CONTACT } from '@/lib/contactDefaults'
import { useCategories } from '@/data/tours'

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.6 5.82c-1.01-.88-1.6-2.15-1.6-3.52h-3.13v13.44c0 1.53-1.24 2.77-2.77 2.77a2.77 2.77 0 1 1 0-5.54c.29 0 .56.04.82.12V9.9a5.9 5.9 0 0 0-.82-.06 5.9 5.9 0 0 0 0 11.8 5.9 5.9 0 0 0 5.9-5.9v-6.7a7.5 7.5 0 0 0 4.4 1.42V7.32a4.3 4.3 0 0 1-2.8-1.5z" />
    </svg>
  )
}

const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com/7desertstravel', Icon: Facebook },
  { label: 'Twitter (X)', href: 'https://x.com/7desertstravel', Icon: XIcon },
  { label: 'Instagram', href: 'https://instagram.com/7desertstravel', Icon: Instagram },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/7desertstravel', Icon: Linkedin },
  { label: 'TikTok', href: 'https://www.tiktok.com/@7desertstravel', Icon: TikTokIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/@7desertstravel', Icon: Youtube },
]

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()
  const contact = useContentSection('contact', 'details', FALLBACK_CONTACT)
  const topCategories = useCategories().slice(0, 4)

  return (
    <footer className="relative mt-auto overflow-hidden bg-sand-900 text-sand-200">
      <div className="absolute inset-0 opacity-20">
        <SafeImage src={images.sections.desert} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-sand-900/90" />
      </div>
      <div className="pattern-dots absolute inset-0 opacity-10" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4">
              <img src="/logo.jpg" alt="" className="h-14 w-14 rounded-full object-cover ring-2 ring-gold-500/50" />
              <div>
                <p className="font-display text-2xl font-bold text-white">{t('brand')}</p>
                <p className="text-sm text-sand-400">{t('tagline')}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-sand-400">{t('footer.explore')}</p>
            <div className="mt-6 space-y-2">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-sm text-sand-400 hover:text-gold-400 transition">
                <Mail className="h-4 w-4" />
                {contact.email}
              </a>
              <a href={`tel:${contact.phone}`} className="flex items-center gap-2 text-sm text-sand-400 hover:text-gold-400 transition">
                <Phone className="h-4 w-4" />
                {contact.phone}
              </a>
              <p className="flex items-center gap-2 text-sm text-sand-400">
                <MapPin className="h-4 w-4" />
                Muscat, Sultanate of Oman
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-sand-300 transition hover:bg-gold-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">Explore</p>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { to: '/', label: t('nav.home') },
                { to: '/tours', label: t('nav.tours') },
                { to: '/tailor-made', label: t('nav.tailoredTrips') },
                { to: '/travel-guide', label: t('nav.travelGuide') },
                { to: '/about-oman', label: t('nav.aboutOman') },
                { to: '/about', label: t('nav.about') },
                { to: '/contact', label: t('nav.contact') },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sand-300 transition hover:text-gold-400 hover:ps-1">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">{t('nav.services')}</p>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { to: '/visa', label: t('nav.visa') },
                { to: '/rent-car', label: t('nav.rentCar') },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sand-300 transition hover:text-gold-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-gold-400">Top Tours</p>
            <ul className="mt-4 space-y-3 text-sm">
              {topCategories.map((c) => (
                <li key={c.slug}>
                  <Link to={`/tours?category=${c.slug}`} className="text-sand-300 transition hover:text-gold-400">
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-sand-500 sm:flex-row">
          <p>© {year} {t('brand')}. {t('footer.rights')}</p>
          <p className="text-sand-600">Oman · Desert · Wadis · Culture · Heritage</p>
        </div>
      </div>
    </footer>
  )
}
