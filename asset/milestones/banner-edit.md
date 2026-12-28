# Muted banner variant

Tool: built-in `image_gen` edit mode (not CLI).
Input: `mediocrity-was-never-an-option.jpg` (preserved).
Output: `mediocrity-muted-v2.png`.

## Final prompt

Edit the supplied Duckpeon marketing banner. This is the edit target, not just inspiration. Preserve its extra-wide approximately 5.9:1 aspect ratio, composition, generous empty left side, exact two-line uppercase wording at the right (line 1: MEDIOCRITY WAS; line 2: NEVER AN OPTION), italic NEVER, and the small DUCKPEON logo underneath. Change ONLY the color composition and treatment of the background: replace the overly bright neon magenta with a restrained, desaturated deep aubergine/plum (#2a1730 and #483044) and subtle dusty mauve (#886675). Keep the existing gently diagonal fabric-like folds, but soften contrast and remove luminous neon streaks. The result should feel matte and understated, harmonizing with a warm cream (#f4ede2), muted pink (#f6a1bd), and purple (#622372) website. Make the main text and small logo warm cream; make NEVER a soft dusty rose, not yellow. No extra text, objects, borders, frames, cards, or new symbols. Keep all lettering perfectly legible and the existing brand mark recognizable. Output just the edited horizontal banner.

## Integration

The tool produced a 2172 x 724 PNG containing white canvas above and below the
banner. The image remains unchanged on disk; the existing 1128:191 tile uses
CSS object-fit and slight overscan to display the artwork without those margins.
Verified the banner in the bento layout at laptop, desktop, and narrow widths.
