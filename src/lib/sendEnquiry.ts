export type EnquiryKind = 'contact' | 'tailored' | 'booking'

export type EnquiryPayload = {
  kind: EnquiryKind
  name: string
  email: string
  subject?: string
  /** Extra details shown in the email as "Label: value" rows. Empty values are dropped. */
  fields?: [string, string][]
  message?: string
}

/** Name of the hidden anti-spam field rendered by <HoneypotField />. */
export const HONEYPOT_NAME = 'website'

/**
 * Sends a form submission to /api/enquiry, which emails it to the business inbox.
 * Pass the submitted <form> so the honeypot field can be read. Throws on failure.
 */
export async function sendEnquiry(payload: EnquiryPayload, form: HTMLFormElement): Promise<void> {
  const honeypot = form.elements.namedItem(HONEYPOT_NAME)
  const website = honeypot instanceof HTMLInputElement ? honeypot.value : ''

  const res = await fetch('/api/enquiry', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, website }),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new Error(data?.error ?? `Request failed (${res.status})`)
  }
}
