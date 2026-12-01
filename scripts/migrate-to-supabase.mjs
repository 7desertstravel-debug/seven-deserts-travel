// One-time migration: seeds the Supabase CMS tables with the site's current
// content, so the admin panel shows real data on day one instead of an empty
// state. Safe to re-run — categories/tours upsert on their unique slug, and
// content_items are only seeded into a section if it's still empty.
//
// Usage:
//   node --env-file=.env scripts/migrate-to-supabase.mjs
//
// Requires VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY (same vars the app
// uses) to be set, and supabase/cms-schema.sql to have already been run
// against the project.

import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const url = process.env.VITE_SUPABASE_URL
const anonKey = process.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  console.error('Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY. Run with: node --env-file=.env scripts/migrate-to-supabase.mjs')
  process.exit(1)
}

const supabase = createClient(url, anonKey)

const siteContentPath = fileURLToPath(new URL('../src/data/site-content.json', import.meta.url))
const siteContent = JSON.parse(readFileSync(siteContentPath, 'utf8'))

async function migrateTours() {
  console.log(`Migrating ${siteContent.categories.length} categories…`)
  for (const [categoryIndex, category] of siteContent.categories.entries()) {
    const { data: categoryRow, error: categoryError } = await supabase
      .from('tour_categories')
      .upsert(
        { slug: category.slug, order_index: categoryIndex, title: { en: category.title } },
        { onConflict: 'slug' },
      )
      .select()
      .single()

    if (categoryError) {
      console.error(`  ✗ category "${category.title}":`, categoryError.message)
      continue
    }
    console.log(`  ✓ ${category.title} (${category.tours.length} tours)`)

    for (const [tourIndex, tour] of category.tours.entries()) {
      const { error: tourError } = await supabase.from('tours').upsert(
        {
          category_id: categoryRow.id,
          tour_slug: tour.id,
          order_index: tourIndex,
          title: { en: tour.title },
          description: { en: tour.description },
          notes: { en: tour.notes ?? '' },
        },
        { onConflict: 'category_id,tour_slug' },
      )
      if (tourError) console.error(`    ✗ tour "${tour.title}":`, tourError.message)
    }
  }
}

async function ensureSection(pageSlug, sectionKey, sectionType, fields = {}) {
  const { data, error } = await supabase
    .from('content_sections')
    .upsert(
      { page_slug: pageSlug, section_key: sectionKey, section_type: sectionType, fields },
      { onConflict: 'page_slug,section_key', ignoreDuplicates: true },
    )
    .select()
    .single()
  if (error) {
    console.error(`  ✗ section ${pageSlug}/${sectionKey}:`, error.message)
    return null
  }
  return data
}

async function seedListSection(pageSlug, sectionKey, items) {
  const section = await ensureSection(pageSlug, sectionKey, 'list')
  if (!section) return

  const { count } = await supabase
    .from('content_items')
    .select('id', { count: 'exact', head: true })
    .eq('section_id', section.id)

  if (count && count > 0) {
    console.log(`  – ${pageSlug}/${sectionKey}: already has ${count} item(s), skipping seed`)
    return
  }

  const rows = items.map((fields, i) => ({ section_id: section.id, order_index: i, fields }))
  const { error } = await supabase.from('content_items').insert(rows)
  if (error) console.error(`  ✗ ${pageSlug}/${sectionKey} items:`, error.message)
  else console.log(`  ✓ ${pageSlug}/${sectionKey}: seeded ${rows.length} item(s)`)
}

async function seedFieldsSection(pageSlug, sectionKey, fields) {
  const { data: existing } = await supabase
    .from('content_sections')
    .select('id, fields')
    .eq('page_slug', pageSlug)
    .eq('section_key', sectionKey)
    .maybeSingle()

  if (existing && Object.keys(existing.fields ?? {}).length > 0) {
    console.log(`  – ${pageSlug}/${sectionKey}: already has content, skipping seed`)
    return
  }

  await ensureSection(pageSlug, sectionKey, 'fields', fields)
  console.log(`  ✓ ${pageSlug}/${sectionKey}: seeded`)
}

