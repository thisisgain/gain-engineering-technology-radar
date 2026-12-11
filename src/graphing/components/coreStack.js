// GAIN: the Core stack table, shown below the radar.
// Entries in data/radar.json marked "core": true are our established foundations. They are left off
// the radar (which shows where our view is moving) and listed here instead, with their quadrant.
const d3 = require('d3')
const sanitizeHtml = require('sanitize-html')
const { graphConfig } = require('../config')

const ORDER = ['first', 'second', 'third', 'fourth']
const RELAXED = {
  allowedTags: ['b', 'i', 'em', 'strong', 'a', 'li', 'ul', 'br', 'p', 'u'],
  allowedAttributes: { a: ['href', 'target', 'rel'] },
}

const normalise = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/(-|\s+)(and)(-|\s+)|\s*(&)\s*/g, ' & ')
    .trim()

function quadrantIndex(name) {
  return graphConfig.quadrants.findIndex((q) => normalise(q) === normalise(name))
}

function renderCoreStack(items) {
  const container = d3.select('#core-stack')
  if (container.empty() || !items || items.length === 0) return
  container.html('')

  const rows = items
    .map((item) => ({
      name: sanitizeHtml(item.name, { allowedTags: [], allowedAttributes: {} }),
      description: sanitizeHtml(item.description || '', RELAXED),
      index: quadrantIndex(item.quadrant),
    }))
    .filter((row) => row.index >= 0)
    .sort((a, b) => a.index - b.index || a.name.localeCompare(b.name))

  const header = container.append('div').attr('class', 'core-stack__header')
  header.append('p').attr('class', 'core-stack__eyebrow').text('Established at GAIN')
  header.append('h2').attr('class', 'core-stack__title').text('Core stack')
  header
    .append('p')
    .attr('class', 'core-stack__intro')
    .text(
      'The platforms, tools and techniques we already use on client work. They are an established part of how we deliver rather than something we are actively evaluating, so they sit here instead of on the radar. If our view of one changes, it moves back onto the radar.',
    )

  const filters = container
    .append('div')
    .attr('class', 'core-stack__filters')
    .attr('role', 'group')
    .attr('aria-label', 'Filter the core stack by quadrant')

  const options = [{ label: 'All', index: -1, count: rows.length }].concat(
    graphConfig.quadrants.map((q, i) => ({ label: q, index: i, count: rows.filter((r) => r.index === i).length })),
  )

  const table = container.append('table').attr('class', 'core-stack__table')
  const head = table.append('thead').append('tr')
  head.append('th').attr('scope', 'col').text('Name')
  head.append('th').attr('scope', 'col').text('Quadrant')
  head.append('th').attr('scope', 'col').text('Why it is core')
  const body = table.append('tbody')

  const tr = body
    .selectAll('tr')
    .data(rows)
    .enter()
    .append('tr')
    .attr('data-quadrant', (d) => d.index)
  tr.append('th')
    .attr('scope', 'row')
    .attr('class', 'core-stack__name')
    .text((d) => d.name)
  tr.append('td')
    .attr('class', 'core-stack__quadrant')
    .html(
      (d) =>
        `<span class="core-stack__dot ${ORDER[d.index]}" aria-hidden="true"></span>${graphConfig.quadrants[d.index]}`,
    )
  tr.append('td')
    .attr('class', 'core-stack__description')
    .html((d) => d.description)

  function applyFilter(index) {
    filters.selectAll('button').attr('aria-pressed', (o) => String(o.index === index))
    tr.style('display', (d) => (index === -1 || d.index === index ? null : 'none'))
  }

  filters
    .selectAll('button')
    .data(options.filter((o) => o.index === -1 || o.count > 0))
    .enter()
    .append('button')
    .attr('type', 'button')
    .attr('class', 'core-stack__filter')
    .html((o) => `${o.label} <span class="core-stack__count">${o.count}</span>`)
    .on('click', (e, o) => applyFilter(o.index))

  applyFilter(-1)

  // Follow the quadrant chosen in the radar's own navigation
  d3.selectAll('.quadrant-subnav__list-item').on('click.corestack', function () {
    const index = quadrantIndex(this.textContent)
    applyFilter(index)
  })
}

module.exports = {
  renderCoreStack,
}
