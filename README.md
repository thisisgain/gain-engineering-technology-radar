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

We use the same quadrants and rings as Thoughtworks, so the radar is familiar to anyone who has seen theirs.

### Quadrants

| Quadrant | What goes here | Examples |
| --- | --- | --- |
| **Techniques** | Practices, processes and ways of working | Infrastructure as code, trunk-based development, accessibility testing |
| **Platforms** | Things we build on or deploy to | AWS, WP Engine, Netlify |
| **Tools** | Software that helps us build, test, ship and run things | GitHub Actions, Terraform, Playwright |
| **Languages & Frameworks** | Languages and the frameworks and libraries written in them | PHP, TypeScript, WordPress, React |

The examples show where things would go; they are not the agreed entries.

### Rings

| Ring | Meaning |
| --- | --- |
| **Adopt** | Our default. We use it on client work and recommend it unless there's a good reason not to. |
| **Trial** | Worth using on a real project where the risk can be managed. We're building experience with it. |
| **Assess** | Worth exploring, for example a spike or an internal project, to understand how it could help us. Not ready for client work yet. |
| **Caution** | Proceed carefully. Don't start new work with it. Existing use is fine, but plan for alternatives. |

Thoughtworks renamed its fourth ring from Hold to Caution, and we follow that.

## How it works

- **App:** a self-hosted copy of Thoughtworks BYOR, with GAIN branding.
- **Data:** a single JSON file in this repo holds every entry ("blip"). Changing the radar means editing that file.
- **Hosting:** deployed to Netlify. Every merge to `main` publishes a new version, and pull requests get a preview link.

Each blip looks like this:

```json
{
  "name": "GitHub Actions",
  "ring": "Adopt",
  "quadrant": "Tools",
  "status": "No Change",
  "description": "Our standard CI/CD for client projects, including WP Engine deploys."
}
```

| Field | Notes |
| --- | --- |
| `name` | The technology, tool or technique. |
| `ring` | One of Adopt, Trial, Assess, Caution. |
| `quadrant` | One of Techniques, Platforms, Tools, Languages & Frameworks. |
| `status` | New, Moved In, Moved Out or No Change, compared with the last published radar. |
| `description` | Why it sits where it does. Basic HTML is allowed (links, lists, bold). |

## Contributing

1. Create a branch.
2. Add, move or remove a blip in the data file.
3. Open a pull request explaining the change: what you've seen on projects, what's changed, and links to anything useful.
4. The change is discussed and reviewed by the Engineering team, then merged.
5. Netlify publishes the updated radar automatically.

Fuller contribution guidelines will follow once the radar is up and running.

## Status

Early setup. Next steps:

- [ ] Bring in the Thoughtworks BYOR code
- [ ] Add the GAIN data file, configuration and Netlify setup
- [ ] Load the radar on its home page by default
- [ ] Apply GAIN branding
- [ ] Agree the first set of blips with the team
- [ ] Agree a review cadence

## Licence

Build Your Own Radar is © Thoughtworks and licensed under the [GNU Affero General Public License v3.0](https://github.com/thoughtworks/build-your-own-radar/blob/master/LICENSE.md). This repository, including our changes, is public and uses the same licence.