async function seedSiteImages() {
  const rows = Object.entries(SEED_IMAGES).map(([key, url]) => ({ key, url }))
  const { error } = await supabase.from('site_images').upsert(rows, { onConflict: 'key', ignoreDuplicates: true })
  if (error) console.error('  ✗ site_images:', error.message)
  else console.log(`  ✓ seeded ${rows.length} image key(s) (skipped if already set)`)
}

// Mirrors the FALLBACK_* constants in the corresponding page components, so
// the admin panel starts out showing exactly what's already live.
const TESTIMONIALS = [
  { _shared: { name: 'Sarah M.', rating: '5', avatar: 'SM' }, en: { country: 'Germany', text: 'Our desert safari in Wahiba Sands was absolutely magical. The local guides knew exactly the best spots and timings — an experience we will never forget.' } },
  { _shared: { name: 'Ahmad Al-Rashidi', rating: '5', avatar: 'AR' }, en: { country: 'UAE', text: '7 Deserts organised the perfect family trip across Oman. Every detail was taken care of, from the hotel to the guides. Truly exceptional service.' } },
  { _shared: { name: 'Marco Bianchi', rating: '5', avatar: 'MB' }, en: { country: 'Italy', text: 'Wadi Shab was breathtaking. The team made us feel like VIP travellers throughout the journey. I would recommend 7 Deserts to anyone visiting Oman.' } },
  { _shared: { name: 'Sophie Laurent', rating: '5', avatar: 'SL' }, en: { country: 'France', text: 'The tailor-made itinerary was perfectly suited to our interests. Jebel Akhdar and Nizwa Fort were highlights we will treasure forever.' } },
]

const ABOUT_STATS = [
  { _shared: { value: '15+' }, en: { label: 'Years of Experience' } },
  { _shared: { value: '20,000+' }, en: { label: 'Happy Travellers' } },
  { _shared: { value: '100+' }, en: { label: 'Tour Destinations' } },
  { _shared: { value: '100%' }, en: { label: 'Professional Local Guide' } },
]

const ABOUT_VALUES = [
  { en: { title: 'Expert Omani Guides', desc: 'Our excursions are led exclusively by professional, English-speaking Omani guides. Born and raised in Oman, they offer unmatched insight into local hospitality, traditional values, and the authentic Omani way of life.' } },
  { en: { title: 'Responsible Tourism', desc: 'We implement responsible tourism practices to deliver mindful, high-quality experiences. From supporting local economies to fostering cultural respect, every journey we craft leaves a positive and lasting impact.' } },
  { en: { title: 'Community First', desc: 'We actively involve residents and local businesses in our tours and operations. By channelling economic benefits directly into host communities, we boost livelihoods and create meaningful connections between visitors and locals.' } },
]

const ABOUT_LEADERSHIP = {
  _shared: { name: 'Hussain Almawali', email: 'hussain@7desertstravel.com' },
  en: { role: 'General Manager' },
}

const ABOUT_HIGHLIGHTS = [
  { en: { text: 'Customised itineraries to your needs' } },
  { en: { text: 'English-speaking local guides' } },
  { en: { text: 'Flexible tours for every traveller' } },
]

const CONTACT_DETAILS = {
  _shared: { email: 'info@7desertstravel.com', phone: '+96896612883', whatsapp: '96896612883' },
}

const TRAVEL_GUIDE_MONTHS = [
  { _shared: { month: 'Sep – Nov', temp: '25–33°C', icon: '🌤️', best: 'true' }, en: { weather: 'Warm & sunny' } },
  { _shared: { month: 'Dec – Feb', temp: '18–28°C', icon: '☀️', best: 'true' }, en: { weather: 'Cool & pleasant' } },
  { _shared: { month: 'Mar – May', temp: '25–35°C', icon: '🌤️', best: 'true' }, en: { weather: 'Warm & clear' } },
  { _shared: { month: 'Jun – Aug', temp: '35–45°C', icon: '🌡️', best: 'false' }, en: { weather: 'Very hot & humid' } },
]

