(() => {
  'use strict';

  const section = document.querySelector('.showreel');
  if (!section) return;
  const slot = section.querySelector('.showreel__slot');
  const frame = section.querySelector('.showreel__frame');
  const video = section.querySelector('video');
  const poster = section.querySelector('.showreel__poster');
  const status = section.querySelector('.showreel__status');
  const closeButton = section.querySelector('.showreel__close');
  const dialog = document.createElement('dialog');
  dialog.className = 'showreel__dialog';
  dialog.setAttribute('aria-label', 'Fullscreen showreel');
  document.body.append(dialog);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const source = video.dataset.src.trim();
  let animationFrame = 0;
  let inView = false;
  let loaded = false;
  let userPaused = false;
  let automaticPause = false;
  let playPending = false;
  let expanded = false;
  let previousOverflow = '';

  function updateLabel() {
    video.setAttribute('aria-label', expanded
      ? (video.paused ? 'Play showreel' : 'Pause showreel')
      : 'Open showreel fullscreen');
  }

  function restoreInline() {
    if (!expanded) return;
    expanded = false;
    slot.append(frame);
    closeButton.hidden = true;
    dialog.close();
    document.body.style.overflow = previousOverflow;
    Scroll.lock(false);
    updateLabel();
    requestRender();
    video.focus({ preventScroll: true });
    syncPlayback();
  }

  function closeFullscreen() {
    if (document.fullscreenElement === frame) {
      document.exitFullscreen().then(restoreInline).catch(restoreInline);
    } else restoreInline();
  }

  function openFullscreen() {
    if (expanded) return;
    expanded = true;
    previousOverflow = document.body.style.overflow;
    Scroll.lock(true);
    document.body.style.overflow = 'hidden';
    dialog.append(frame);
    closeButton.hidden = false;
    dialog.showModal();
    closeButton.focus();
    updateLabel();
    // The full-viewport dialog also works if browser fullscreen is unavailable.
    if (frame.requestFullscreen) {
      frame.requestFullscreen().then(() => {
        if (!expanded && document.fullscreenElement === frame) document.exitFullscreen().catch(() => {});
      }).catch(() => {});
    }
    video.play().catch(() => announce('Click the film to play.'));
  }

  closeButton.addEventListener('click', closeFullscreen);
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    closeFullscreen();
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeFullscreen();
    }
  });
  document.addEventListener('fullscreenchange', () => {
    if (expanded && !document.fullscreenElement) restoreInline();
  });

  function render() {
    animationFrame = 0;
    // Measure the untransformed slot so growth cannot affect its own progress.
    const top = slot.getBoundingClientRect().top;
    const progress = Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight * .75)));
    const eased = 1 - (1 - progress) ** 2;
    frame.style.setProperty('--reel-scale', motion.matches ? '1' : String(.9 + .1 * eased));
  }

  function requestRender() {
    if (!animationFrame) animationFrame = requestAnimationFrame(render);
  }

  addEventListener('scroll', requestRender, { passive: true });
  addEventListener('resize', requestRender, { passive: true });
  motion.addEventListener('change', () => {
    requestRender();
    if (motion.matches) pauseAutomatically();
    else syncPlayback();
  });
  render();

  function announce(message) {
    status.textContent = message;
    status.hidden = !message;
  }

  function pauseAutomatically() {
    if (!video.paused) {
      automaticPause = true;
      video.pause();
    }
  }

  function syncPlayback() {
    if (!loaded) return;
    if ((!inView && !expanded) || document.hidden) {
      pauseAutomatically();
      return;
    }
    if (motion.matches || userPaused || !video.paused || playPending) return;
    playPending = true;
    video.play().catch(() => {
      // If autoplay is blocked, clicking or pressing Enter starts the film.
    }).finally(() => {
      playPending = false;
      if ((!inView && !expanded) || document.hidden) pauseAutomatically();
    });
  }

  video.addEventListener('pause', () => {
    updateLabel();
    if (!automaticPause) userPaused = true;
    automaticPause = false;
  });
  video.addEventListener('play', () => {
    updateLabel();
    userPaused = false;
    announce('');
  });
  function togglePlayback() {
    if (!expanded) { openFullscreen(); return; }
    if (video.paused) video.play().catch(() => announce('The showreel could not play. Please try again.'));
    else video.pause();
  }
  video.addEventListener('click', togglePlayback);
  video.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      togglePlayback();
    }
  });
  video.addEventListener('loadedmetadata', () => {
    if (video.videoWidth && video.videoHeight) {
      section.style.setProperty('--reel-ratio', String(video.videoWidth / video.videoHeight));
      requestRender();
    }
    if (Number.isFinite(video.duration)) {
      const seconds = Math.ceil(video.duration);
      const duration = section.querySelector('.showreel__duration');
      duration.textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
      duration.setAttribute('aria-label', `Duration: ${seconds} seconds`);
    }
  });
  video.addEventListener('loadeddata', () => {
    poster.hidden = true;
    announce('');
    syncPlayback();
  });
  video.addEventListener('waiting', () => announce('Loading showreel…'));
  video.addEventListener('playing', () => announce(''));
  video.addEventListener('canplay', () => announce(''));
  video.addEventListener('error', () => {
    announce('The showreel could not load. Please refresh to try again.');
  });
  document.addEventListener('visibilitychange', syncPlayback);

  // An empty URL is an intentional design preview: no dummy video or request.
  if (!source) return;

  const loader = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    loaded = true;
    video.preload = 'metadata';
    video.src = source;
    video.hidden = false;
    video.load();
    if (!motion.matches) announce('Loading showreel…');
    loader.disconnect();
    syncPlayback();
  }, { rootMargin: '240px 0px' });

  const visibility = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting && entries[0].intersectionRatio >= .35;
    syncPlayback();
  }, { threshold: [0, .35] });

  loader.observe(slot);
  visibility.observe(slot);
})();
