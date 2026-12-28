/* Viewport-triggered growth; final copy and numbers are the static HTML fallback. */
(() => {
  const section = document.querySelector('#milestones');
  if (!section || !('IntersectionObserver' in window)) return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return;
  const running = new Map();
  const flights = new Set();
  const finishCounters = () => {
    running.forEach((id, element) => {
      cancelAnimationFrame(id);
      element.textContent = element.dataset.milestoneCount;
    });
    running.clear();
  };
  function count(element, delay) {
    const target = Number(element.dataset.milestoneCount);
    let start;
    function frame(now) {
      if (preference.matches || document.hidden) {
        element.textContent = target;
        running.delete(element);
        return;
      }
      if (start === undefined) start = now + delay;
      const progress = Math.min(1, Math.max(0, (now - start) / 1400));
      element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) running.set(element, requestAnimationFrame(frame));
      else running.delete(element);
    }
    running.set(element, requestAnimationFrame(frame));
  }
  function fly(card, delay) {
    const duck = card.querySelector('.milestones-duck');
    const path = card.querySelector('.milestones-route-reveal');
    if (!duck || !path || !duck.animate) return;
    const length = path.getTotalLength();
    const keyframes = Array.from({length: 61}, (_, index) => {
      const point = path.getPointAtLength(length * index / 60);
      return { transform: `translate(${point.x}px, ${point.y}px)`, opacity: index < 2 ? 0 : 1 };
    });
    const flight = duck.animate(keyframes, {duration: 1800, delay, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards'});
    flights.add(flight);
    flight.onfinish = () => flights.delete(flight);
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const delay = Number(card.dataset.milestoneDelay || 0);
      card.classList.add('ms-enter');
      card.querySelectorAll('[data-milestone-count]').forEach(element => count(element, delay));
      fly(card, delay);
      observer.unobserve(card);
    });
  }, {threshold: .22});
  section.querySelectorAll('[data-milestone-reveal]').forEach((card, index) => {
    const delay = index ? (index - 1) * 90 : 0;
    card.dataset.milestoneDelay = delay;
    card.style.setProperty('--ms-delay', `${delay}ms`);
    observer.observe(card);
  });
  preference.addEventListener('change', event => {
    if (!event.matches) return;
    observer.disconnect();
    finishCounters();
    flights.forEach(flight => flight.cancel());
    flights.clear();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    finishCounters();
    flights.forEach(flight => flight.finish());
    flights.clear();
  });
})();