const TRAVEL_GUIDE_TIPS = [
  { en: { title: 'Dress Code', desc: 'Oman is a conservative Muslim country. Cover shoulders and knees in public areas and mosques. Swimwear is fine at beaches and hotel pools.' } },
  { en: { title: 'Safety', desc: 'Oman is extremely safe. Crime rates are very low. Exercise normal caution — it is one of the safest destinations in the world.' } },
  { en: { title: 'Currency & Payments', desc: 'The Omani Rial (OMR) is the currency. Credit cards are accepted widely. ATMs available in all cities. 1 OMR ≈ 2.60 USD.' } },
  { en: { title: 'Connectivity', desc: 'Mobile data is cheap and fast. Buy a local SIM at the airport (Omantel or Ooredoo). WhatsApp and other apps work freely.' } },
  { en: { title: 'Getting There', desc: 'Muscat International Airport (MCT) connects to over 60 countries. Direct flights from Europe, Asia, Africa, and the Gulf.' } },
  { en: { title: 'Getting Around', desc: 'Renting a 4WD is recommended for exploring wadis and mountains. Taxis and ride-sharing available in cities. Roads are excellent.' } },
  { en: { title: 'Health', desc: 'No vaccinations required. Tap water is safe in cities. Apply high-SPF sunscreen year-round. Stay hydrated in the heat.' } },
  { en: { title: 'Ramadan', desc: 'During Ramadan, eating/drinking in public is restricted during daylight hours. Many restaurants open after sunset. Respect local customs.' } },
]

const ABOUT_OMAN_INTRO = {
  en: {
    text: "Oman is one of the Arabian Peninsula's most unique and underexplored destinations. Unlike its neighbours, Oman has preserved its traditional character while embracing modernity. The result is a country of extraordinary contrasts: towering desert dunes border lush mountain wadis, ancient mud-brick villages sit alongside gleaming modern highways, and warm Omani hospitality welcomes visitors from every nation.",
  },
}

const ABOUT_OMAN_FACTS = [
  { en: { label: 'Capital', value: 'Muscat' } },
  { en: { label: 'Language', value: 'Arabic (English widely spoken)' } },
  { en: { label: 'Currency', value: 'Omani Rial (OMR)' } },
  { en: { label: 'Best time to visit', value: 'October – April' } },
  { en: { label: 'Time zone', value: 'UTC+4 (GST)' } },
  { en: { label: 'Climate', value: 'Arid; pleasant Oct–Apr' } },
]

const ABOUT_OMAN_HIGHLIGHTS = [
  { en: { title: 'Ancient Forts & Souqs', desc: 'Over 500 forts dot the Omani landscape — each a window into a rich and proud history.' } },
  { en: { title: 'Dramatic Landscapes', desc: 'From 3,000m mountains to below-sea-level wadis — the geography is endlessly varied.' } },
  { en: { title: 'Pristine Coastline', desc: 'Over 3,165km of unspoiled coastline, home to nesting turtles and turquoise coves.' } },
  { en: { title: 'Safe & Welcoming', desc: 'Oman is globally recognised as one of the safest and most welcoming countries on earth.' } },
]

const ABOUT_OMAN_REGIONS = [
  { _shared: { image: '/images/9.jpg' }, en: { name: 'Muscat & Surroundings', desc: 'The cosmopolitan capital blends modern architecture with historic forts, the magnificent Sultan Qaboos Grand Mosque, and a vibrant coastal corniche.' } },
  { _shared: { image: '/images/1.jpg' }, en: { name: 'Wahiba Sands', desc: 'A vast, living desert of towering red-gold dunes stretching 180 km. Camp under the stars and experience Bedouin culture at its most authentic.' } },
  { _shared: { image: '/images/8.jpg' }, en: { name: 'Wadi Shab & Bimmah', desc: 'Emerald pools hidden deep inside dramatic canyon walls — one of the most rewarding hikes in Oman, rewarded by crystal-clear swimming holes.' } },
  { _shared: { image: '/images/9.jpg' }, en: { name: 'Nizwa & the Interior', desc: "Oman's ancient capital, home to a magnificent 17th-century fort and the most atmospheric Friday souq, overflowing with silver jewellery and frankincense." } },
  { _shared: { image: '/images/10.jpg' }, en: { name: 'Jebel Akhdar & Jebel Shams', desc: 'The Green Mountain and the Grand Canyon of Arabia — cool alpine air, terraced rose gardens, and views that stretch to the horizon.' } },
  { _shared: { image: '/images/6.jpg' }, en: { name: 'Musandam Peninsula', desc: 'The "Norway of Arabia": dramatic fjords, crystal waters, and traditional dhow cruises through one of the most spectacular coastal landscapes on earth.' } },
]

