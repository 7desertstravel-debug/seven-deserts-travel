/** Image URLs — using local images from /public/images/ */

const local = (name: string) => `/images/${name}`
const client = (name: string) => `/images/client/${name}`

export const images = {
  hero: {
    home: client('musandam-canyon-hike.jpg'),
    tours: client('wadi-bani-awf-canyon.jpg'),
    about: client('muscat-palace-group-tour.jpg'),
    visa: client('grand-mosque-wide.jpg'),
    rentCar: client('rental-suv.png'),
    auth: client('wadi-oasis-pools.jpg'),
    booking: client('dhow-cruise-deck.jpg'),
    bookings: client('fort-walls-tour-group.jpg'),
    contact: client('hotel-resort-night.jpg'),
    tailoredTrips: client('desert-dunes-walkers-sunset.jpg'),
    aboutOman: client('jebel-akhdar-resort-pool.jpg'),
    travelGuide: client('musandam-tidal-flats.jpg'),
  },
  heroSlides: [
    { src: client('wahiba-sands-camp.jpg'), location: 'Wahiba Sands' },
    { src: client('wadi-shab-cave-swim.jpg'), location: 'Wadi Shab' },
    { src: client('fort-walls-tour-group.jpg'), location: 'Nizwa Fort' },
    { src: client('jebel-akhdar-resort-pool.jpg'), location: 'Jebel Akhdar' },
    { src: client('musandam-canyon-hike.jpg'), location: 'Jebel Shams' },
  ],
  sections: {
    desert: client('wahiba-camel-caravan.jpg'),
    wadi: client('wadi-oasis-pools.jpg'),
    coast: client('snorkeling-reef.jpg'),
    fort: client('fort-walls-tour-group.jpg'),
    mountains: client('jebel-shams-aerial-canyon.jpg'),
    culture: client('traditional-souk.jpg'),
  },
  exploreOman: {
    nature: client('wadi-bani-awf-canyon.jpg'),
    heritage: client('fort-walls-tour-group.jpg'),
    desert: client('wahiba-sands-camp.jpg'),
    mountains: client('canyon-mountain-village.jpg'),
    luxury: client('jebel-akhdar-resort-pool.jpg'),
    selfdrive: client('self-drive-rooftop-tent.jpg'),
  },
  category: {
    'few-hours-day-tour': client('royal-opera-house-interior.jpg'),
    'one-day-tour': client('fort-walls-tour-group.jpg'),
    '2-days-tour': client('wadi-bani-khalid-gathering.jpg'),
    '3-days-tour': client('bedouin-majlis-visit.jpg'),
    '4-days-tour': client('desert-camp-aerial.jpg'),
    '5-days-tour': client('musandam-canyon-hike.jpg'),
    '6-days-tour': client('bahla-fort-gate.jpg'),
    '8-days-tour': client('muscat-grand-mosque-tour.jpg'),
    '10-days-tour': client('desert-dunes-couple.jpg'),
    '15-days-tour': client('wadi-bani-awf-canyon.jpg'),
    'adventure-packages': client('hiking-terraced-village.jpg'),
  } as Record<string, string>,
  gallery: [
    client('misfat-al-abriyyin-aerial.jpg'),
    client('musandam-canyon-hike.jpg'),
    client('royal-opera-house-muscat.jpg'),
    client('camel-race-tradition.jpg'),
    client('bimah-sinkhole-swim.jpg'),
    client('musandam-tidal-flats.jpg'),
    client('desert-dunes-walkers-sunset.jpg'),
  ],
  fallback: local('placeholder-desert.svg'),
}

const tourPool = [
  client('wahiba-sands-camp.jpg'),
  client('wadi-oasis-pools.jpg'),
  client('wadi-shab-cave-swim.jpg'),
  client('nizwa-fort-cannons.jpg'),
  client('fort-walls-tour-group.jpg'),
  client('jebel-shams-aerial-canyon.jpg'),
  client('desert-dunes-resort-view.jpg'),
  client('musandam-tidal-flats.jpg'),
  client('wahiba-camel-caravan.jpg'),
  client('jebel-akhdar-terraces-aerial.jpg'),
  client('snorkeling-reef.jpg'),
  client('camel-race-tradition.jpg'),
]

function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h << 5) - h + s.charCodeAt(i)
  return Math.abs(h)
}

export function getCategoryImage(slug: string) {
  return images.category[slug] ?? images.sections.desert
}

export function getTourImage(tourId: string, categorySlug: string) {
  const id = tourId.toLowerCase()
  if (id.includes('dolphin') || id.includes('snorkel') || id.includes('coast') || id.includes('dhow'))
    return images.sections.coast
  if (id.includes('wadi') || id.includes('sinkhole')) return images.sections.wadi
  if (id.includes('fort') || id.includes('nizwa') || id.includes('castle') || id.includes('mosque'))
    return images.sections.fort
  if (id.includes('jebel') || id.includes('mountain') || id.includes('shams') || id.includes('safari'))
    return images.sections.mountains
  return tourPool[hash(tourId + categorySlug) % tourPool.length]
}

export type PageHeroKey = keyof typeof images.hero
