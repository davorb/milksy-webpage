// Scroll motion for the marketing pages: parallax, a light sweep across the phone screens, reveals,
// and one scroll-scrubbed frame sequence. Everything here is decoration on top of static HTML:
// without JavaScript, or with Reduce Motion, the page is the plain static page.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

type Sequence = {
 host: HTMLElement; canvas: HTMLCanvasElement; context: CanvasRenderingContext2D;
 frames: (HTMLImageElement | undefined)[]; count: number; current: number; target: number; drawn: number; ready: boolean;
};

function start() {
 const root = document.documentElement;
 root.classList.add('motion-on');

 // Elements whose position in the viewport drives --p (0 entering at the bottom, 1 leaving at the top).
 const tracked = [...document.querySelectorAll<HTMLElement>('.phone-row .device, .panel, .landing-hero .app-screen, .comparison-visual .app-screen')];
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
   // Starts when the phone's top edge is 62% down the viewport and ends at 20%, so the whole phone is on screen for it.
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
  // Fall back to the nearest frame that has arrived.
  let index = -1;
  for (let offset = 0; index < 0 && offset < sequence.count; offset++) {
   if (sequence.frames[wanted - offset]) index = wanted - offset; else if (sequence.frames[wanted + offset]) index = wanted + offset;
  }
  const frame = sequence.frames[index];
  if (!frame || index === sequence.drawn) return;
  sequence.context.drawImage(frame, 0, 0, sequence.canvas.width, sequence.canvas.height);
  sequence.drawn = index;
 };

 const watcher = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (entry.isIntersecting) visible.add(entry.target as HTMLElement); else visible.delete(entry.target as HTMLElement);
  }
  schedule();
 }, { rootMargin: '10% 0px' });
 tracked.forEach(element => watcher.observe(element));
 window.addEventListener('scroll', schedule, { passive: true });
 window.addEventListener('resize', schedule, { passive: true });

 // Reveal: only elements that start below the fold are hidden, so nothing visible on arrival ever flashes.
 const reveal = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   entry.target.classList.add('in');
   reveal.unobserve(entry.target);
  }
 }, { threshold: 0.12 });
 const fold = window.innerHeight * 0.92;
 document.querySelectorAll<HTMLElement>('.showcase-copy, .letter, .plain-card, .values > div, .faq-section, .home-closing, .article-body > section').forEach(element => {
  if (element.getBoundingClientRect().top < fold) return;
  if (element.classList.contains('plain-card')) {
   const column = [...element.parentElement!.children].indexOf(element) % 3;
   element.style.transitionDelay = `${column * 90}ms`;
  }
  element.classList.add('reveal');
  reveal.observe(element);
 });

 // Frame sequences: real captures of the app, drawn to a canvas over the static screenshot and scrubbed by scroll.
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
    // The first frame decides the canvas size and lets it appear; the rest load alongside.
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

if (!reduceMotion.matches) start();
