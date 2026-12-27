# Showreel

The second section in `duckpeon_latest.html` replaces the old statement collage.
It retains `id="studio"` for existing navigation and sits before the client logos.

## Connect the film

Set `data-src` on `.showreel__video` in the HTML to the public HTTPS MP4 object
URL. The empty value shows the poster and makes no video request.
`showreel-poster.jpg` retains the preview frame extracted at 2 seconds from v1.
Do not add storage credentials to the page.

For test uploads, Cloudflare R2 provides a Public Development URL. For launch,
connect a custom domain to the bucket. See:
https://developers.cloudflare.com/r2/buckets/public-buckets/

## Behavior

- Inspired by https://wearecollins.com/: a centered, rounded film with generous
  margins and a maximum width of 1244px. Sizing follows the available width,
  without a viewport-height cap shrinking the film on shorter laptop screens.
- The frame scales from 90% to 100% as it enters, ending a quarter down the viewport.
- Normal page scrolling continues through the section; there is no pinned track.
- The frame follows the film's natural aspect ratio (updated from metadata),
  avoiding the empty sidebars of the original viewport-shaped container.
- The source attaches near the viewport; muted playback begins at 35% visibility.
- Native controls are hidden. Click the film, or focus it and press Enter/Space,
  to open fullscreen. The cross button or Escape returns to the same page position.
- Fullscreen uses the same video and playback position, with a full-viewport
  dialog fallback. Click the expanded film or press Enter/Space to pause/resume.
- Opening fullscreen enables audio; closing it or pressing Escape mutes the
  inline preview again. The same behavior applies to the dialog fallback.
- Leaving the viewport or hiding the tab pauses playback. A manual pause persists.
- Reduced motion shows the frame at full size and leaves playback to the visitor.

The preview uses the uploaded `showreel-v2.mp4`, with audio, on the public R2
development URL. Replace this with the production media domain before launch.
