/* Creative archive: native scrolling, a finite 3D timeline, no section wheel trap. */
(() => {
  'use strict';
  const section = document.querySelector('.services--helix');
  if (!section) return;
  const pin = section.querySelector('.helix-pin');
  const track = section.querySelector('.helix-track');
  const space = section.querySelector('.helix-space');
  const world = section.querySelector('.helix-world');
  const cards = [...section.querySelectorAll('.helix-card')];
  const indexList = section.querySelector('.helix-index');
  const detail = section.querySelector('.helix-detail');
  const progressBar = section.querySelector('.helix-progress');
  const progressFill = progressBar.querySelector('span');
  const hint = section.querySelector('#helix-hint');
  const positionLabel = section.querySelector('.helix-position');
  const count = cards.length;
  if (count < 2) return;
  const preference = matchMedia('(min-width:961px) and (min-height:640px) and (prefers-reduced-motion:no-preference)');
  const mobilePreference = matchMedia('(max-width:960px) and (prefers-reduced-motion:no-preference)');
  const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)');
  const services = cards.map(card => ({
    name: card.querySelector('.helix-card__name').textContent,
    description: card.querySelector('.helix-card__info p').textContent,
    tags: [...card.querySelectorAll('.helix-card__info li')].map(li => li.textContent),
  }));
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const number = n => String(n + 1).padStart(2, '0');
  const entryDistance = () => innerHeight * .25;
  let departureClearance = innerHeight * .18;
  const exitDistance = () => Math.min(innerHeight * .18, departureClearance);
  let enabled = false, swipe = false, visible = false, selected = -1;
  let radius = 340, pitch = 100, depth = 425, sceneScale = 1, travel = 3000, lift = 0;
  let frameId = 0, galleryFrame = 0, detailTimer = 0, requestedIndex = null;
  let detailAnimations = [];
  section.style.setProperty('--helix-count', count);

  const mobileList = document.createElement('ol');
  mobileList.className = 'helix-mobile-index';
  mobileList.setAttribute('aria-label', 'Choose a service');
  space.after(mobileList);
  function makeNavigation(list, tooltips) {
    return services.map((service, index) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `${number(index)}. ${service.name}`);
      button.setAttribute('aria-controls', tooltips ? 'helix-detail' : cards[index].id);
      const ordinal = document.createElement('span');
      ordinal.textContent = number(index);
      button.append(ordinal);
      if (tooltips) {
        const label = document.createElement('span');
        label.className = 'helix-index__name';
        label.setAttribute('aria-hidden', 'true');
        label.textContent = service.name;
        button.append(label);
      }
      button.addEventListener('click', () => goToService(index));
      item.append(button);
      list.append(item);
      return button;
    });
  }
  const indexButtons = makeNavigation(indexList, true);
  const mobileButtons = makeNavigation(mobileList, false);

  function writeDetail(target, index) {
    const service = services[index];
    target.querySelector('.helix-detail__index').textContent = `SERVICE ${number(index)} / ${number(count - 1)}`;
    target.querySelector('h3').textContent = service.name;
    target.querySelector('.helix-detail__description').textContent = service.description;
    target.querySelector('.helix-detail__tags').replaceChildren(...service.tags.map(tag => {
      const li = document.createElement('li'); li.textContent = tag; return li;
    }));
  }
  function cancelDetailMotion() {
    clearTimeout(detailTimer);
    detailAnimations.forEach(animation => animation.cancel());
    detailAnimations = [];
  }
  function updateDetails(index) {
    if (index === selected) return;
    const animate = selected !== -1 && enabled && visible && !document.hidden && !reducedMotion.matches;
    selected = index;
    positionLabel.textContent = `${number(index)} / ${number(count - 1)}`;
    [indexButtons, mobileButtons].forEach(buttons => buttons.forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }));
    cards.forEach((card, i) => card.classList.toggle('is-selected', i === index));
    section.dataset.activeService = String(index);
    cancelDetailMotion();
    if (!animate || !detail.animate) { writeDetail(detail, index); return; }
    detailAnimations.push(detail.animate([{opacity:1},{opacity:0}], {duration:90,fill:'forwards'}));
    detailTimer = setTimeout(() => {
      detailAnimations.forEach(animation => animation.cancel());
      writeDetail(detail, index);
      detailAnimations = [...detail.children].map((element, i) => element.animate(
        [{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:260,delay:Math.max(0,i-1)*50,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}
      ));
    }, 90);
  }

  // Reserve the longest real copy, rather than a guessed height that jumps per service.
  function measureDetails() {
    const probe = detail.cloneNode(true);
    probe.removeAttribute('id'); probe.removeAttribute('aria-live');
    probe.setAttribute('aria-hidden','true'); probe.inert = true;
    probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:${detail.clientWidth}px;min-height:0;`;
    detail.parentElement.append(probe);
    let height = 0;
    services.forEach((_, index) => { writeDetail(probe, index); height = Math.max(height, probe.offsetHeight); });
    probe.remove();
    detail.style.minHeight = `${height}px`;
  }

  // A gentle dwell, not a snap: the scroll-to-service endpoints remain exact integers.
  function timelinePosition(progress) {
    const raw = progress * (count - 1);
    const step = Math.floor(raw), t = raw - step;
    return step + t - .55 * Math.sin(2 * Math.PI * t) / (2 * Math.PI);
  }
  function render(position) {
    cards.forEach((card, index) => {
      const distance = ((index - position + count / 2) % count + count) % count - count / 2;
      const abs = Math.abs(distance), angle = distance * 1.25;
      const x = Math.sin(angle) * radius, y = distance * pitch - lift;
      const z = (Math.cos(angle) - 1) * depth + 65 * sceneScale;
      // Three prominent cards at rest; the remaining cards fade out before wrapping.
      const fade = clamp((abs - 1.05) / .75, 0, 1);
      const edge = 1 - fade * fade * (3 - 2 * fade);
      const opacity = Math.max(.2, 1 - abs * .26) * edge;
      const scale = 1 - Math.min(abs * .14, .24);
      card.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateY(${(-distance*36).toFixed(2)}deg) rotateZ(${(distance*3).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      card.style.opacity = opacity.toFixed(3);
      const hidden = String(opacity < .15);
      if (card.getAttribute('aria-hidden') !== hidden) card.setAttribute('aria-hidden', hidden);
    });
  }
  function readScroll() {
    cancelAnimationFrame(frameId); frameId = 0;
    if (!enabled || document.hidden) return;
    const top = track.getBoundingClientRect().top;
    const entry = entryDistance(), exit = exitDistance();
    const progress = clamp((entry - top) / (entry + travel + exit), 0, 1);
    const position = timelinePosition(progress);
    updateDetails(clamp(Math.round(position), 0, count - 1));
    render(position);
    if (requestedIndex !== null && Math.abs(position-requestedIndex) < .005) requestedIndex = null;
    progressFill.style.transform = `scaleX(${progress.toFixed(4)})`;
    const percent = String(Math.round(progress * 100));
    if (progressBar.getAttribute('aria-valuenow') !== percent) progressBar.setAttribute('aria-valuenow', percent);
    const message = progress >= .999 ? 'Keep scrolling to continue \u2193' : 'Scroll to explore \u2193';
    if (hint.textContent !== message) hint.textContent = message;
    const phase = top >= entry ? 'before' : top > 0 ? 'entering' : -top < travel ? 'pinned' : -top < travel + exit ? 'leaving' : 'after';
    if (section.dataset.scrollPhase !== phase) section.dataset.scrollPhase = phase;
  }
  function schedule() {
    if (enabled && visible && !document.hidden && !frameId) frameId = requestAnimationFrame(readScroll);
  }
  function readGallery() {
    galleryFrame = 0;
    if (!swipe) return;
    const left = world.getBoundingClientRect().left + 20;
    let nearest = 0, distance = Infinity;
    cards.forEach((card, index) => {
      const delta = Math.abs(card.getBoundingClientRect().left-left);
      if (delta < distance) { distance = delta; nearest = index; }
    });
    updateDetails(nearest);
    if (requestedIndex === nearest) requestedIndex = null;
  }
  function goToService(index) {
    if (!enabled && !swipe) return;
    const target = clamp(index,0,count-1);
    requestedIndex = target;
    if (swipe) {
      const left = world.scrollLeft + cards[target].getBoundingClientRect().left - world.getBoundingClientRect().left - 20;
      world.scrollTo({left,behavior:'smooth'});
      return;
    }
    const start = track.getBoundingClientRect().top + scrollY;
    const entry = entryDistance(), exit = exitDistance();
    const top = Math.max(0,start-entry+target/(count-1)*(entry+travel+exit));
    if (typeof Scroll !== 'undefined' && typeof Scroll.to === 'function') Scroll.to(top);
    else window.scrollTo({top,behavior:'smooth'});
  }
  function measure() {
    if (!enabled) { if (swipe) readGallery(); return; }
    travel = Math.round(Math.max(420,innerHeight*.62)*(count-1+.4));
    section.style.setProperty('--helix-travel',`${travel}px`);
    // Shared scale fits depth, the taller 16:10 cards, and the laptop stage together.
    sceneScale = Math.min(space.clientWidth/760,space.clientHeight/650);
    space.style.setProperty('--helix-scene-scale',String(sceneScale));
    radius = 340*sceneScale; pitch = 100*sceneScale; depth = 425*sceneScale;
    // Keep a little lift under the persistent heading, bounded by all three
    // foreground cards so the previous card stays fully visible.
    lift = 0;
    space.style.setProperty('--helix-lift','0px');
    render(0);
    const bounds = space.getBoundingClientRect();
    const prominent = [cards[count-1],cards[0],cards[1]];
    // A taller laptop can otherwise grow the lateral cards beyond the column.
    // Fit radius, not card width, to retain the larger foreground card.
    for (let pass=0; pass<10; pass++) {
      const fits = prominent.every(card => {
        const rect = card.getBoundingClientRect();
        return rect.left >= bounds.left+12 && rect.right <= bounds.right-12;
      });
      if (fits) break;
      radius *= .94;
      render(0);
    }
    const top = Math.min(...prominent.map(card => card.getBoundingClientRect().top));
    lift = Math.min(36,Math.max(0,top-bounds.top-8));
    space.style.setProperty('--helix-lift',`${lift}px`);
    render(0);
    const cardTop = cards[0].getBoundingClientRect().top-bounds.top;
    // Finish the final service while both its card and the persistent heading
    // are still visible, then let the whole composition flow out.
    const layoutTop = section.querySelector('.helix-layout').getBoundingClientRect().top-pin.getBoundingClientRect().top;
    const headingTop = section.querySelector('.helix-heading').getBoundingClientRect().top-pin.getBoundingClientRect().top;
    departureClearance = Math.max(0,Math.min(cardTop+layoutTop-40,headingTop-32));
    section.style.setProperty('--helix-exit',`${exitDistance()}px`);
    measureDetails();
    const sidebar = detail.parentElement;
    const available = sidebar.clientHeight-detail.offsetHeight-indexList.offsetHeight-16;
    sidebar.style.setProperty('--helix-copy-top',`${Math.max(0,Math.min(cardTop,available))}px`);
    readScroll();
  }
  function configure() {
    cancelAnimationFrame(frameId); frameId = 0;
    cancelAnimationFrame(galleryFrame); galleryFrame = 0;
    cancelDetailMotion(); requestedIndex = null;
    enabled = preference.matches && CSS.supports('transform-style','preserve-3d');
    swipe = mobilePreference.matches;
    section.classList.toggle('helix-enabled',enabled);
    section.classList.toggle('helix-swipe',swipe);
    space.tabIndex = enabled || swipe ? 0 : -1;
    if (enabled || swipe) {
      space.setAttribute('role','region');
      space.setAttribute('aria-label',enabled ? 'Services. Scroll or use arrow keys to explore.' : 'Services. Swipe or use left and right arrow keys to explore.');
    } else { space.removeAttribute('role'); space.removeAttribute('aria-label'); }
    if (enabled) { space.setAttribute('aria-describedby','helix-hint'); measure(); }
    else {
      section.style.removeProperty('--helix-travel');
      section.style.removeProperty('--helix-exit');
      space.style.removeProperty('--helix-scene-scale');
      space.style.removeProperty('--helix-lift');
      detail.parentElement.style.removeProperty('--helix-copy-top');
      detail.style.removeProperty('min-height');
      delete section.dataset.scrollPhase;
      space.removeAttribute('aria-describedby');
      cards.forEach(card => { card.style.removeProperty('transform'); card.style.removeProperty('opacity'); card.removeAttribute('aria-hidden'); });
      if (swipe) readGallery();
    }
    writeDetail(detail,Math.max(0,selected));
  }

  section.addEventListener('keydown',event => {
    if ((!enabled && !swipe) || event.altKey || event.ctrlKey || event.metaKey) return;
    if (!event.target.closest('.helix-space,.helix-index,.helix-mobile-index')) return;
    const current = requestedIndex ?? selected;
    const steps = enabled
      ? {ArrowDown:current+1,ArrowUp:current-1,ArrowRight:current+1,ArrowLeft:current-1,PageDown:current+1,PageUp:current-1,Home:0,End:count-1}
      : {ArrowRight:current+1,ArrowLeft:current-1,Home:0,End:count-1};
    if (!(event.key in steps)) return;
    event.preventDefault();
    const target = clamp(steps[event.key],0,count-1);
    if (event.target.closest('.helix-index')) indexButtons[target].focus({preventScroll:true});
    if (event.target.closest('.helix-mobile-index')) mobileButtons[target].focus({preventScroll:true});
    goToService(target);
  });
  window.addEventListener('wheel',()=>{requestedIndex=null;},{passive:true});
  window.addEventListener('touchstart',()=>{requestedIndex=null;},{passive:true});
  window.addEventListener('scroll',schedule,{passive:true});
  world.addEventListener('scroll',()=>{if(swipe&&!galleryFrame) galleryFrame=requestAnimationFrame(readGallery);},{passive:true});
  window.addEventListener('resize',measure);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) schedule(); else { cancelAnimationFrame(frameId); frameId=0; readScroll(); }
  },{rootMargin:'100px'}).observe(track);
  const resize = new ResizeObserver(measure);
  resize.observe(space); resize.observe(pin);
  preference.addEventListener('change',configure);
  mobilePreference.addEventListener('change',configure);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) {cancelAnimationFrame(frameId);frameId=0;cancelDetailMotion();writeDetail(detail,Math.max(0,selected));}
    else schedule();
  });
  if(document.fonts) document.fonts.ready.then(measure);
  updateDetails(0); configure();
})();
