# Origin story

Branch: feature/origin-story, based on main at d224dcc.

Placed after Why choose us and before FAQ. This introduces the founders before
final questions/contact without interrupting the hero, showreel, or service story.
User-supplied copy is preserved verbatim, with paragraph breaks and a highlighted
phrase. The monochrome photograph is unchanged; CSS positions it and fades its
edge into the website cream background, masking out the photograph's black
right edge. The headings and story paragraphs use Poppins from Google Fonts, with warm
brown body text, brand-purple titles, and a pink underline. The title reads "The Origin Story"; the date has no final period and uses
lighter italic Poppins, with a slight right indent to separate the two lines.
The user replaced the initial handwritten direction with the website typography.
Poppins is added to the existing Google Fonts request. No new JavaScript or dependency.

## Image / Cloudflare R2

Local file: founders-december-2023.jpg (1600 x 1066, 105394 bytes).
Copied unchanged from the user attachment. No further compression is needed.
Suggested R2 object key: about/founders-december-2023.jpg.
Upload this file to the existing website-assets bucket and send its public URL.
Then replace only the origin image src in duckpeon_latest.html. Keep width,
height, loading, and decoding attributes. Never place credentials in the HTML.
The image has NOT been uploaded: no connected Cloudflare account, browser, or
configured upload CLI was available during implementation. Local preview works.

## Verification

Checked 1366x768, 1920x1080, and 390x844: photo and website font load,
copy stays inside the section, no horizontal overflow, correct section order,
and no page JavaScript errors. Below 900px, photo and text stack vertically.
Desktop composition was visually inspected. The user approved saving this
Poppins version as a checkpoint before further font experiments.
Committed on feature/origin-story; not merged into main or pushed.

## Current font choice

Poppins is used throughout the story: semibold title, regular italic date, and
regular body. Gotham was requested but unavailable; the user chose Poppins
for now. The Google Fonts request includes all three required variants.
