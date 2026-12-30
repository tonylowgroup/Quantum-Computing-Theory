// Equations: each .tex element carries its TeX source in data-tex.
for (const el of document.querySelectorAll('.tex')) {
  try { katex.render('\\displaystyle ' + el.dataset.tex, el, { throwOnError: false }); }
  catch { el.textContent = el.dataset.tex; }
}

// The picture at the top: a phase, read by a machine with three qubits for the answer (lecture 16).
//
// Eight paths, k = 0 to 7, lead to each answer y = 0 to 7. With the phase phi, in turns, the amplitude of y is
//     a(y) = sum over k of (1/8) exp(2 pi i k (phi - y/8)),
// and the chance to read y is |a(y)|^2. Each small arrow is one term of this sum, drawn head to tail.
// Answer y stands at y/8 of a turn around the clock, and its chain starts straight outwards there.
{
  const N = 8, TAU = 2 * Math.PI;
  const canvas = document.getElementById('clock'), g = canvas.getContext('2d');
  const turnBtn = document.getElementById('turn'), halfBtn = document.getElementById('half'), read = document.getElementById('read');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const AMBER = '#ffb347', WHITE = '#f4f4f4', PINK = '#ff8ac8', SOFT = '#b9bdc6', BG = '#191a1d';
  // The phase now and where it goes, both counted in eighths of a turn and never wrapped, so that it turns the short way.
  let phase = 3, goal = 3, from = 3, clock = 1, half = false, dragging = false;
  let W = 0, H = 0, cx = 0, cy = 0, hub = 60, len = 200, visible = true, raf = 0, last = 0, idle = 0;

  const bits = y => y.toString(2).padStart(3, '0');
  const wrap = x => ((x % N) + N) % N;
  const chance = (p, y) => {
    let re = 0, im = 0;
    for (let k = 0; k < N; k++) { const a = TAU * k * (p - y) / N; re += Math.cos(a) / N; im += Math.sin(a) / N; }
    return re * re + im * im;
  };

  const arrow = (x0, y0, x1, y1, width, head, colour) => {
    const a = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0), h = Math.min(head, d * .5);
    g.strokeStyle = g.fillStyle = colour; g.lineWidth = width; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - h * .8 * Math.cos(a), y1 - h * .8 * Math.sin(a)); g.stroke();
    g.save(); g.translate(x1, y1); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.lineTo(-h, -h * .5); g.lineTo(-h, h * .5); g.fill(); g.restore();
  };

  const draw = () => {
    g.clearRect(0, 0, W, H);
    const s = len / N, small = hub < 75;
    // the clock face, with the eight answers in it
    g.fillStyle = '#23252a'; g.beginPath(); g.arc(cx, cy, hub, 0, TAU); g.fill();
    g.font = `750 ${small ? 14 : 16}px "Nunito Sans", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let y = 0; y < N; y++) {
      const out = TAU * y / N - TAU / 4;                      // direction of this answer, clockwise from the top
      const ux = Math.cos(out), uy = Math.sin(out);
      const x0 = cx + ux * (hub + 10), y0 = cy + uy * (hub + 10);
      const pts = [[x0, y0]];
      for (let k = 0; k < N; k++) {
        const a = out + TAU * k * (phase - y) / N, [px, py] = pts[k];
        pts.push([px + s * Math.cos(a), py + s * Math.sin(a)]);
      }
      const [xe, ye] = pts[N], sum = Math.hypot(xe - x0, ye - y0), p = chance(phase, y);
      // the sum of the eight, in white, under them
      const tip = 10 * p / (sum || 1);                       // a little longer, so that its point shows under a straight chain
      if (sum > 6) arrow(x0, y0, xe + (xe - x0) * tip, ye + (ye - y0) * tip, Math.min(small ? 8 : 12, sum * .3), Math.min(small ? 20 : 30, sum * .5), WHITE);
      for (let k = 0; k < N; k++) arrow(...pts[k], ...pts[k + 1], small ? 2 : 3, small ? 7 : 11, p > .9 ? '#a85f00' : AMBER);
      if (sum <= 6) {                                         // nothing is left: an open ring, as in the videos
        g.fillStyle = BG; g.strokeStyle = WHITE; g.lineWidth = 2.2;
        g.beginPath(); g.arc(x0, y0, small ? 4.5 : 6, 0, TAU); g.fill(); g.stroke();
      }
      const mid = hub - (small ? 17 : 22);
      g.fillStyle = p > .3 ? WHITE : SOFT; g.fillText(bits(y), cx + ux * mid, cy + uy * mid);
      if (p >= .1) {                                           // at the tip: the chance, and the answer where there is room
        const d = small ? 26 : 36, tx = xe + (xe - x0) / sum * d, ty = ye + (ye - y0) / sum * d;
        g.fillStyle = WHITE; g.fillText(Math.round(100 * p) + '%', tx, ty + (small ? 0 : 10)); if (!small) g.fillText(bits(y), tx, ty - 9);
      }
    }
    // the phase: a pink hand
    const a = TAU * phase / N - TAU / 4;
    const reach = hub - (small ? 34 : 44);
    arrow(cx, cy, cx + Math.cos(a) * reach, cy + Math.sin(a) * reach, small ? 4 : 5, small ? 14 : 18, PINK);
    g.fillStyle = PINK; g.beginPath(); g.arc(cx, cy, small ? 5 : 6, 0, TAU); g.fill();
  };

  let said = '';
  const say = () => {
    const turns = wrap(phase) / N, all = [...Array(N).keys()].map(y => [chance(phase, y), y]).sort((a, b) => b[0] - a[0]);
    const [[p1, y1], [p2, y2]] = all, pc = p => Math.round(100 * p) + '%';
    const now = turns >= .99995 ? 0 : turns, settled = clock >= 1 && !dragging;
    const t = `Phase ${settled ? +now.toFixed(4) : now.toFixed(3)} of a turn: ` + (p1 > .995 ? `you read ${bits(y1)} every time.`
      : pc(p1) === pc(p2) ? `you read ${bits(Math.min(y1, y2))} or ${bits(Math.max(y1, y2))}, ${pc(p1)} each.`
      : `${bits(y1)} in ${pc(p1)} of the runs, ${bits(y2)} in ${pc(p2)}.`);
    if (t !== said) read.textContent = said = t;
  };

  const size = () => {
    const r = canvas.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), wide = innerWidth > 820;
    W = r.width; H = r.height; canvas.width = W * k; canvas.height = H * k; g.setTransform(k, 0, 0, k, 0, 0);
    // On a wide screen the clock stands to the right of the text, on a narrow one it has the canvas to itself.
    const room = Math.min(H / 2 - (wide ? 12 : 2), W * (wide ? .25 : .49));
    cx = W * (wide ? .74 : .5); cy = H / 2;
    hub = Math.max(room * .26, 58); len = room - hub - 10 - (hub < 75 ? 40 : 54);
    draw(); say();
  };

  const move = to => { from = phase; goal = to; clock = 0; idle = 0; };
  const frame = now => {
    raf = 0;
    const dt = Math.min(.05, (now - last) / 1000); last = now; idle += dt;
    if (dragging) phase += (goal - phase) * Math.min(1, dt * 14);
    else if (clock < 1) {
      clock = still.matches ? 1 : Math.min(1, clock + dt / 2.2);
      const u = clock * clock * (3 - 2 * clock);
      phase = clock === 1 ? goal : from + (goal - from) * u;
    } else if (!still.matches && !half && idle > 5) move(Math.round(phase) + 1);   // left alone, it goes on by itself
    draw(); say(); run();
  };
  const run = () => {
    if (raf || !visible) return;
    if (clock >= 1 && !dragging && (still.matches || half)) return;                // nothing moves: stop drawing
    raf = requestAnimationFrame(frame);
  };
  const wake = () => { idle = 0; if (!raf) { last = performance.now(); run(); } };

  const setHalf = on => { half = on; halfBtn.setAttribute('aria-pressed', on); };
  turnBtn.addEventListener('click', () => { setHalf(false); move(Math.floor(goal + 1e-6) + 1); wake(); });
  halfBtn.addEventListener('click', () => { setHalf(!half); move(half ? Math.floor(goal + 1e-6) + .5 : Math.floor(goal + 1e-6) + 1); wake(); });

  const at = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left - cx, e.clientY - r.top - cy]; };
  const near = e => Math.hypot(...at(e)) < Math.max(hub + 12, 44);
  const point = e => {                                                              // the short way round to the pointer
    const [x, y] = at(e), to = (Math.atan2(y, x) + TAU / 4) / TAU * N;
    goal = phase + (wrap(to - phase + N / 2) - N / 2);
  };
  canvas.addEventListener('pointerdown', e => {
    if (!near(e)) return;
    dragging = true; setHalf(false); clock = 1; point(e); canvas.setPointerCapture(e.pointerId); wake();
  });
  canvas.addEventListener('pointermove', e => {
    canvas.style.cursor = dragging ? 'grabbing' : near(e) ? 'grab' : '';
    if (dragging) point(e);
  });
  for (const x of ['pointerup', 'pointercancel']) canvas.addEventListener(x, () => { if (dragging) { dragging = false; goal = phase; clock = 1; idle = -4; } });
  // On touch screens, a finger that starts on the clock turns the hand; anywhere else it scrolls the page.
  canvas.addEventListener('touchstart', e => { if (near(e.touches[0])) e.preventDefault(); }, { passive: false });

  const resized = new ResizeObserver(size); resized.observe(canvas);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); run(); } }); seen.observe(canvas);
  document.fonts?.ready.then(draw);
}
