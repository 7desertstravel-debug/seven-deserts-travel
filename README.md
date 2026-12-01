# 7 Deserts – Oman Tours Website

Professional React tour agency site built from `content.md`. Features registration/login, tour browsing, booking (Supabase), English/Arabic UI, and a floating WhatsApp button.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Create a [Supabase](https://supabase.com) project and run `supabase/schema.sql` in the SQL editor.

4. Add your Supabase URL, anon key, and WhatsApp number to `.env`.

5. Start development:

```bash
npm run dev
```

## Content

Tour copy is generated from `content.md`:

```bash
npm run parse-content
```

This runs automatically before `npm run build`.

## Stripe

Bookings save with `payment_status: pending`. Connect Stripe Checkout when ready and update payment status after successful payment.

## Tech

- React 19 + Vite + TypeScript
- Tailwind CSS 4
- Supabase (auth + PostgreSQL, client-side)
- react-i18next (en / ar JSON)
- Framer Motion
