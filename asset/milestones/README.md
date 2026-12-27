# Milestones section

Replaces the sample case study between the three banners and the service helix.
Work in progress on `feature/2027-milestones`; not approved for merging yet.

The user confirmed that **90+ clients, 48 campaigns, and 1 award are already
achieved**. The ambition for 2027 is separate from these figures. Do not present
the figures as projections or add a visible "Goal" label.

## Current direction

The user supplied a bento-grid reference and the purple "Mediocrity was never
an option" banner. The current layout follows that request:

- Full-width muted banner variant, retaining the original tile proportions.
- A tall pink clients card.
- Stacked purple campaigns and cream award cards.
- A tall aubergine 2027 vision card.

The original attachment is preserved as `mediocrity-was-never-an-option.jpg`.
The user found its magenta too bright, so the built-in image generation tool
created `mediocrity-muted-v2.png` with deep plum, dusty mauve, cream text, and a
pink NEVER accent. CSS clips only the generated white canvas margins, with a
1.5% overscan to avoid edge slivers. See `banner-edit.md` for the full prompt.
Typography and colors reuse the existing site. Small screens
stack the banner, clients, paired smaller metrics, and vision. No additional
scroll pinning or new dependencies.

## Rejected directions

Both the initial divider-based statistics layout and the subsequent oversized
text with inline pixel-art crops were rejected. Do not restore them. Koto and
PORTO ROCHA were researched for that earlier exploration, but the current
composition follows the user's supplied bento reference instead.

## Verification

Checked the supplied figures, copy, card overflow and browser script errors at
1366 x 768, 1920 x 1080, and 390 x 844. Screenshots are in the ignored
`.artifacts/preview` folder.
