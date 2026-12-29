# HAX Lab

[![Project Status: Active – The project has reached a stable, usable state and is being actively developed.](https://www.repostatus.org/badges/latest/active.svg)](https://www.repostatus.org/#active)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/haxtheweb/lab/badge)](https://securityscorecards.dev/viewer/?uri=github.com/haxtheweb/lab)
[![License](https://img.shields.io/github/license/haxtheweb/lab)](https://github.com/haxtheweb/lab/blob/master/LICENSE.md)

This repository is the HAX Lab site, published at [lab.hax.cloud](https://lab.hax.cloud): what HAX Lab is and how it works, SIIP (the Sustainable Impact and Innovation Pipeline), graduates, faculty and funding, outcomes, and the onboarding course that takes students and junior developers from zero to their first HAX contribution. It is a HAXsite: run `npm start` (or `hax serve`) in this folder to work on it locally. Students fork it as part of onboarding.

The commits here also help associate github user names to past contributors

## Working on the site

- `npm start` (or `hax serve` with the [HAX CLI](https://github.com/haxtheweb/create) installed) runs the site locally with [haxcms-nodejs](https://github.com/haxtheweb/haxcms-nodejs). It needs Node.js 22 or newer.
- Site structure lives in `site.json` ([JSON Outline Schema](https://github.com/haxtheweb/json-outline-schema)); page content lives in `pages/<id>/index.html`.
- Change structure through the HAX editor or the `hax` CLI. Generated files (`llms.txt`, feeds, search index, manifests) are rebuilt by tooling, so don't hand-edit them.
- Agents: start with [AGENTS.md](AGENTS.md).
- New to HAX? The [onboarding guide](https://github.com/haxtheweb/issues/blob/master/CONTRIBUTING.md) covers getting set up. Issues for this site go in the unified queue at [haxtheweb/issues](https://github.com/haxtheweb/issues).

## HAX Lab past contributors

- [Aarya Awasthy](https://www.linkedin.com/in/aarya-awasthy/) - 2 Portfolio themes for HAXcms, Summer 2025
- [Nazman Rosman](https://www.linkedin.com/in/nazman-rosman/) - Glossy Portfolio theme for HAXcms, Summer 2025
- CCSO - 2025 HAX Pentest - Spring 2025
  - [Jonathan Skeete](https://indigosec.dev/) - Lead, Discovery, Reporting
  - [Liam Geyer](https://lfgberg.org) - Lead, Discovery, Reporting
  - [Asa Reynolds](https://asareynolds.com/) - Discovery, Reporting
  - [Robert Roderick](https://github.com/userRPR) - Discovery, Reporting
  - [Maguire Younes](https://maguireyounes.com/) - Discovery, Reporting
  - [Owen Dransfield](https://www.linkedin.com/in/owendransfield/) - Reporting
  - [Nicholas Thomas](https://www.linkedin.com/in/nicholas-thomas485/) - Reporting
  - [Kekoa Merez](https://www.linkedin.com/in/kekoa-merez/) - Reporting
  - [Miles Handelman](https://www.linkedin.com/in/mileshandelman) - Reporting
- [Josh Owen-Guenther](https://github.com/jno-de) - Portfolio Theme - Spring 2025
- [Winston White](https://github.com/winstonwumbo) - Theme CLI workflow - Spring 2025
- [Skyler Koba](https://github.com/SkylerKoba88) - Start Journey Screen - Spring 2025
- [Isabella Masso](https://github.com/izzabizz5) - Start Journey Screen - Spring 2025
- [Winston White](https://github.com/winstonwumbo) - Polaris Themes, Flex Map Menu - Fall 2024
- [Kai Huang](https://github.com/klh6157) - Auditing DDD Usage, QA Elements in Monorepo - Fall 2024
- [Zach Dodson](https://github.com/zdodson21) - AI Chat Agent - Summer 2024
- [Keith Charlton](https://github.com/kchar601) - DDD Creation - Spring 2024
- [Andrew Maier](https://www.linkedin.com/in/maier-andrew/) - JWT policy review and [build Headless user authentication prototype](https://github.com/haxtheweb/issues/issues/1007) - 2023
- [Liz Blake](https://www.linkedin.com/in/lizblake17/), [Andrew Maier](https://www.linkedin.com/in/maier-andrew/), [Taylor Bracone](https://www.linkedin.com/in/taylor-bracone/) - HAX Camp 2022 planning committee - 2022
- [James Kane IV](https://github.com/liljimmyk99), [Drew Ronk](https://github.com/dronk6), [Elizabeth Delor](https://github.com/elizabeth-delor) - 8-bit video game aesthetic and user flow for site creation - Spring 2022
- [Hanna Kern](https://www.linkedin.com/in/hannah-kern/) - [Vocab web component](https://github.com/haxtheweb/issues/issues/848) for presenting terms - 2021
- [Collin Kleest](https://github.com/collinkleest) - [Bootstrap Theme for HAXcms](https://github.com/haxtheweb/issues/issues/212) - Spring 2021
- [Sara Cunningham](https://www.linkedin.com/in/saracunn/) - Media dashboard UX prototype development - 2020
- [Tevin Julien](https://www.linkedin.com/in/tevin-julien-b5123a185/) - [Pre-release HAX UX study](https://dev.to/techade1/haxcms-independent-study-pe2) - 2020
- [Shiju "Tom" Varughese](https://www.linkedin.com/in/shiju-tom-varughese/) - HAX Multimedia production, HAX Camp Duke planning committee, social media - 2019
- [Mark Milutinović](https://www.linkedin.com/in/mmilutinovic013/) - Original ELMS:LN / Drupal student contributor - 2017
- [Dave Fusco](https://github.com/djfusco) - xAPI and AI Integration - Fall 2016

