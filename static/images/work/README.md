# Selected work previews

WebP screenshots of the published story openings, captured on 19 November 2026.
These are actual story previews, not generated illustrations. The publication
branding and image credits are retained. The Voyager mosaic credits NASA.

- `voyager.webp`: https://www.thehindu.com/infographics/2026-11-05/nasa-voyager-i-49-years-in-space/index.html
- `myanmar.webp`: https://www.thehindu.com/infographics/2026-02-22/digital-arrest-india-cyber-scams-south-east-asia/index.html
- `heat.webp`: https://www.thehindu.com/infographics/2025-07-12/heat-stress-in-chennai/index.html

The collection's copy, links and contribution credits live in
`src/lib/components/VisualWork.svelte`.

## Experiential openings

`experience/` contains optimized assets from the same published stories,
downloaded on 19 November 2026. No reference-site artwork is reused.

- `record-front.webp`, `record-cover.webp`: the Voyager story's Golden Record
  photographs, credited to NASA/JPL-Caltech. The flip changes between the
  actual record and its engraved cover; it does not simulate audio playback.
- `kk-2019.webp`, `kk-2025.webp`: the investigation's Google Earth satellite
  views of KK Park, November 2019 and February 2025. Source-image attribution
  remains in each image. The slider reveals two fixed views, not intermediate dates.
- `sathya.webp`, `anand.webp`, `prakash.webp`: portraits from the Chennai heat
  story, credited to The Hindu's Ragu R and Jothi Ramalingam B. Heat-index peaks
  and approximate times are taken from that story's June 9, 2025 observations;
  they are not air temperatures or a live heat simulation.

The light-mode spreads display a compact Voyager controller, the satellite
comparison, and the selectable Chennai portraits directly beside the story copy.
All page backgrounds remain white. The illustration experiment has been removed.
The Golden Record files are retained but no longer displayed.

`src/lib/components/MiniVoyager.svelte` adapts the original Voyager project's
controller, spacecraft geometry, interpolation and reference-orbit elements for
the smaller portfolio slot. `static/data/voyager/ephemeris.json` is copied from
that project's NASA/JPL Horizons dataset, including its source metadata. The
miniature stops at the current date; the full story's later projections and
additional controls remain available through the Full controller link.

The chapters use native page scrolling and anchored navigation. Motion can be
paused and follows the operating system's reduced-motion preference. All
interactions use native buttons or a keyboard-accessible range input. The
original work catalogue remains available via `?view=all`.

## Scroll showcase (December 2026)

The work page reads all editorial copy, project links and contributions from `static/data/data.csv`; `src/lib/work.ts` only specifies selection/order and presentation labels.

- `selected/voyager-craft.webp`: resized from the existing Voyager project's `static/images/voyager_cutout_clean_v2.png` (NASA/JPL-Caltech spacecraft artwork).
- `selected/el-nino-map.svg`: rendered SVG extracted from the published November 26, 2026 El Niño story. IMD rainfall, October 1–November 23, 2026; original geometry and colours retained. This is a preview of that dated map, not live rainfall.
- `selected/el-nino-ocean.svg`: rendered Pacific circulation diagram and its SVG definitions extracted from the same published story. Original diagram by Areena Arora / The Hindu. Not to scale.
- El Niño headline, date and contribution verified in the published page's story heading and Credits section: reporting, writing, design and frontend development by Areena Arora. Preview diagrams are static snapshots of the original rendered state.
- Voyager orbit paths on the portfolio are decorative schematics, not ephemeris plots.

No new animation dependency. Native scrolling, requestAnimationFrame scheduled only on scroll/resize, ResizeObserver, CSS transforms and reduced-motion media queries. On mobile and reduced motion, all projects are normal document sections.

### Project transitions

The desktop showcase now shares one sticky stage. Native scroll position drives reversible entry/exit transforms on complete project panels. Each panel’s artwork, headline, description, credits and link move together. The three boundaries use distinct effects: El Niño to Voyager uses a two-sided 3D flip; Voyager to the scam-factory investigation uses an expanding circular reveal; the investigation to the heat story uses a rotating zoom stack. All are reversible and tied to native scroll progress. Internal artwork stays fixed; there are no per-element transition animations. Index links smooth-scroll to real chapter anchors; captions and the active index follow the same position. Inactive scenes are inert and hidden from assistive technology. Mobile and reduced-motion preferences restore the normal document sequence with every project accessible. No timers, continuous render loops or animation dependency were added.

- `selected/el-nino-game.webp`: actual screenshot of the published game’s first crop-choice screen, captured at 1280 × 720. It replaces the diagram/map composition on the El Niño project panel. This is a static preview, not an embedded game.
- The Myanmar project panel now presents the same aligned November 2019 / February 2025 Google Earth imagery through an accessible native before-and-after range slider.
