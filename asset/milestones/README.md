# Milestones: editorial bento x flight and growth

Active branch: feature/2027-milestones. Latest main was merged as 291f47b.
The current redesign is uncommitted and has not been merged into main.
The Origin Story, FAQ, banner crossfades, and all other main changes are retained.

## Current direction

Implements the user's detailed flight/growth brief. The four-card bento remains
beneath a full-width banner, with 36/27/37 columns, 20px gaps, 20px corners,
1680px maximum width, 6vw side padding, and 72px section padding on desktop.
Rows have 230px minimum heights and expand for readable copy. Tablet is two
columns; mobile is a single column: banner, clients, campaigns, recognition,
vision. No attempt to squeeze the whole section into one viewport.

Fonts: Space Grotesk 600/700, DM Sans, Instrument Serif Italic, IBM Plex Mono.
Tokens are scoped to .milestones to avoid restyling the rest of the website.
Approved Origin Story retains its Garet heading.

Banner: live HTML title, supplied mindset copy, italic pink Never with a small
underline, monochrome existing group photograph, plum blend, subtle CSS texture.
Group photo is the existing user-provided creator banner asset:
https://pub-231d33b88e1a479ab71ef7daf1f2aea9.r2.dev/yet-to-decided/creator.jpg
It has not been independently identified as an internal staff-only photograph.

Clients: 90+, Brands that trusted us., supplied supporting copy, dotted flight
trail and a small custom duck silhouette; no logos. Campaigns: 48, Ideas brought
to life., outline paper plane and trail. SVG line work shares rounded caps and
1.75px strokes. Decorative artwork is aria-hidden and stays away from copy.
The newest brief explicitly requests oversized figures and count-ups, replacing
the earlier smaller-number and ink-print experiments.

Recognition: replaces the number 1 and asterisk with Our First Flight., Bronze,
Digital Marketing Award 2024, Best Use of Under 10 Seconds Video, and Quick Bites,
Big Buzz. The whole card links to the actual supplied announcement:
https://www.instagram.com/duckpeon/p/DGqo6tgA70J/
The post's public metadata confirms the supplied achievement and campaign title.

Vision: supplied aspirational 2027 copy; this is not presented as an achieved
ranking. Pink italic ever., faint outlined year, ascending dotted trail, and
restrained bottom-right purple light. No invented CTA.

## Trophy asset

The user supplied the full Instagram screenshot after the public preview proved
incomplete. Built-in image editing isolated the photographed award into
award-trophy-cutout.png (1261 x 1247, RGBA with transparent alpha).
This is AI-assisted background extraction based on the supplied screenshot;
the red diamond face, nested metallic frame, colors, and black base remain.
It is not a pixel-exact manual mask. The Instagram UI, promotional background,
surrounding text, and circular display plinth were removed.

The card displays the cutout at 33% width on the right, with a 6-degree tilt,
soft natural shadow, and sufficient space reserved for the copy. On hover or
keyboard focus it straightens and scales to 1.05, with a brief masked highlight.
Reduced motion disables the animation. The full card remains the award link.
See trophy-edit.md for the extraction source and prompt.

## Motion and accessibility

milestones.js triggers each entrance once using IntersectionObserver. Two real
statistics count for 1400ms; their accessible labels always contain final values.
The duck follows the actual SVG path once over 1800ms. Dotted trail draws through
an animated mask; stars fade in. Cards stagger by 90ms. Banner photo gently
zooms out, with its title revealing independently. No continuous movement.
Only the linked recognition card lifts on hover and has a visible focus ring.
The paper airplane takes off once on entry (28px diagonal travel over 1100ms),
then flies 22px right and 24px up with an 8-degree bank on hover. Its stronger
70% opacity keeps the line art visible. SVG overflow and inset spacing reserve
room for the flight; reduced motion leaves the illustration static.

Static HTML contains all final text and counts. No JS / no IntersectionObserver
retains readable content. Reduced motion skips enhancement; changing preference
mid-session settles values and cancels motion. Hidden tabs finish counters.

## Verification

Layout checked at 1920, 1366, 1024, 768, 390, and 320px: correct responsive order,
no milestones text overflow, final counts, fonts, no page script errors, real
award URL, reduced-motion behavior, and no-JS figures. Live animation checks
confirm intermediate counter values, duck flight, no replay, and keyboard focus.
An existing whole-page overflow at 320px remains outside this section: document
width is 363px both with milestones present and with it display:none.

Screenshots/tests are in ignored .artifacts/preview. Before this redesign, the
uncommitted readability/print version was copied to the ignored directory
.artifacts/milestones-before-flight. The original committed bento is still
available at 6561ff8. Original and muted old banner assets remain preserved but
are no longer used by the current markup.
