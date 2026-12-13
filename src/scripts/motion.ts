// Interactive hero stage + scroll motion for Milksy marketing pages:
// parallax, specular light sweep across phone glass, below-the-fold reveals,
// and the scroll-scrubbed real blue MenuFlood frame sequence.
// Everything degrades cleanly to static HTML without JavaScript or with Reduce Motion.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

type Sequence = {
 host: HTMLElement; canvas: HTMLCanvasElement; context: CanvasRenderingContext2D;
 frames: (HTMLImageElement | undefined)[]; count: number; current: number; target: number; drawn: number; ready: boolean;
};

function initUI() {
 // Close native language switcher when clicking outside or pressing Escape.
 const switcher = document.querySelector<HTMLDetailsElement>('.language-switcher');
 if (switcher) {
  document.addEventListener('click', event => {
   if (switcher.open && !switcher.contains(event.target as Node)) switcher.open = false;
  });
  document.addEventListener('keydown', event => {
   if (event.key === 'Escape' && switcher.open) switcher.open = false;
  });
 }

 // Interactive 5-phone hero stage (desktop spotlight + mobile snap carousel).
 const stage = document.querySelector<HTMLElement>('[data-stage]');
 if (!stage) return;
 const track = stage.querySelector<HTMLElement>('[data-stage-track]');
 const slots = [...stage.querySelectorAll<HTMLElement>('[data-stage-item]')];
 const buttons = [...stage.querySelectorAll<HTMLButtonElement>('[data-stage-btn]')];
 if (!track || !slots.length) return;

 const isCarousel = () => track.scrollWidth > track.clientWidth + 24;

 const setActive = (index: number, scrollIntoView: boolean, instant = false) => {
  slots.forEach((slot, i) => slot.classList.toggle('is-active', i === index));
  buttons.forEach((button, i) => {
   const active = i === index;
   button.classList.toggle('is-active', active);
   button.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  if (scrollIntoView && isCarousel()) {
   const slot = slots[index];
   if (!slot) return;
   const left = slot.offsetLeft - (track.clientWidth - slot.offsetWidth) / 2;
   track.scrollTo({ left: Math.max(0, left), behavior: instant || reduceMotion.matches ? 'auto' : 'smooth' });
  }
 };

 buttons.forEach(button => {
  button.addEventListener('click', () => {
   const index = Number(button.dataset.stageBtn);
   if (!Number.isNaN(index)) setActive(index, true);
  });
 });

 slots.forEach((slot, index) => {
  slot.addEventListener('click', () => setActive(index, true));
 });

 // Center the Now screen on mobile initial load so the hero opens on Now + MenuFlood.
 const centerInitial = () => {
  if (isCarousel()) setActive(2, true, true);
 };
 centerInitial();
 window.addEventListener('resize', () => {
  if (!isCarousel()) return;
  const activeIndex = slots.findIndex(slot => slot.classList.contains('is-active'));
  if (activeIndex >= 0) setActive(activeIndex, true, true);
 }, { passive: true });

 // Sync pill indicator as a mobile user swipes horizontally through the carousel.
 let scrollTimer = 0;
 track.addEventListener('scroll', () => {
  if (!isCarousel()) return;
  window.clearTimeout(scrollTimer);
  scrollTimer = window.setTimeout(() => {
   const center = track.scrollLeft + track.clientWidth / 2;
   let best = 0;
   let bestDist = Infinity;
   slots.forEach((slot, index) => {
    const slotCenter = slot.offsetLeft + slot.offsetWidth / 2;
    const dist = Math.abs(slotCenter - center);
    if (dist < bestDist) { bestDist = dist; best = index; }
   });
   setActive(best, false);
  }, 70);
 }, { passive: true });
}

function startMotion() {
 const root = document.documentElement;
 root.classList.add('motion-on');

 // Elements whose position in the viewport drives --p (0 entering at bottom, 1 leaving at top).
 const tracked = [...document.querySelectorAll<HTMLElement>('.phone-row .device, .moment-stage, .watch-panel, .landing-hero .app-screen, .comparison-visual .app-screen')];
 const visible = new Set<HTMLElement>();
 const sequences: Sequence[] = [];
 let scheduled = false;

 const update = () => {
  scheduled = false;
  const viewport = window.innerHeight;
  for (const element of visible) {
   const rect = element.getBoundingClientRect();
   element.style.setProperty('--p', clamp((viewport - rect.top) / (viewport + rect.height)).toFixed(4));
  }
  let moving = false;
  for (const sequence of sequences) {
   if (!sequence.ready) continue;
   const top = sequence.host.getBoundingClientRect().top;
   // Starts when the phone's top edge is 62% down the viewport and ends at 20%.
   sequence.target = clamp((viewport * 0.62 - top) / (viewport * 0.42)) * (sequence.count - 1);
   sequence.current += (sequence.target - sequence.current) * 0.2;
   if (Math.abs(sequence.target - sequence.current) < 0.02) sequence.current = sequence.target; else moving = true;
   draw(sequence);
  }
  if (moving) schedule();
 };
 const schedule = () => { if (!scheduled) { scheduled = true; requestAnimationFrame(update); } };

 const draw = (sequence: Sequence) => {
  const wanted = Math.round(sequence.current);
  let index = -1;
  for (let offset = 0; index < 0 && offset < sequence.count; offset++) {
   if (sequence.frames[wanted - offset]) index = wanted - offset;
   else if (sequence.frames[wanted + offset]) index = wanted + offset;
  }
  const frame = sequence.frames[index];
  if (!frame || index === sequence.drawn) return;
  sequence.context.drawImage(frame, 0, 0, sequence.canvas.width, sequence.canvas.height);
  sequence.drawn = index;
 };

 const watcher = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (entry.isIntersecting) visible.add(entry.target as HTMLElement);
   else visible.delete(entry.target as HTMLElement);
  }
  schedule();
 }, { rootMargin: '12% 0px' });
 tracked.forEach(element => watcher.observe(element));
 window.addEventListener('scroll', schedule, { passive: true });
 window.addEventListener('resize', schedule, { passive: true });

 // Below-the-fold scroll reveals (elements already above the fold never flash hidden).
 const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   entry.target.classList.add('in');
   reveal.unobserve(entry.target);
  }
 }, { threshold: 0.1 });
 const fold = window.innerHeight * 0.92;
 document.querySelectorAll<HTMLElement>('.blurb-card, .letter-sheet, .moment-card, .midnight-inner, .showcase-copy, .plain-card, .value-card, .faq-section, .home-closing, .article-body > section').forEach(element => {
  if (element.getBoundingClientRect().top < fold) return;
  if (element.classList.contains('plain-card') || element.classList.contains('blurb-card')) {
   const column = [...element.parentElement!.children].indexOf(element) % 3;
   element.style.transitionDelay = `${column * 70}ms`;
  }
  element.classList.add('reveal');
  reveal.observe(element);
 });

 // Real captured MenuFlood frame sequence, scrubbed by scroll.
 if (!saveData) {
  document.querySelectorAll<HTMLElement>('[data-seq]').forEach(host => {
   const picture = host.querySelector('picture');
   const count = Number(host.dataset.seqCount);
   if (!picture || !count) return;
   const loader = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    loader.disconnect();
    const canvas = document.createElement('canvas');
    canvas.className = 'seq-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    const context = canvas.getContext('2d');
    if (!context) return;
    const sequence: Sequence = { host, canvas, context, frames: new Array(count), count, current: 0, target: 0, drawn: -1, ready: false };
    const base = `/seq/${host.dataset.seq}/${host.dataset.screenLocale}/`;
    const load = (index: number) => new Promise<void>(resolve => {
     const image = new Image();
     image.decoding = 'async';
     image.onload = () => { sequence.frames[index] = image; resolve(); };
     image.onerror = () => resolve();
     image.src = `${base}${String(index).padStart(2, '0')}.webp`;
    });
    load(0).then(() => {
     const first = sequence.frames[0];
     if (!first) return;
     canvas.width = first.naturalWidth; canvas.height = first.naturalHeight;
     picture.append(canvas);
     sequence.ready = true;
     sequences.push(sequence);
     schedule();
     requestAnimationFrame(() => canvas.classList.add('on'));
     for (let index = 1; index < count; index++) load(index).then(schedule);
    });
   }, { rootMargin: '60% 0px' });
   loader.observe(host);
  });
 }
 schedule();
}

initUI();
if (!reduceMotion.matches) startMotion();
