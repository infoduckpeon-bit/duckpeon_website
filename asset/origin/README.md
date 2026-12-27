# Origin story: approved editorial design

Branch: experiment/origin-editorial, based on the saved Poppins checkpoint
7ae57c8 on feature/origin-story. The user approved this version for commit
and integration into main. The Poppins checkpoint remains on its own branch.

The user supplied a Modern Editorial x Retro Documentary direction. This
experiment now uses Garet Heavy for the title, Instrument Serif Italic for
the date, DM Sans Regular for the body, and IBM Plex Mono for photo details.
Garet loads locally; the remaining fonts use the existing Google Fonts stylesheet.

Title, date, and body are left-aligned. The date is subordinate at 36-42px;
the desktop title scales up to 76px, reducing on laptop/mobile to avoid wrapping.
Body is 19.8-22px (increased by 10%) with 1.65 line height, 20-24px paragraph spacing, and pretty
wrapping. The decorative underline on bridge the gap was removed.

Section-local palette: ivory #F6F1E7, plum #582263, charcoal #34312F, and
mauve #90758F. The unchanged black-and-white photo fades into ivory.
No extra chapter label or decorative element was added.

The original user copy is preserved. Their suggested copywriting section was
truncated, so a replacement story has not been invented. The section remains
after Why choose us and before FAQ. The section heading now correctly labels
The Origin Story, with December 2023 represented as a time element.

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

Checked 1366x768, 1920x1080, and 390x844: all selected fonts and the photo load,
copy fits, no horizontal overflow, correct section order, and no page script
errors. Desktop composition visually inspected. Approved for commit and merge
into main after the 10% body-size adjustment. Push was not requested.
The saved Poppins branch remains available.

## Garet heading

User requested "garret", interpreted as Type Forward's Garet. Only the title
changed; Instrument Serif Italic date and DM Sans body are retained.
Garet Heavy is hosted locally in its supplied WOFF2 format, without conversion.
Native font weight is 850. Source: foundry's DaFont distribution:
https://www.dafont.com/garet.font
https://dl.dafont.com/dl/?f=garet
The foundry identifies Book and Heavy as free desktop and web fonts here:
https://garet.typeforward.com/
Family information: https://typeforward.com/typefaces/garet/
Copyright 2022 Type Forward. All rights reserved. This is the free Heavy weight,
not the paid family or variable font. Source font metadata remains intact.
