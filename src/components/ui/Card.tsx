import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Card({
  children,
  className = '',
  hover = true,
}: {
  children: ReactNode
  className?: string
  hover?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -6 } : undefined}
      className={`rounded-2xl border border-sand-200/60 bg-white p-6 shadow-lg shadow-sand-900/5 transition-shadow md:p-8 ${
        hover ? 'hover:shadow-xl hover:shadow-sand-900/10' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}
