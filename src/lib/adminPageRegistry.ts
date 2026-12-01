export type FieldSchema = {
  key: string
  label: string
  type: 'text' | 'textarea' | 'number' | 'boolean' | 'image'
  /** false = stored once, same across every language (e.g. an email address). Default true. */
  localized?: boolean
}

export type SectionDef = {
  key: string
  title: string
  type: 'fields' | 'list'
  fields: FieldSchema[]
  itemLabelField?: string
}

export type PageDef = {
  slug: string
  title: string
  sections: SectionDef[]
}

export const PAGE_REGISTRY: PageDef[] = [
  {
    slug: 'home',
    title: 'Home',
    sections: [
      {
        key: 'testimonials',
        title: 'Traveller Testimonials',
        type: 'list',
        itemLabelField: 'name',
        fields: [
          { key: 'name', label: 'Name', type: 'text', localized: false },
          { key: 'country', label: 'Country', type: 'text' },
          { key: 'rating', label: 'Rating (1-5)', type: 'number', localized: false },
          { key: 'avatar', label: 'Avatar Initials', type: 'text', localized: false },
          { key: 'text', label: 'Review Text', type: 'textarea' },
        ],
      },
    ],
  },
  {
    slug: 'about',
    title: 'About Us',
    sections: [
      {
        key: 'stats',
        title: 'Stats Row',
        type: 'list',
        itemLabelField: 'label',
        fields: [
          { key: 'value', label: 'Value (e.g. 15+)', type: 'text', localized: false },
          { key: 'label', label: 'Label', type: 'text' },
        ],
      },
      {
        key: 'values',
        title: 'Core Value Pillars',
        type: 'list',
        itemLabelField: 'title',
        fields: [
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'desc', label: 'Description', type: 'textarea' },
        ],
      },
      {
        key: 'highlights',
        title: 'Our Story Highlights',
        type: 'list',
        itemLabelField: 'text',
        fields: [{ key: 'text', label: 'Highlight', type: 'text' }],
      },
      {
        key: 'leadership',
        title: 'Leadership',
        type: 'fields',
        fields: [
          { key: 'name', label: 'Name', type: 'text', localized: false },
          { key: 'role', label: 'Role / Title', type: 'text' },
          { key: 'email', label: 'Email', type: 'text', localized: false },
        ],
      },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact',
    sections: [
      {
        key: 'details',
        title: 'Contact Details',
        type: 'fields',
        fields: [
          { key: 'email', label: 'Email', type: 'text', localized: false },
          { key: 'phone', label: 'Phone', type: 'text', localized: false },
          { key: 'whatsapp', label: 'WhatsApp Number', type: 'text', localized: false },
        ],
      },
    ],
  },
  { slug: 'tailored', title: 'Tailor-Made Trips', sections: [] },
  {
    slug: 'travel-guide',
    title: 'Travel Guide',
    sections: [
      {
        key: 'months',
        title: 'Best Time to Visit — Season Cards',
        type: 'list',
        itemLabelField: 'month',
        fields: [
          { key: 'month', label: 'Month Range (e.g. Sep – Nov)', type: 'text', localized: false },
          { key: 'weather', label: 'Weather', type: 'text' },
          { key: 'temp', label: 'Temperature Range', type: 'text', localized: false },
          { key: 'icon', label: 'Icon (emoji)', type: 'text', localized: false },
          { key: 'best', label: 'Show "Recommended" badge', type: 'boolean', localized: false },
        ],
      },
      {
        key: 'tips',
        title: 'Practical Travel Tips',
        type: 'list',
        itemLabelField: 'title',
        fields: [
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'desc', label: 'Description', type: 'textarea' },
        ],
      },
    ],
  },
  {
    slug: 'about-oman',
    title: 'About Oman',
    sections: [
      {
        key: 'intro',
        title: 'Introduction Paragraph',
        type: 'fields',
        fields: [{ key: 'text', label: 'Paragraph', type: 'textarea' }],
      },
      {
        key: 'facts',
        title: 'Quick Facts',
        type: 'list',
        itemLabelField: 'label',
        fields: [
          { key: 'label', label: 'Label', type: 'text' },
          { key: 'value', label: 'Value', type: 'text' },
        ],
      },
      {
        key: 'highlights',
        title: 'What Makes Oman Special',
        type: 'list',
        itemLabelField: 'title',
        fields: [
          { key: 'title', label: 'Title', type: 'text' },
          { key: 'desc', label: 'Description', type: 'textarea' },
        ],
      },
      {
        key: 'regions',
        title: 'Key Regions',
        type: 'list',
        itemLabelField: 'name',
        fields: [
          { key: 'name', label: 'Region Name', type: 'text' },
          { key: 'desc', label: 'Description', type: 'textarea' },
          { key: 'image', label: 'Image', type: 'image', localized: false },
        ],
      },
    ],
  },
  {
    slug: 'visa',
    title: 'Visa Information',
    sections: [
      {
        key: 'steps',
        title: 'How to Apply — Steps',
        type: 'list',
        itemLabelField: 'title',
        fields: [
          { key: 'title', label: 'Step Title', type: 'text' },
          { key: 'desc', label: 'Description', type: 'textarea' },
        ],
      },
      {
        key: 'tips',
        title: 'Visa Tips & Reminders',
        type: 'list',
        itemLabelField: 'text',
        fields: [{ key: 'text', label: 'Tip', type: 'textarea' }],
      },
    ],
  },
  {
    slug: 'rent-car',
    title: 'Rent a Car',
    sections: [
      {
        key: 'services',
        title: 'Rental Services',
        type: 'list',
        itemLabelField: 'title',
        fields: [
          { key: 'title', label: 'Service Title', type: 'text' },
          { key: 'desc', label: 'Description', type: 'textarea' },
        ],
      },
      {
        key: 'whyUs',
        title: 'Why Choose Us',
        type: 'list',
        itemLabelField: 'text',
        fields: [{ key: 'text', label: 'Point', type: 'text' }],
      },
    ],
  },
]

export function getPageDef(slug: string) {
  return PAGE_REGISTRY.find((p) => p.slug === slug)
}
