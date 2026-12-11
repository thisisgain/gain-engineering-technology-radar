// Copies data/*.json into dist/data after a production build, so the radar can load it.
const fs = require('fs')
const path = require('path')

const from = path.join(__dirname, '..', 'data')
const to = path.join(__dirname, '..', 'dist', 'data')

fs.mkdirSync(to, { recursive: true })
fs.readdirSync(from)
  .filter((f) => f.endsWith('.json'))
  .forEach((f) => {
    fs.writeFileSync(path.join(to, f), fs.readFileSync(path.join(from, f)))
    console.log(`Copied data/${f} to dist/data/${f}`)
  })
