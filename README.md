# uscensusvisualization

CS171 US Census Visualization: a course project from April 2015 that charts US population and venture capital data
by state with D3.

See the charts online: <https://gajooge.github.io/uscensusvisualization/>

## Overview

The project draws four interactive charts from US Census and venture capital figures. It was built by a team of two
for the CS171 course, with feedback from the course's teaching fellow (see `Design Studio Feedback.txt`). It is a
finished student project, not a maintained product: the last change was on 17 April 2015.

The proposal is `proposal_malian.pdf`, and the milestone process book is `Process Book - MileStone.pdf`. Screenshots
of each chart are in `pics/`.

## Features

| Page | What it shows | Data |
| --- | --- | --- |
| `Gender pyramid.html` | Female and male population by state, as a pyramid chart | `data/raw_genderbystate2013.csv` |
| `Treemap_racebystate.html` | Population by race in each state, as a zoomable treemap | `data/racetreemap.csv` |
| `White population density.html` | Share of the population that is white, 2013, on a US map | `data/race2013.csv` |
| `Venture capital spend.html` | Venture capital spend by state, 2012, on a US map | `data/vcspend.csv` (1998 to 2012) |

`data/raw pop by race state2013.csv` holds the raw population by race that the race files came from.

## Tech stack

- Plain HTML and JavaScript; no build step and no package manager.
- [D3](https://d3js.org) loaded from d3js.org: version 3 for the pyramid and the maps, version 2 for the treemap.
- `queue.js` (pyramid), jQuery 1.7.1 (treemap) and TopoJSON (maps), all loaded from their CDNs.
- The d3-geomap library, copied into `d3-geomap/` (scripts, styles and world TopoJSON files), for the two maps.

## Repository structure

```
index.html             Landing page that links the four charts
*.html                 The four chart pages (open from the repository root)
pyramid/               Pyramid chart script and styles
treemap/               Treemap script and styles
d3-geomap/             Copy of the d3-geomap library and its TopoJSON country files
countries/USA.json     US state shapes for the maps
data/                  CSV data for the charts
pics/                  Screenshots of each chart
to-do.txt              Open items and ideas from the project
*.pdf                  Project proposal and milestone process book
```

## Getting started

The pages load their data with `d3.csv`, which browsers block for `file://` pages. Serve the repository over HTTP,
from its root or from any folder above it, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`: the landing page, `index.html`, describes each chart and links to it. The D3, jQuery and TopoJSON scripts load over HTTPS, so
the pages also work on an HTTPS host such as GitHub Pages.

## Tests and deployment

`npm run check` is a smoke check (`tests/smoke.mjs`). It serves the repository root, opens each chart page in
headless Chromium and fails when a page logs a console error, throws, fails to load a file, draws no SVG shapes or
shows `NaN` in a label. Install it once with `npm install` and `npx playwright install chromium`. To check one page,
name it: `npm run check -- "Gender pyramid.html"`. The pages load D3 and its plugins from their CDNs, so the check
needs a network connection.

There is no continuous integration. GitHub Pages publishes the `master` branch, from the repository root,
at <https://gajooge.github.io/uscensusvisualization/>. Nothing needs configuration or secrets.

## Known issues

None known. Ideas left open in `to-do.txt` include a year slider and a national trend chart for venture capital, and
a linked view of age and gender.

## Licence / ownership

Owned by the [gajooge](https://github.com/gajooge) account. The repository has no licence file, so all rights are
reserved by its authors. The copy of d3-geomap in `d3-geomap/` belongs to its own authors under its own terms.

<!-- factory:current-work -->

## Current work

What Moraph Factory's agents are working on in this repository, refreshed automatically (2026-12-18). Each issue holds the detail.

**In progress**

- [Enforce HTTPS on the GitHub Pages site and check all four charts render there](https://github.com/gajooge/uscensusvisualization/issues/25) (in progress)

<!-- /factory:current-work -->
