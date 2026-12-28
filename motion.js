// Homepage motion. Content stays complete when motion is paused or reduced.
(() => {
  const $ = q => document.querySelector(q), all = q => [...document.querySelectorAll(q)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = $('#progress');
  const onScroll = () => { bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // ASCII fields: the hero fills the area under the customer path.
  const line = $('.path path'), svg = $('.path'), size = line.getTotalLength();
  const samples = Array.from({ length: 401 }, (_, i) => line.getPointAtLength(size * i / 400));
  const curve = x => { const b = svg.getBoundingClientRect(), u = (x - b.left) / b.width * 1200; return b.top + (samples.find(p => p.x >= u) || samples[400]).y / 1200 * b.width; };
  const fields = [asciiField($('.hero'), { curve, avoid: ['.word > span', '.intro', '.path text', '.bar strong', '.bar nav'] }),
    asciiField($('.feature'), { avoid: ['h2', '.tag', 'p', '.go'], strength: 1.3 }), asciiField($('footer'), { avoid: ['span', 'a'], strength: 1.3 })];
  const relayout = () => { fields.forEach(f => { f.layout(); f.draw(performance.now(), 0); }); };
  let timerId; addEventListener('resize', () => { clearTimeout(timerId); timerId = setTimeout(relayout, 120); });
  setTimeout(relayout, 1200); relayout(); document.fonts.ready.then(relayout);
  if (reduced) return;
  document.documentElement.classList.add('js');

  // Reveal on scroll; the second card in each row follows the first.
  all('.grid').forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--d', i % 2 * .12 + 's')));
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: .12 });
  all('.rv').forEach(e => seen.observe(e));

  // Screenshots drift with the pointer.
  if (matchMedia('(hover: hover)').matches) all('.card .mat').forEach(m => m.addEventListener('pointermove', e => {
    const r = m.getBoundingClientRect(), i = m.firstElementChild;
    i.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5) * -22 + 'px');
    i.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5) * -22 + 'px');
  }));

  // Visitors travel from ad click to order. Some leave at each stage.
  const path = $('.path path'), layer = $('#visitors'), end = $('.path .end'), total = path.getTotalLength();
  const at = x => { let a = 0, b = total; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; path.getPointAtLength(m).x < x ? a = m : b = m; } return a; };
  const stops = all('.path circle.node').map(c => at(+c.getAttribute('cx'))), goal = at(+end.getAttribute('cx')), leave = [.18, .38, .42];
  const dots = [], NS = 'http://www.w3.org/2000/svg'; let wait = 1500, pulse = 0;
  const spawn = () => { const el = document.createElementNS(NS, 'circle'); el.setAttribute('r', 5); layer.append(el);
    const k = leave.findIndex(p => Math.random() < p); dots.push({ el, d: 0, v: .13 + Math.random() * .07, exit: k < 0 ? Infinity : stops[k] + 14 + Math.random() * 40, fall: 0 }); };
  const flow = dt => {
    if ((wait -= dt) < 0) { spawn(); wait = 330 + Math.random() * 380; }
    for (let i = dots.length - 1; i >= 0; i--) { const o = dots[i]; let gone = false;
      if (o.d >= o.exit) { o.fall += dt / 900; o.d += o.v * dt * .35; gone = o.fall >= 1; } else o.d += o.v * dt;
      if (o.d >= goal) { pulse = 1; gone = true; const b = end.getBoundingClientRect(); fields[0].ripple(b.left + b.width / 2, b.top + b.height / 2); }
      if (gone) { o.el.remove(); dots.splice(i, 1); continue; }
      const p = path.getPointAtLength(o.d); o.el.setAttribute('cx', p.x); o.el.setAttribute('cy', p.y + o.fall * o.fall * 80); o.el.style.opacity = 1 - o.fall;
    }
    pulse = Math.max(0, pulse - dt / 500); end.style.transform = `scale(${1 + pulse * .55})`;
  };

  // The monthly review steps through four chapters.
  const reel = $('.reel'), shots = [...reel.querySelectorAll('img')], timer = $('.timer'); let cur = 0, t = 0;
  const step = dt => { t += dt / 4200; if (t >= 1 && shots.every(i => i.naturalWidth)) { t = 0; shots.forEach(i => i.classList.remove('was')); shots[cur].classList.replace('on', 'was'); cur = (cur + 1) % shots.length; shots[cur].classList.add('on'); } timer.style.transform = `scaleX(${Math.min(t, 1)})`; };

  // One loop drives both, only for parts on screen.
  const visible = new Map(), vis = new IntersectionObserver(es => es.forEach(e => visible.set(e.target, e.isIntersecting)));
  const hero = $('.path'); vis.observe(hero); vis.observe(reel); fields.forEach(f => vis.observe(f.host)); let drawn = 0;
  let paused = false, last = performance.now();
  const loop = now => { const dt = Math.min(now - last, 60); last = now; if (paused) return; if (visible.get(hero)) flow(dt); if (visible.get(reel)) step(dt); if (now - drawn > 40) { fields.forEach(f => visible.get(f.host) && f.draw(now, now - drawn)); drawn = now; } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  const btn = $('#motion'); btn.hidden = false;
  btn.addEventListener('click', () => { paused = !paused; btn.textContent = paused ? 'Play motion' : 'Pause motion'; if (!paused) { last = performance.now(); requestAnimationFrame(loop); } });
})();
