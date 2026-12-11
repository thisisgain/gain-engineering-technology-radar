// Checks data/radar.json before a build. Run with: npm run validate:data
// The radar app silently drops entries it can't place, so we fail loudly here instead.

const fs = require('fs')
const path = require('path')
const config = require('../radar.config')

const file = path.join(__dirname, '..', 'data', 'radar.json')
const STATUSES = ['new', 'moved in', 'moved out', 'no change']
// Above these numbers per quadrant, a ring's entries collapse into one grouped marker (src/graphing/config.js)
const MAX_PER_RING = { adopt: 8, trial: 22, assess: 17, caution: 18 }

const errors = []
const warnings = []

let data
try {
  data = JSON.parse(fs.readFileSync(file, 'utf8'))
} catch (e) {
  console.error(`✗ Could not read ${file}: ${e.message}`)
  process.exit(1)
}

if (!Array.isArray(data) || data.length === 0) {
  console.error('✗ radar.json must be a non-empty array of entries')
  process.exit(1)
}

const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/(-|\s+)(and)(-|\s+)|\s*(&)\s*/g, ' & ')
    .trim()
const quadrants = config.QUADRANTS.map(norm)
const rings = config.RINGS.map(norm)
const seen = new Map()
const counts = {}

const isCore = (blip) => blip.core === true || String(blip.core).toLowerCase() === 'true'
let radarCount = 0
let coreCount = 0

data.forEach((blip, i) => {
  const where = `#${i + 1} "${blip.name || '(no name)'}"`
  const core = isCore(blip)
  if (core) coreCount++
  else radarCount++
  // Core stack entries are listed in the table under the radar: they need no ring or status
  const required = core ? ['name', 'quadrant', 'description'] : ['name', 'ring', 'quadrant', 'status', 'description']
  for (const field of required) {
    if (!blip[field] || !String(blip[field]).trim()) errors.push(`${where}: missing "${field}"`)
  }
  if (blip.quadrant && !quadrants.includes(norm(blip.quadrant))) {
    errors.push(`${where}: quadrant "${blip.quadrant}" is not one of: ${config.QUADRANTS.join(', ')}`)
  }
  if (core && (blip.ring || blip.status)) {
    warnings.push(
      `${where}: core stack entries ignore "ring" and "status"; remove them, or remove "core" to put it on the radar`,
    )
  }
  if (!core && blip.ring && !rings.includes(norm(blip.ring))) {
    errors.push(`${where}: ring "${blip.ring}" is not one of: ${config.RINGS.join(', ')}`)
  }
  if (!core && blip.status && !STATUSES.includes(norm(blip.status))) {
    errors.push(`${where}: status "${blip.status}" must be New, Moved In, Moved Out or No Change`)
  }
  const key = norm(blip.name)
  if (seen.has(key)) errors.push(`${where}: duplicate of entry #${seen.get(key) + 1}`)
  else seen.set(key, i)

  if (!core) {
    const bucket = `${blip.quadrant} / ${blip.ring}`
    counts[bucket] = (counts[bucket] || 0) + 1
  }
})

Object.entries(counts).forEach(([bucket, n]) => {
  const ring = norm(bucket.split(' / ').pop())
  if (MAX_PER_RING[ring] && n > MAX_PER_RING[ring]) {
    warnings.push(`${bucket}: ${n} entries (over ${MAX_PER_RING[ring]}, they will show as one grouped marker)`)
  }
})

warnings.forEach((w) => console.warn(`! ${w}`))
if (errors.length) {
  errors.forEach((e) => console.error(`✗ ${e}`))
  console.error(`\n${errors.length} problem(s) in data/radar.json`)
  process.exit(1)
}
if (radarCount === 0) {
  console.error('✗ data/radar.json needs at least one radar entry (not core)')
  process.exit(1)
}
console.log(`✓ data/radar.json: ${radarCount} radar entries and ${coreCount} core stack entries OK`)
