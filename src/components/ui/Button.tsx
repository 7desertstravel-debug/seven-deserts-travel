import { motion } from 'framer-motion'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'white'

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-gold-500 to-gold-600 text-white shadow-lg shadow-gold-500/25 hover:from-gold-600 hover:to-gold-600 hover:shadow-gold-500/40',
  secondary:
    'bg-gradient-to-r from-ocean-600 to-ocean-700 text-white shadow-lg shadow-ocean-700/25 hover:from-ocean-700 hover:to-ocean-800',
  outline:
    'border-2 border-gold-500/80 bg-transparent text-gold-600 hover:bg-gold-500/10',
  ghost: 'text-sand-700 hover:bg-sand-200/60',
  white: 'bg-white text-sand-900 shadow-lg hover:bg-sand-50',
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled,
  onClick,
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: Variant
}) {
  return (
    <motion.div
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={className.includes('w-full') ? 'w-full' : 'inline-flex'}
    >
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      >
        {children}
      </button>
    </motion.div>
  )
}
