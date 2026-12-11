# GAIN Engineering Technology Radar

The GAIN Engineering Technology Radar is a snapshot of the technologies, tools, platforms and techniques our Engineering team uses, is experimenting with, or is steering away from. It shows where we stand today and why, so anyone at GAIN can see it at a glance.

## Goals

- **One shared view.** Give the Engineering team a single, agreed picture of what we recommend for client work, rather than that knowledge living in people's heads or scattered across past projects.
- **Consistent choices.** Help teams make consistent technology decisions across client projects, and make it obvious when a project is going off the beaten path.
- **Visible reasoning.** Every entry carries a short explanation of why it sits where it does, and every change goes through a pull request, so we keep a history of how our thinking has moved.
- **Useful beyond Engineering.** Give other departments (strategy, client services, new business) an easy way to see our current technology position when scoping, pitching or answering client questions.
- **Onboarding.** Give new starters a quick way to understand how we build things at GAIN.
- **Open to the whole team.** Anyone in Engineering can propose an addition, a move or a removal.

The radar shows a point in time. It is not a mandate: a technology in Caution can still be the right call for a specific client, but the reason should be understood.

## Based on the Thoughtworks Technology Radar

This project follows the approach of the [Thoughtworks Technology Radar](https://www.thoughtworks.com/radar), which Thoughtworks has published twice a year for over a decade. It is built on their open-source [Build Your Own Radar](https://github.com/thoughtworks/build-your-own-radar) (BYOR) app, which we host ourselves.

We use the same rings as Thoughtworks and the same quadrants, with Platforms widened to Platforms & Infrastructure, so the radar is familiar to anyone who has seen theirs.

### Quadrants

| Quadrant                       | What goes here                                                                                        | Examples                                                             |
| ------------------------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **Techniques**                 | Practices, processes and ways of working                                                              | Automated deployments, accessible by default, infrastructure as code |
| **Platforms & Infrastructure** | Where things run: cloud, managed hosting and infrastructure services                                  | AWS, Azure, WP Engine, Acquia, Cloudflare                            |
| **Tools**                      | Software that helps us build, test, ship, run and measure things, and the platforms we integrate with | GitHub Actions, Sentry, Terraform, GA4, HubSpot, Optimizely          |
| **Languages & Frameworks**     | Languages, frameworks and libraries, including the CMS and commerce platforms we build in             | PHP, TypeScript, React, WordPress, Drupal, Shopify, Strapi           |

A simple test for where something goes: if we **build the site in it**, it's Languages & Frameworks; if the site **runs on it**, it's Platforms & Infrastructure; if we **use it alongside or integrate with it**, it's Tools.

### Rings

| Ring        | Meaning                                                                                                                         |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Adopt**   | Our default. We use it on client work and recommend it unless there's a good reason not to.                                     |
| **Trial**   | Worth using on a real project where the risk can be managed. We're building experience with it.                                 |
| **Assess**  | Worth exploring, for example a spike or an internal project, to understand how it could help us. Not ready for client work yet. |
| **Caution** | Proceed carefully. Don't start new work with it. Existing use is fine, but plan for alternatives.                               |

Thoughtworks renamed its fourth ring from Hold to Caution, and we follow that.

## Core stack

Some technologies are established at GAIN: WordPress, Drupal, AWS, the hosting platforms our clients are on, and the like. They aren't moving, so on the radar they would only crowd the rings. Instead they are listed in a **Core stack** table under the radar, with their quadrant, and the table can be filtered by quadrant.

- **Joining the core stack:** we already use it on client projects to some degree, and it is an established part of how we deliver rather than something we are actively evaluating or changing our view on.
- **Leaving it:** as soon as our view changes (for example we start moving away from it), it goes back onto the radar in the right ring.

To move an entry into the core stack, add `"core": true` and remove its `ring` and `status`. To move it back, do the reverse.

## How it works

- **App:** a self-hosted copy of Thoughtworks BYOR, with GAIN branding.
- **Data:** every entry ("blip") lives in [`data/radar.json`](data/radar.json). Changing the radar means editing that file.
- **Settings:** the title, subtitle, quadrant names and ring names are in [`radar.config.js`](radar.config.js).
- **Branding:** GAIN's Nov 26 brand. Colours are mapped onto the upstream colour variables in `src/stylesheets/_colors.scss`, and the GAIN layer (fonts, header, hero, footer, Core stack) is in `src/stylesheets/_gain.scss`.
- **Hosting:** deployed to Netlify. Every merge to `main` publishes a new version, and pull requests get a preview link.

Each blip looks like this:

```json
{
  "name": "GitHub Actions",
  "ring": "Adopt",
  "quadrant": "Tools",
  "status": "New",
  "description": "Our standard CI/CD for client projects, including WP Engine deploys."
}
```

| Field         | Notes                                                                                                                  |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `name`        | The technology, tool or technique.                                                                                     |
| `ring`        | One of Adopt, Trial, Assess, Caution.                                                                                  |
| `quadrant`    | One of Techniques, Platforms & Infrastructure, Tools, Languages & Frameworks.                                          |
| `status`      | New, Moved In, Moved Out or No Change, compared with the last published radar.                                         |
| `core`        | Optional. `true` lists the entry in the Core stack table instead of on the radar; it then needs no `ring` or `status`. |
| `description` | Why it sits where it does. Basic HTML is allowed (links, lists, bold). The site is public, so don't name clients.      |

## Running it locally

You need Node.js 24 (see [`.nvmrc`](.nvmrc); with nvm, run `nvm use`).

```bash
npm install
npm run dev              # http://localhost:8080, reloads as you edit
npm run validate:data    # check data/radar.json
npm run build            # production build into dist/
```

Each quadrant can hold up to 8 entries in Adopt, 22 in Trial, 17 in Assess and 18 in Caution. Past that, the ring's entries collapse into one grouped marker, and `validate:data` warns you. An entry whose quadrant or ring name doesn't match `radar.config.js` would be silently left off the radar, so the validator fails the build instead.

## Deployment

Netlify builds from [`netlify.toml`](netlify.toml): it validates the data, runs `npm run build` and publishes `dist/`. Every merge to `main` goes live, and pull requests get a deploy preview.

## Contributing

1. Create a branch.
2. Add, move or remove a blip in `data/radar.json`, and run `npm run validate:data`.
3. Open a pull request explaining the change: what you've seen on projects, what's changed, and links to anything useful. Check the deploy preview.
4. The change is discussed and reviewed by the Engineering team, then merged.
5. Netlify publishes the updated radar automatically.

Fuller contribution guidelines will follow once the radar is up and running.

## Status

Early setup. Next steps:

- [x] Bring in the Thoughtworks BYOR code
- [x] Add the GAIN data file, configuration and Netlify setup
- [x] Load the radar on its home page by default
- [x] Connect the repo to Netlify
- [x] Apply GAIN branding
- [x] Add the Core stack table
- [ ] Review the draft entries with the team
- [ ] Agree a review cadence

## Licence

Build Your Own Radar is © Thoughtworks and licensed under the [GNU Affero General Public License v3.0](https://github.com/thoughtworks/build-your-own-radar/blob/master/LICENSE.md). This repository, including our changes, is public and uses the same licence. It is based on upstream commit [`3379de7`](https://github.com/thoughtworks/build-your-own-radar/commit/3379de7db36ce86af7b2607429be0b5f888c8120) (v1.2.1, April 2026); the upstream README is kept in [`docs/BYOR-README.md`](docs/BYOR-README.md).
