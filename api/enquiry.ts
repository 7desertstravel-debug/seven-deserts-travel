/**
 * POST /api/enquiry — emails a website form submission (contact, tailor-made
 * trip, tour booking) to the business inbox via Resend.
 *
 * Runs as a Vercel Function in production; vite.config.ts mounts the same
 * handler on the dev server so `npm run dev` works too.
 *
 * Env vars (Vercel → Settings → Environment Variables, or .env locally):
 *   RESEND_API_KEY  required
 *   ENQUIRY_TO      inbox that receives enquiries (default almawalihussain@gmail.com)
 *   ENQUIRY_FROM    verified Resend sender (default "7 Deserts Website <website@7desertstravel.com>")
 */

const KINDS = {
  contact: 'Contact Message',
  tailored: 'Tailor-Made Trip Request',
  booking: 'Tour Booking Request',
} as const

type Kind = keyof typeof KINDS

type Enquiry = {
  kind: Kind
  name: string
  email: string
  subject: string
  fields: [string, string][]
  message: string
}

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : ''

// Header-safe: no line breaks in names/subjects.
const oneLine = (v: string) => v.replace(/\s+/g, ' ')

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

function parse(body: unknown): Enquiry | string {
  if (!body || typeof body !== 'object') return 'Invalid request body'
  const b = body as Record<string, unknown>

  if (typeof b.kind !== 'string' || !(b.kind in KINDS)) return 'Unknown form type'
  const name = oneLine(clean(b.name, 200))
  const email = oneLine(clean(b.email, 254))
  if (!name) return 'Name is required'
  if (!EMAIL_RE.test(email)) return 'A valid email address is required'

  const rawFields = Array.isArray(b.fields) ? b.fields.slice(0, 20) : []
  const fields: [string, string][] = []
  for (const f of rawFields) {
    if (!Array.isArray(f)) continue
    const label = oneLine(clean(f[0], 60))
    const value = clean(f[1], 500)
    if (label && value) fields.push([label, value])
  }

  return {
    kind: b.kind as Kind,
    name,
    email,
    subject: oneLine(clean(b.subject, 150)),
    fields,
    message: clean(b.message, 5000),
  }
}

function render(e: Enquiry) {
  const title = KINDS[e.kind]
  const subject = `[Website] ${title} – ${e.name}${e.subject ? `: ${e.subject}` : ''}`
  const rows: [string, string][] = [['Name', e.name], ['Email', e.email], ...e.fields]

  const text = [
    `${title} from the 7 Deserts website`,
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    ...(e.subject ? [`Subject: ${e.subject}`] : []),
    '',
    e.message ? `Message:\n${e.message}` : '(no message)',
    '',
    'Reply to this email to respond to the customer directly.',
  ].join('\n')

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#2b2118;line-height:1.5">
<h2 style="margin:0 0 12px">${escapeHtml(title)}</h2>
<table cellpadding="6" style="border-collapse:collapse">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="font-weight:bold;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td>${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`,
  )
  .join('\n')}
${e.subject ? `<tr><td style="font-weight:bold">Subject</td><td>${escapeHtml(e.subject)}</td></tr>` : ''}
</table>
${e.message ? `<h3 style="margin:20px 0 6px">Message</h3><p style="white-space:pre-wrap;margin:0">${escapeHtml(e.message)}</p>` : ''}
<p style="margin-top:24px;color:#8a7a68;font-size:12px">Sent from the 7 Deserts website. Reply to this email to respond to the customer directly.</p>
</body></html>`

  return { subject, text, html }
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json(400, { error: 'Invalid JSON' })
  }

  // Honeypot: real visitors never fill this hidden field; bots usually do.
  // Pretend success so bots don't retry.
  if (body && typeof body === 'object' && clean((body as Record<string, unknown>).website, 200)) {
    return json(200, { ok: true })
  }

  const enquiry = parse(body)
  if (typeof enquiry === 'string') return json(400, { error: enquiry })

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[enquiry] RESEND_API_KEY is not set')
    return json(503, { error: 'Email sending is not configured' })
  }
  const to = process.env.ENQUIRY_TO || 'almawalihussain@gmail.com'
  const from = process.env.ENQUIRY_FROM || '7 Deserts Website <website@7desertstravel.com>'

  const { subject, text, html } = render(enquiry)

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((s) => s.trim()).filter(Boolean),
      reply_to: enquiry.email,
      subject,
      text,
      html,
    }),
  })

  if (!res.ok) {
    console.error('[enquiry] Resend error', res.status, await res.text())
    return json(502, { error: 'Could not send email' })
  }
  return json(200, { ok: true })
}
