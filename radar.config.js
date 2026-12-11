// GAIN Engineering Technology Radar: site-wide settings.
// These are baked into the build, so local `npm run dev` and Netlify use the same values.
// An environment variable with the same name overrides a value here.

module.exports = {
  RADAR_TITLE: 'GAIN Engineering Technology Radar',

  // The line under the title in the banner
  RADAR_SUBTITLE: "What GAIN's Engineering team uses, is trying, is watching and is moving away from.",

  // The data file loaded on the home page (served from the data/ folder)
  DEFAULT_DOCUMENT: '/data/radar.json',

  // Order matters: this is the order the quadrants are drawn in
  QUADRANTS: ['Techniques', 'Platforms & Infrastructure', 'Tools', 'Languages & Frameworks'],

  // Innermost first
  RINGS: ['Adopt', 'Trial', 'Assess', 'Caution'],
}
