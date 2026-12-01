import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const contentPath = path.join(root, 'content.md')
const outPath = path.join(root, 'src', 'data', 'site-content.json')

const raw = fs.readFileSync(contentPath, 'utf8')
const lines = raw.split(/\r?\n/)

const CATEGORY_HEADERS = new Set([
  'few hours day tour',
  'one day tour',
  '2 days tour',
  '3 days tour',
  '4 days tour',
  '5 days tour',
  '6 days tour',
  '8 days tour',
  '10 days tour',
  '15 days tour',
  'adventure packages',
])

const STATIC_SECTIONS = {
  visa: '## VISA',
  about: '## About US',
  rentCar: '## RENT CAR',
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80)
}

function normalizeHeader(line) {
  return line.replace(/^#+\s*/, '').trim().toLowerCase()
}

function isCategoryHeader(line) {
  const t = line.trim()
  if (!t.startsWith('#')) return false
  const n = normalizeHeader(t)
  if (n === '2 tours') return false
  return CATEGORY_HEADERS.has(n)
}

function getCategoryMeta(line) {
  const title = line.replace(/^#+\s*/, '').trim()
  return { id: slugify(title), title, slug: slugify(title) }
}

function isTourStart(line) {
  const t = line.trim()
  if (/^❖\s+\*\*/.test(t)) return true
  if (/^#{1,6}\s+\d+\.\s+\*\*/.test(t)) return true
  if (/^\d+\.\s+\*\*/.test(t)) return true
  return false
}

function extractTourTitle(line) {
  const t = line.trim().replace(/^❖\s+/, '').replace(/^#{1,6}\s+\d+\.\s+/, '').replace(/^\d+\.\s+/, '')
  const bold = t.match(/\*\*(.+?)\*\*/)
  if (bold) return bold[1].replace(/\*\*/g, '').trim()
  return t.replace(/\*\*/g, '').trim().slice(0, 120)
}

function isStaticSectionStart(line) {
  return Object.values(STATIC_SECTIONS).includes(line.trim())
}

function getStaticKey(line) {
  const entry = Object.entries(STATIC_SECTIONS).find(([, v]) => v === line.trim())
  return entry ? entry[0] : null
}

const categories = []
const staticPages = { visa: '', about: '', rentCar: '' }
let currentCategory = null
let currentTour = null
let staticKey = null
let staticBuffer = []

function flushTour() {
  if (!currentCategory || !currentTour) return
  const body = currentTour.lines.join('\n').trim()
  if (!body && !currentTour.title) return
  const noteMatch = body.match(/\*\*Note:?\*\*([\s\S]*?)$/i) || body.match(/\bNote:([\s\S]*?)$/i)
  let description = body
  let notes = ''
  if (noteMatch) {
    notes = noteMatch[0].replace(/^\*\*Note:?\*\*/i, '').replace(/^Note:/i, '').trim()
    description = body.slice(0, body.length - noteMatch[0].length).trim()
  }
  currentCategory.tours.push({
    id: `${currentCategory.id}-${currentCategory.tours.length + 1}`,
    title: currentTour.title.trim() || `Tour ${currentCategory.tours.length + 1}`,
    description,
    notes,
    fullText: body,
  })
  currentTour = null
}

function flushCategory() {
  flushTour()
  if (currentCategory && currentCategory.tours.length > 0) categories.push(currentCategory)
  currentCategory = null
}

function flushStatic() {
  if (staticKey) staticPages[staticKey] = staticBuffer.join('\n').trim()
  staticKey = null
  staticBuffer = []
}

for (const line of lines) {
  if (isStaticSectionStart(line)) {
    flushCategory()
    flushStatic()
    staticKey = getStaticKey(line)
    staticBuffer = []
    continue
  }

  if (staticKey) {
    staticBuffer.push(line)
    continue
  }

  if (isCategoryHeader(line)) {
    flushCategory()
    currentCategory = { ...getCategoryMeta(line), tours: [] }
    continue
  }

  if (!currentCategory) continue

  if (isTourStart(line)) {
    flushTour()
    currentTour = { title: extractTourTitle(line), lines: [] }
    continue
  }

  if (currentTour) {
    if (isCategoryHeader(line)) {
      flushTour()
      currentCategory = { ...getCategoryMeta(line), tours: [] }
      continue
    }
    currentTour.lines.push(line)
  }
}

flushCategory()
flushStatic()

const output = { generatedAt: new Date().toISOString(), categories, staticPages }
fs.mkdirSync(path.dirname(outPath), { recursive: true })
fs.writeFileSync(outPath, JSON.stringify(output, null, 2))
console.log(`Parsed ${categories.length} categories, ${categories.reduce((n, c) => n + c.tours.length, 0)} tours`)
