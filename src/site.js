require('./common')
require('./images/logo.png')
require('./images/radar_legend.png')
require('./analytics.js')

const Factory = require('./util/factory')

Factory().build()

// GAIN: keep the copyright year current
document.querySelectorAll('.js-year').forEach((el) => {
  el.textContent = String(new Date().getFullYear())
})