const VISA_STEPS = [
  { en: { title: 'Visit E-Visa Portal', desc: 'Go to the official Royal Oman Police e-visa website at evisa.rop.gov.om.' } },
  { en: { title: 'Register an Account', desc: 'Create a user account with your email address and set a secure password.' } },
  { en: { title: 'Apply for Tourist Visa', desc: 'Select "Unspoiled Visa (Tourist Visa)" and complete your application form.' } },
  { en: { title: 'Pay Online', desc: 'Enter the required amount and pay securely using your credit card.' } },
]

const VISA_TIPS = [
  { en: { text: 'Book your visa well in advance before travelling to Oman.' } },
  { en: { text: 'Only the Royal Oman Police portal is official. Beware of fake sites.' } },
  { en: { text: 'Contact your Embassy for travel advice or visa queries.' } },
  { en: { text: "Check processing times early — don't leave it to the last minute." } },
]

const RENTCAR_SERVICES = [
  { en: { title: 'Airport Transfers', desc: 'Seamless pick-up and drop-off at all major Oman airports.' } },
  { en: { title: 'Self-Drive Rentals', desc: 'Explore Oman at your own pace with our wide vehicle fleet.' } },
  { en: { title: 'Chauffeur Service', desc: 'Sit back and relax while our expert drivers take you there.' } },
  { en: { title: 'Long-Term Rentals', desc: 'Flexible long-term hire options to suit extended stays.' } },
]

const RENTCAR_WHY_US = [
  { en: { text: 'Competitive & transparent pricing' } },
  { en: { text: 'Wide selection of modern vehicles' } },
  { en: { text: 'City centre & airport locations' } },
  { en: { text: 'Dedicated 24/7 customer support' } },
]

const SEED_IMAGES = {
  'hero.home': '/images/1.jpg',
  'hero.about': '/images/11.jpg',
  'hero.contact': '/images/6.jpg',
}

async function main() {
  await migrateTours()

  console.log('Seeding Home content…')
  await seedListSection('home', 'testimonials', TESTIMONIALS)

  console.log('Seeding About Us content…')
  await seedListSection('about', 'stats', ABOUT_STATS)
  await seedListSection('about', 'values', ABOUT_VALUES)
  await seedListSection('about', 'highlights', ABOUT_HIGHLIGHTS)
  await seedFieldsSection('about', 'leadership', ABOUT_LEADERSHIP)

  console.log('Seeding Contact content…')
  await seedFieldsSection('contact', 'details', CONTACT_DETAILS)

  console.log('Seeding Travel Guide content…')
  await seedListSection('travel-guide', 'months', TRAVEL_GUIDE_MONTHS)
  await seedListSection('travel-guide', 'tips', TRAVEL_GUIDE_TIPS)

  console.log('Seeding About Oman content…')
  await seedFieldsSection('about-oman', 'intro', ABOUT_OMAN_INTRO)
  await seedListSection('about-oman', 'facts', ABOUT_OMAN_FACTS)
  await seedListSection('about-oman', 'highlights', ABOUT_OMAN_HIGHLIGHTS)
  await seedListSection('about-oman', 'regions', ABOUT_OMAN_REGIONS)

  console.log('Seeding Visa content…')
  await seedListSection('visa', 'steps', VISA_STEPS)
  await seedListSection('visa', 'tips', VISA_TIPS)

  console.log('Seeding Rent-a-Car content…')
  await seedListSection('rent-car', 'services', RENTCAR_SERVICES)
  await seedListSection('rent-car', 'whyUs', RENTCAR_WHY_US)

  console.log('Seeding site images (only fills in keys that are not already set)…')
  await seedSiteImages()

  console.log('Done.')
}

main()
