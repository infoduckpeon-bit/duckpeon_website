# What We Do: Helix composition experiment

Current branch: `experiment/helix-composition`.
The preceding Creative Archive version is saved at commit `3670dd1` on
`experiment/services-creative-archive`. Main remains at `b491d62`.
This composition experiment is separate and awaits visual approval.

## Persistent heading refinement

The heading now sits inside `.helix-pin` as its first grid row. It remains visible
through the complete five-card sequence at a compact 52-80px desktop size (48px
on short screens). The existing heading element is moved, not duplicated.

The contact CTA sits after the scroll track, so the heading can use its previous
space without excessively shrinking the cards. The pin keeps 40px bottom clearance.
Scene height fitting uses 650px and a maximum 36px lift beneath the heading.
Exit travel also respects the heading's top edge, keeping it visible until the
last service finishes. The entire section then moves away in normal document flow.
Mobile and reduced-motion layouts retain normal heading/content order.

Browser checks cover heading visibility at service 02 and 05, the three-card
bounds, number/keyboard navigation, footer clearance and mobile/static fallbacks.
These refinements supersede the earlier heading-scroll-away and 110px-lift notes.

## Composition changes

- Desktop heading reduced 12.5%; combined heading/padding spacing is roughly
  50px shorter on a typical laptop. The heading still scrolls away naturally.
- Active card base width is 484px (10% larger than the checkpoint), with softer
  shadows. Scene perspective is 1450px and depth is 425px; vertical pitch is 100px.
- Only the active card and its two neighbours are prominent at rest. Smooth
  opacity falloff begins at distance 1.05 and completes by 1.8, before modulo wrap.
- The horizontal radius starts at 340px, then fits the actual projected neighbour
  bounds on resize. The active card retains its width rather than shrinking to
  accommodate side cards.
- The composition lifts by up to 110px, bounded by the previous card's top edge.
  The pin uses 40px top/bottom padding. At 1366x768 the final active card is about
  413px wide (previously 373px) and starts around y=73px (previously y=167px).
- The sidebar starts at the active card's top, navigation sits 16px after its
  reserved copy area, and service tags use gold dot separators.
- A broad, subtle dotted orbital path replaces the narrow vertical filament.
- Departure is capped by the active card's top clearance, up to the original
  18vh, so the final card finishes while its top remains 40px inside the viewport.
  This prevents the lifted card clipping during keyboard/button navigation to 05.
- Mobile swipe, reduced-motion grid, exact-service navigation and the continuous
  scroll timeline remain intact. No new imagery, fonts, or palette introduced.

The notes below document the underlying Creative Archive checkpoint; geometry
values in this composition section supersede the original tuning values.

## Files

- `duckpeon_latest.html`: five service cards, revised copy and tags, metadata,
  decorative orbital paths. Static card copy is the data source for the sidebar.
- `service-helix.css`: contact-sheet styling, responsive scene, sidebar, buttons,
  native mobile gallery and static-grid fallback.
- `service-helix.js`: finite scroll timeline, geometry, navigation, announcements,
  viewport sizing and motion preferences.

## Geometry and timing

The 32% sidebar and adjacent scene share a container capped at 1920px. The scene
centre shifts left by 3%; one scale fits its width against 760 and height against
680. Cards use 440px base width, 16:10 artwork, 1250px perspective, 310px radius,
155px pitch, 340px depth and 65px foreground offset. Angular spacing is 1.25rad;
Y/Z rotation per service is 32/4 degrees. These are deliberately scaled together.

Cards fade toward the back and become fully transparent for the last 0.1 service
on either side of the modulo seam. That fixes the former visible wrap with five
cards. Static cream fades soften the stage's top and bottom edges. No blur or
transform transitions are used on scroll-controlled cards.

The timeline begins 25vh before pinning and ends 18vh into departure. Travel is
`max(420, viewportHeight * .62) * (serviceCount - 1 + .4)`. A continuous sine-based
dwell slows around exact service positions without snapping or trapping scroll.
Buttons use the inverse timeline at integer service positions; arrow keys step
one service, Home/End choose the endpoints. The page's existing Scroll.to is used
when available, with native scroll as fallback. Rapid keyboard input retains the
requested target. Tab navigation and focus outlines remain available.

## Copy and responsive behaviour

Each service has distinct pastel stock, readable dark-plum typography and the
approved rewritten descriptions. Sidebar height is measured from the longest
actual copy at the current width so the navigation stays stationary. Short
fade/slide transitions are cancelled when superseded or motion is disabled.

Desktop 3D requires width >=961px, height >=640px and no reduced-motion preference.
Below 961px, motion-enabled browsers use a native horizontal scroll-snap gallery,
84vw cards, five buttons and full descriptions. Vertical touch scrolling is kept.
Short desktop windows, reduced motion, and JavaScript-disabled pages use the
readable grid. The section's static content never requires JavaScript to appear.

## Artwork still to replace

All existing approved image URLs/assets remain. Event & Campaign Execution keeps
its typographic poster; Editing & Design keeps the full portrait with contain.
The supplied photography direction needs authentic replacement assets from the
team. No stock substitutes, generated photographs, colour edits or new claims
were introduced. Current artwork is decorative alongside the service titles,
so its empty alt text avoids duplicating those labels.

## Verification

Full-site browser checks: 1366x768, 1440x900, 1536x864, 1920x1080, 2560x1440,
961x640, 390x844 and 430x932. Checked active-card bounds, fixed navigation position,
number-button selection, keyboard endpoints, mobile indicators, no horizontal
page overflow at the tested widths, reduced motion and static service copy.
Additional checks sample both sides of the invisible wrap seam, all five active
cards including entry/exit endpoints, rapid arrow navigation and natural departure.
Local test scripts/screenshots are in the ignored `.artifacts/preview` directory.

The laptop foreground card is approximately 373px wide at 1366x768 after fitting
the complete page; the first trial was 310px. The compact CTA spacing allows this
increase while keeping the active card inside the stage. Original full-width
image assets remain the main outstanding content/performance improvement.
