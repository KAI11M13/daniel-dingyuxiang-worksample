// ASCII backgrounds drawn on canvas: a flowing character field with a pointer trail and ripples.
window.asciiField = (host, { curve = null, avoid = [], strength = 1 } = {}) => {
  const RAMP = '.:-=+*#%@', DIGITS = '0123456789$%', FONT = 'Consolas, "SF Mono", Menlo, monospace';
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  canvas.className = 'ascii'; canvas.setAttribute('aria-hidden', 'true'); host.prepend(canvas);
  let W, H, cw, ch, cols, rows, dpr, heat, skip, edge, cool, hot, ripples = [];

  const atlas = (chars, color) => { // one sprite per character keeps each frame cheap
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = Math.ceil(cw * dpr) * chars.length; c.height = Math.ceil(ch * dpr);
    x.font = `${ch * .8 * dpr}px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = color;
    [...chars].forEach((g, i) => x.fillText(g, (i + .5) * Math.ceil(cw * dpr), c.height / 2)); return c;
  };
  const layout = () => {
    const box = host.getBoundingClientRect(); W = box.width; H = box.height; if (!W || !H) return;
    dpr = Math.min(devicePixelRatio || 1, 1.5); [cw, ch] = W < 700 ? [9, 14] : [12, 18];
    cols = Math.ceil(W / cw); rows = Math.ceil(H / ch); canvas.width = W * dpr; canvas.height = H * dpr;
    const css = getComputedStyle(document.documentElement); cool = atlas(RAMP, css.getPropertyValue('--beige')); hot = atlas(DIGITS, css.getPropertyValue('--yellow'));
    heat = new Float32Array(cols * rows); skip = new Uint8Array(cols * rows);
    avoid.flatMap(q => [...host.querySelectorAll(q)]).forEach(el => { const r = document.createRange(); r.selectNodeContents(el);
      for (const b of r.getClientRects()) for (let j = Math.max(0, Math.floor((b.top - box.top - 4) / ch)); j <= Math.min(rows - 1, Math.floor((b.bottom - box.top + 4) / ch)); j++)
        for (let i = Math.max(0, Math.floor((b.left - box.left - 8) / cw)); i <= Math.min(cols - 1, Math.floor((b.right - box.left + 8) / cw)); i++) skip[j * cols + i] = 1; });
    edge = curve && Array.from({ length: cols }, (_, i) => curve((i + .5) * cw + box.left) - box.top);
  };
  const draw = (now, dt) => {
    if (!W || !H) return; const t = now / 1000, sw = Math.ceil(cw * dpr), sh = Math.ceil(ch * dpr), fade = Math.exp(-dt / 700);
    ripples = ripples.filter(r => now - r.t < 2200); ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const k = j * cols + i; let h = heat[k] *= fade; if (skip[k]) continue;
      const warp = Math.sin(i * .045 + t * .35) * 2.2, v = (Math.sin(i * .085 - t * .7 + warp) + Math.sin(j * .17 + t * .5 + warp) + Math.sin((i + j * 1.6) * .06 - t * .9)) / 6 + .5;
      const x = (i + .5) * cw, y = (j + .5) * ch; let d, a;
      if (edge) { const depth = y - edge[i]; if (depth > 6) { d = v * .75 + .35 * Math.exp(-depth / 60); a = .16 + d * .4; } else { d = depth > -6 ? 0 : (v - .72) * 1.4; a = .24; } }
      else { d = (v - .3) * 1.1; a = .08 + d * .22; }
      for (const r of ripples) { const age = (now - r.t) / 2200, gap = Math.abs(Math.hypot(x - r.x, y - r.y) - age * 420); if (gap < 26) h = Math.max(h, (1 - gap / 26) * (1 - age)); }
      if (h > .08) { const g = (i * 7 + j * 13 + Math.floor(t * 9)) % DIGITS.length; ctx.globalAlpha = Math.min(.95, h); ctx.drawImage(hot, g * sw, 0, sw, sh, i * cw * dpr, j * ch * dpr, sw, sh); continue; }
      if (d <= .04) continue; const g = Math.min(RAMP.length - 1, Math.floor(d * RAMP.length));
      ctx.globalAlpha = Math.min(.6, a * strength); ctx.drawImage(cool, g * sw, 0, sw, sh, i * cw * dpr, j * ch * dpr, sw, sh);
    }
  };
  let px, py;
  const stir = e => { // fill the gap between pointer events so the trail stays continuous
    const b = host.getBoundingClientRect(), x = (e.clientX - b.left) / cw, y = (e.clientY - b.top) / ch; if (px === undefined) { px = x; py = y; }
    const n = Math.max(1, Math.ceil(Math.hypot(x - px, y - py)));
    for (let s = 1; s <= n; s++) { const cx = px + (x - px) * s / n, cy = py + (y - py) * s / n;
      for (let j = Math.floor(cy - 3); j <= cy + 3; j++) for (let i = Math.floor(cx - 5); i <= cx + 5; i++) if (i >= 0 && j >= 0 && i < cols && j < rows) { const q = 1 - Math.hypot((i - cx) / 5, (j - cy) / 3); if (q > 0) heat[j * cols + i] = Math.max(heat[j * cols + i], q); } }
    px = x; py = y; };
  host.addEventListener('pointermove', stir); host.addEventListener('pointerleave', () => { px = undefined; });
  layout();
  return { host, draw, layout, ripple: (x, y) => { const b = host.getBoundingClientRect(); ripples.push({ x: x - b.left, y: y - b.top, t: performance.now() }); } };
};
