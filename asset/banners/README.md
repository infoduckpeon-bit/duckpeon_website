# Banner transition variants

## Saved plum fade

`feature/banner-transitions`, commit `849da17`, preserves the approved-for-keeping
soft plum treatment in `banner-transitions.css`. That branch was based on the
committed bento at `6561ff8`; the milestones bento remains separate from main.

## Current natural photo crossfade

`feature/banner-crossfade` branches from the saved plum version. The HTML loads
`banner-crossfade.css` instead of the plum stylesheet and marks the work stack
with `work-stack--crossfade`.

Adjacent banners overlap by 32-64px, reduced from 72-156px for a subtler edge blend. The incoming banner's top is alpha-masked
so the outgoing image shows through directly. No fixed-color stripe or duplicated
media is used. Image dimensions and aspect ratios remain unchanged; the two
edges share a small overlap rather than removing pixels from the source.

Outgoing captions move above the overlap. A local caption scrim fades away by
the seam. The first banner scrolls in ordinary document flow, and the old stack
shrink/blur animation is bypassed for this variant so image edges stay aligned.

Verified both boundaries at 1366 x 768 and 1920 x 1080, including overlap extent,
image ratios, caption clearance, and absence of page script errors. The natural
crossfade was approved for saving by the user after reducing the blend width.
Saved on feature/banner-crossfade as 75f0aef. At the user's request, the banner-only
changes were then integrated into main, preserving the new FAQ content.
The milestones bento from the feature branch was intentionally excluded because
it has not been approved for merging. The original feature branches remain intact.
