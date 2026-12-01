import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function SectionHeading({
  label,
  title,
  description,
  subtitle,
  align = 'center',
  action,
  light = false,
}: {
  label?: string
  title: string
  description?: string
  subtitle?: string
  align?: 'center' | 'start'
  action?: ReactNode
  light?: boolean
}) {
  const centered = align === 'center'
  const body = subtitle ?? description
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      className={`mb-10 md:mb-14 ${centered ? 'text-center' : ''}`}
    >
      <div className={`flex flex-col gap-4 ${centered ? 'items-center' : 'sm:flex-row sm:items-end sm:justify-between'}`}>
        <div className={centered ? 'max-w-2xl' : ''}>
          {label && (
            <span className={`mb-3 inline-block text-xs font-bold uppercase tracking-[0.25em] ${light ? 'text-gold-400' : 'text-gold-600'}`}>
              {label}
            </span>
          )}
          <h2 className={`font-display text-3xl font-bold md:text-4xl lg:text-[2.75rem] ${light ? 'text-white' : 'text-sand-900'}`}>
            {title}
          </h2>
          {body && (
            <p className={`mt-3 md:text-lg ${light ? 'text-sand-300' : 'text-sand-600'} ${centered ? 'mx-auto max-w-xl' : 'max-w-2xl'}`}>
              {body}
            </p>
          )}
        </div>
        {action}
      </div>
    </motion.div>
  )
}
