import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'
import { HONEYPOT_NAME } from '@/lib/sendEnquiry'
import { FALLBACK_CONTACT } from '@/lib/contactDefaults'

/** Hidden field that only bots fill in; the server silently drops those submissions. */
export function HoneypotField() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label>
        Leave this field empty
        <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  )
}

/**
 * Confirmation card that replaces a form after a successful send. Scrolls itself
 * into view so the visitor sees it even if they submitted from far down the page.
 */
export function FormSuccess({
  title,
  text,
  resetLabel,
  onReset,
  className = '',
}: {
  title: string
  text?: string
  resetLabel: string
  onReset: () => void
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [])
  return (
    <motion.div
      ref={ref}
      role="status"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative flex flex-col items-center gap-4 rounded-3xl border border-green-200 bg-white p-12 text-center shadow-xl ${className}`}
    >
      <CheckCircle className="h-16 w-16 text-green-500" />
      <p className="font-display text-2xl font-bold text-sand-900">{title}</p>
      {text && <p className="text-sand-500">{text}</p>}
      <button
        type="button"
        onClick={onReset}
        className="mt-2 text-sm text-sand-500 underline hover:text-gold-600"
      >
        {resetLabel}
      </button>
    </motion.div>
  )
}

/** Shown when sending fails, with direct contact options so the enquiry isn't lost. */
export function SendErrorNotice({ email = FALLBACK_CONTACT.email }: { email?: string }) {
  const { t } = useTranslation()
  return (
    <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
      {t('form.sendError', "Sorry, we couldn't send your message. Please try again, or email us at")}{' '}
      <a href={`mailto:${email}`} className="font-semibold underline">{email}</a>.
    </p>
  )
}
