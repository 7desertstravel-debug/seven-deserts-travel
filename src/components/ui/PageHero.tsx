import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { SafeImage } from './SafeImage'

type PageHeroProps = {
  image: string
  title: string
  subtitle?: string
  children?: ReactNode
  compact?: boolean
  align?: 'start' | 'center'
}

export function PageHero({
  image,
  title,
  subtitle,
  children,
  compact = false,
  align = 'start',
}: PageHeroProps) {
  return (
    <section className={`relative overflow-hidden ${compact ? 'min-h-[38vh]' : 'min-h-[52vh] md:min-h-[58vh]'}`}>
      <div className="absolute inset-0">
        <SafeImage src={image} alt="" className="h-full w-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
        <div className="pattern-dots absolute inset-0 opacity-30" />
      </div>
      <div
        className={`relative mx-auto flex max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-16 ${
          align === 'center' ? 'items-center text-center' : ''
        } ${compact ? 'pt-24' : 'pt-32'}`}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={align === 'center' ? 'max-w-3xl' : 'max-w-4xl'}
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            7 Deserts Oman
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-lg text-sand-100/90 md:text-xl">{subtitle}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-sand-50 to-transparent" />
    </section>
  )
}
