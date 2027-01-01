/* القصة: 1500 نقطة تعيد ترتيب نفسها مع التمرير. كل شكل مرسوم بالكود ثم يُحوَّل إلى نقاط. */
window.startStory = function (root, lang, specs, pal) {
  const N = 1500, cv = root.querySelector('canvas'), g = cv.getContext('2d');
  const steps = [...root.querySelectorAll('.step')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rtl = lang === 'ar';
  const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * k + parseInt(b.slice(i, i + 2), 16) * (1 - k)).toString(16).padStart(2, '0')).join('');
  /* ألوان النقاط: 0 أساسي، 1 مميز، 6 خافت. صفحات المشاريع تستخدم ألوان المشروع */
  const COL = pal ? [pal.ink, pal.hi, pal.hi, pal.hi, pal.hi, pal.hi, mix(pal.ink, pal.bg, .34)] : ['#eeddc7', '#d6a04e', '#a78be8', '#5fb0ee', '#f4905f', '#b9cc86', '#6f5a44'];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* يرسم الشكل على لوحة مخفية 400×400 ثم يأخذ منه شبكة نقاط */
  function sample(draw) {
    const S = 400, c = document.createElement('canvas'); c.width = c.height = S;
    const x = c.getContext('2d', { willReadFrequently: true });
    const ink = i => { x.fillStyle = x.strokeStyle = `rgb(${i * 30 + 15},0,0)`; };
    x.lineCap = x.lineJoin = 'round'; draw(x, ink);
    const px = x.getImageData(0, 0, S, S).data; let out = [];
    for (let s = 3; s < 24; s += .1) {
      const p = []; let r = 0;
      for (let b = s / 2; b < S; b += s * .866, r++) for (let a = (r % 2) * s / 2; a < S; a += s) {
        const k = ((b | 0) * S + (a | 0)) * 4;
        if (px[k + 3] > 200) p.push([(a - 200) / 200, (b - 200) / 200, Math.min(6, px[k] / 30 | 0)]);
      }
      if (p.length <= N) { out = p; break; }
    }
    return fill(out);
  }
  function fill(p) {
    p = p.slice(); const n = p.length;
    while (p.length < N) { const q = p[rnd() * n | 0]; p.push([q[0], q[1], q[2]]); }
    for (let i = N - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [p[i], p[j]] = [p[j], p[i]]; }
    return p;
  }
  const box = (x, a, b, w, h, r = 8) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
  const disc = (x, a, b, r) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
  const poly = (x, p) => { x.beginPath(); p.forEach(q => x.lineTo(q[0], q[1])); x.closePath(); x.fill(); };
  const erase = (x, f) => { x.globalCompositeOperation = 'destination-out'; f(); x.globalCompositeOperation = 'source-over'; };
  const tx = o => typeof o === 'string' ? o : o[lang];
  /* أعمدة: [القيمة، الاسم، النص] */
  function geo(o) { const n = o.bars.length, w = n === 2 ? 130 : n === 3 ? 100 : 60, gap = n === 2 ? 70 : n === 3 ? 30 : 20, all = n * w + (n - 1) * gap, max = o.max || Math.max(...o.bars.map(b => b[0])); return o.bars.map((b, i) => ({ x: 200 - all / 2 + i * (w + gap), w, h: Math.max(8, b[0] / max * (o.flat ? 190 : 325)), name: tx(b[1]), txt: tx(b[2]), c: o.flat || !i ? 1 : 0 })); }
  const bars = o => sample((x, ink) => geo(o).forEach(b => { ink(b.c); x.fillRect(b.x, 378 - b.h, b.w, b.h); }));
  /* عدد مميز من مجموع */
  const grid = ([n, k]) => sample((x, ink) => { const c = n > 50 ? 10 : n === 5 ? 3 : n > 12 ? 5 : 4, rows = Math.ceil(n / c), s = Math.min(400 / c, 400 / rows), oy = (400 - rows * s) / 2; for (let i = 0; i < n; i++) { const r = i / c | 0, inRow = Math.min(c, n - r * c), ox = (400 - inRow * s) / 2; ink(i < k ? 1 : n > 50 ? 6 : 0); disc(x, ox + (i % c + .5) * s, oy + (r + .5) * s, s * .39); } });

  const SHAPES = {
    logo: () => fill(window.LOGO),
    health: () => sample((x, ink) => { ink(5); disc(x, 200, 200, 185); ink(0); box(x, 105, 90, 58, 220, 6); box(x, 237, 90, 58, 220, 6); box(x, 105, 172, 190, 56, 6); }),
    bell: () => sample((x, ink) => { for (let i = 0; i < 17; i++) { const u = (i - 8) / 3.1, h = 330 * Math.exp(-u * u / 2); ink(Math.abs(i - 8) < 3 ? 1 : 0); x.fillRect(12 + i * 22.3, 370 - h, 15, h); } }),
    star: () => sample((x, ink) => {
      ink(1); x.lineWidth = 12; const T = [[75, 75], [325, 75], [75, 325], [325, 325]];
      T.forEach(p => { x.beginPath(); x.moveTo(200, 200); x.lineTo(...p); x.stroke(); });
      T.forEach(p => { ink(3); box(x, p[0] - 62, p[1] - 52, 124, 28, 4); ink(0); for (let i = 0; i < 3; i++) x.fillRect(p[0] - 62, p[1] - 14 + i * 24, 124, 14); });
      x.clearRect(144, 128, 112, 144); ink(1); box(x, 152, 136, 96, 128, 6);
    }),
    bag: () => sample((x, ink) => { ink(0); x.lineWidth = 22; x.beginPath(); x.roundRect(140, 40, 120, 90, 24); x.stroke(); box(x, 30, 110, 340, 230, 34); erase(x, () => { x.fillRect(95, 110, 12, 230); x.fillRect(293, 110, 12, 230); }); ink(1); disc(x, 200, 225, 52); erase(x, () => { x.lineWidth = 14; x.beginPath(); x.arc(200, 212, 17, Math.PI, .6); x.lineTo(200, 240); x.stroke(); disc(x, 200, 256, 7); }); ink(6); box(x, 60, 348, 50, 24, 8); box(x, 290, 348, 50, 24, 8); }),
    phone: () => sample((x, ink) => { ink(0); box(x, 105, 8, 190, 384, 34); erase(x, () => box(x, 121, 42, 158, 306, 8)); ink(1); box(x, 139, 66, 122, 104, 12); erase(x, () => disc(x, 200, 118, 30)); ink(1); disc(x, 200, 118, 16); ink(6); x.fillRect(139, 190, 122, 20); x.fillRect(165, 224, 96, 20); x.fillRect(139, 258, 122, 20); ink(1); box(x, 150, 300, 100, 32, 14); }),
    match: () => sample((x, ink) => { ink(0); disc(x, 135, 200, 128); ink(6); disc(x, 265, 200, 128); x.save(); x.beginPath(); x.arc(135, 200, 128, 0, 7); x.clip(); ink(1); disc(x, 265, 200, 128); x.restore(); erase(x, () => { x.lineWidth = 7; [135, 265].forEach(a => { x.beginPath(); x.arc(a, 200, 128, 0, 7); x.stroke(); }); }); }),
    bottle: () => sample((x, ink) => { ink(1); box(x, 168, 8, 64, 34, 8); ink(0); x.beginPath(); x.moveTo(176, 52); x.lineTo(224, 52); x.lineTo(224, 105); x.quadraticCurveTo(284, 140, 284, 200); x.lineTo(284, 365); x.quadraticCurveTo(284, 392, 258, 392); x.lineTo(142, 392); x.quadraticCurveTo(116, 392, 116, 365); x.lineTo(116, 200); x.quadraticCurveTo(116, 140, 176, 105); x.fill(); ink(6); x.clearRect(110, 205, 180, 104); x.fillRect(116, 213, 168, 88); ink(1); x.lineWidth = 13; x.beginPath(); x.arc(200, 243, 15, Math.PI, .7); x.lineTo(200, 268); x.stroke(); disc(x, 200, 288, 7); }),
    pin: () => sample((x, ink) => { ink(6); x.beginPath(); x.ellipse(200, 362, 120, 28, 0, 0, 7); x.fill(); erase(x, () => { x.beginPath(); x.ellipse(200, 362, 58, 13, 0, 0, 7); x.fill(); }); ink(1); x.beginPath(); x.arc(200, 142, 130, Math.PI * .87, Math.PI * 2.13); x.quadraticCurveTo(290, 262, 200, 360); x.quadraticCurveTo(110, 262, 76, 192); x.fill(); erase(x, () => disc(x, 200, 142, 54)); ink(0); disc(x, 200, 142, 34); }),
    window: () => sample((x, ink) => { ink(0); box(x, 12, 50, 376, 300, 20); erase(x, () => x.fillRect(28, 102, 344, 232)); ink(1); [44, 72, 100].forEach(a => { erase(x, () => disc(x, a, 77, 11)); disc(x, a, 77, 8); }); ink(1); x.fillRect(44, 118, 150, 98); ink(6); x.fillRect(210, 118, 146, 24); x.fillRect(210, 154, 146, 24); x.fillRect(210, 190, 100, 24); ink(0); [60, 95, 45, 78, 88].forEach((h, i) => x.fillRect(44 + i * 30, 322 - h, 20, h)); ink(1); x.fillRect(210, 236, 146, 86); }),
    heart: () => sample((x, ink) => { ink(1); x.beginPath(); x.moveTo(200, 370); x.bezierCurveTo(-60, 200, 40, 20, 200, 115); x.bezierCurveTo(360, 20, 460, 200, 200, 370); x.fill(); erase(x, () => { x.lineWidth = 32; path(x); }); ink(0); x.lineWidth = 14; path(x); function path(x) { x.beginPath(); [[10, 215], [130, 215], [160, 155], [205, 285], [240, 190], [258, 215], [390, 215]].forEach(q => x.lineTo(...q)); x.stroke(); } }),
    door: () => sample((x, ink) => { ink(0); x.fillRect(165, 20, 215, 360); erase(x, () => x.fillRect(185, 42, 175, 338)); ink(6); poly(x, [[300, 42], [360, 42], [360, 380], [300, 350]]); ink(1); disc(x, 110, 120, 34); poly(x, [[84, 164], [140, 164], [158, 262], [112, 262]]); x.lineWidth = 24; [[[100, 176], [58, 218], [30, 196]], [[132, 176], [178, 226], [214, 206]], [[122, 255], [98, 316], [44, 338]], [[138, 255], [166, 312], [158, 376]]].forEach(l => { x.beginPath(); l.forEach(q => x.lineTo(...q)); x.stroke(); }); }),
    lens: () => sample((x, ink) => { ink(1); x.lineWidth = 50; x.beginPath(); x.moveTo(275, 275); x.lineTo(365, 365); x.stroke(); ink(0); disc(x, 165, 165, 155); erase(x, () => disc(x, 165, 165, 122)); ink(6); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { ink(i === 2 && j === 1 ? 1 : 6); x.fillRect(80 + j * 60, 92 + i * 39, 50, 26); } }),
    calendar: () => sample((x, ink) => { ink(1); box(x, 20, 45, 360, 85, 18); ink(0); box(x, 90, 15, 24, 60, 10); box(x, 286, 15, 24, 60, 10); for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { ink(i === 1 && j === 3 ? 1 : (i + j) % 4 ? 0 : 6); box(x, 22 + j * 73, 150 + i * 59, 62, 48, 6); } }),
    cloud: () => sample((x, ink) => { ink(0); disc(x, 130, 175, 82); disc(x, 225, 140, 108); disc(x, 312, 190, 70); box(x, 60, 180, 310, 82, 40); ink(1); [[130, 1], [270, 0]].forEach(([a, up]) => { const q = up ? 1 : -1, c = 326; erase(x, () => box(x, a - 42, 262, 84, 20, 1)); x.fillRect(a - 12, 285, 24, 90); poly(x, up ? [[a, 270], [a + 40, 318], [a - 40, 318]] : [[a, 390], [a + 40, 342], [a - 40, 342]]); }); }),
    lock: () => sample((x, ink) => { ink(0); x.lineWidth = 36; x.beginPath(); x.moveTo(115, 190); x.lineTo(115, 125); x.arc(200, 125, 85, Math.PI, 0); x.lineTo(285, 190); x.stroke(); ink(1); box(x, 55, 180, 290, 205, 30); erase(x, () => { disc(x, 200, 262, 28); x.fillRect(188, 270, 24, 64); }); }),
    dumbbell: () => sample((x, ink) => { ink(6); x.fillRect(110, 184, 180, 32); ink(1); box(x, 62, 80, 54, 240, 14); box(x, 284, 80, 54, 240, 14); ink(0); box(x, 8, 125, 46, 150, 12); box(x, 346, 125, 46, 150, 12); }),
    briefcase: () => sample((x, ink) => { ink(6); x.lineWidth = 24; x.beginPath(); x.roundRect(140, 55, 120, 90, 20); x.stroke(); ink(0); box(x, 15, 115, 370, 245, 28); erase(x, () => x.fillRect(10, 222, 380, 12)); ink(1); erase(x, () => box(x, 162, 196, 76, 66, 8)); box(x, 172, 206, 56, 46, 8); }),
    truck: () => sample((x, ink) => {
      ink(0); box(x, 8, 105, 250, 165, 8); ink(5); poly(x, [[268, 150], [335, 150], [388, 212], [388, 270], [268, 270]]);
      x.clearRect(290, 165, 42, 42); ink(6); x.fillRect(8, 274, 380, 12);
      [70, 125, 325].forEach(a => { x.globalCompositeOperation = 'destination-out'; disc(x, a, 285, 34); x.globalCompositeOperation = 'source-over'; ink(1); disc(x, a, 285, 27); });
      x.globalCompositeOperation = 'destination-out'; const z = [[150, 118], [98, 195], [132, 195], [116, 255], [172, 175], [138, 175]]; x.lineWidth = 14; poly(x, z); x.stroke(); x.globalCompositeOperation = 'source-over'; ink(1); poly(x, z);
    }),
    rings: () => {
      const C = document.createElement('canvas'); C.width = C.height = 100; const x = C.getContext('2d', { willReadFrequently: true });
      const q = (i, p) => { x.fillStyle = `rgb(${i * 30 + 15},0,0)`; poly(x, p); }; /* مكعب في المركز وحوله الطواف */
      q(0, [[50, 2], [92, 20], [50, 38], [8, 20]]); q(6, [[8, 25], [48, 42], [48, 98], [8, 79]]); q(6, [[92, 25], [52, 42], [52, 98], [92, 79]]); q(1, [[8, 36], [48, 53], [48, 62], [8, 45]]); q(1, [[92, 36], [52, 53], [52, 62], [92, 45]]);
      const D = x.getImageData(0, 0, 100, 100).data, cube = []; for (let b = 2; b < 100; b += 4.3) for (let a = 2; a < 100; a += 4.3) { const k = ((b | 0) * 100 + (a | 0)) * 4; if (D[k + 3] > 200) cube.push([(a - 50) * .0052, (b - 70) * .0056, Math.min(6, D[k] / 30 | 0)]); }
      const p = cube.slice(); let k = 0; const R = [.42, .52, .62, .72, .82, .93], tot = R.reduce((a, b) => a + b);
      R.forEach((r, i) => { const n = Math.round((N - cube.length) * r / tot); for (let j = 0; j < n; j++) p.push([0, 0, [0, 2, 3, 0, 4, 0][(i + (j % 7 ? 0 : 1)) % 6], r + (rnd() - .5) * .05, j / n * 6.2832 + rnd() * .03]); k += n; });
      while (p.length > N) p.pop(); while (p.length < N) p.push([0, 0, 0, .93, rnd() * 6.28]);
      for (let i = N - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [p[i], p[j]] = [p[j], p[i]]; }
      return p;
    },
    first: () => sample((x, ink) => {
      ink(1); poly(x, [[226, 20], [226, 300], [168, 300], [168, 98], [112, 128], [112, 74], [182, 20]]);
      ink(0); x.fillRect(95, 312, 210, 72); ink(6); x.fillRect(8, 342, 80, 42); x.fillRect(312, 356, 80, 28);
    }),
    cap: () => sample((x, ink) => {
      ink(0); poly(x, [[200, 70], [392, 155], [200, 240], [8, 155]]);
      x.globalCompositeOperation = 'destination-out'; x.lineWidth = 12; x.beginPath(); x.moveTo(80, 196); x.lineTo(200, 249); x.lineTo(320, 196); x.stroke(); x.globalCompositeOperation = 'source-over';
      ink(6); x.beginPath(); x.moveTo(90, 212); x.lineTo(200, 262); x.lineTo(310, 212); x.lineTo(310, 285); x.quadraticCurveTo(200, 345, 90, 285); x.fill();
      ink(1); x.lineWidth = 9; x.beginPath(); x.moveTo(200, 155); x.lineTo(356, 182); x.lineTo(356, 280); x.stroke(); poly(x, [[342, 280], [370, 280], [378, 335], [334, 335]]);
    })
  };
  const names = specs, sh = specs.map(o => typeof o === 'string' ? SHAPES[o]() : o.bars ? bars(o) : grid(o.grid));

  let W, H, cx, cy, sc, dot, phone;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    phone = W < 860; sc = phone ? Math.min(W * .4, H * .215) : Math.min(W * .235, H * .37);
    cx = phone ? W / 2 : (rtl ? W * .27 : W * .73); cy = phone ? H * .31 : H * .52; dot = Math.max(1.5, sc * .0135);
  }
  const P = Array.from({ length: N }, () => ({ x: rnd() * innerWidth, y: rnd() * innerHeight, c: 0, d: rnd(), k: .07 + rnd() * .09, a: rnd() * 6.28 }));
  const M = { x: -999, y: -999 };
  const ro = new ResizeObserver(() => { size(); if (calm) frame(0); }); size(); ro.observe(cv);
  const move = e => { const r = cv.getBoundingClientRect(); M.x = e.clientX - r.left; M.y = e.clientY - r.top; }, leave = () => { M.x = M.y = -999; };
  root.addEventListener('pointermove', move); root.addEventListener('pointerleave', leave); root.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') leave(); });

  /* موضع القارئ: عدد صحيح عند منتصف كل محطة */
  function where() {
    const mid = innerHeight / 2; let f = 0;
    for (let i = 0; i < steps.length; i++) { const r = steps[i].getBoundingClientRect(), c = r.top + r.height / 2; if (c <= mid) f = i; else { if (i) { const q = steps[i - 1].getBoundingClientRect(), pc = q.top + q.height / 2; f = i - 1 + Math.max(0, (mid - pc) / (c - pc)); } break; } }
    return f;
  }
  const at = (q, T) => q.length > 3 ? [Math.cos(q[4] - T * .32) * q[3], Math.sin(q[4] - T * .32) * q[3] * .46 + .1, q[2]] : q;
  const label = (s, x, y, a, f, c, al = 'center') => { g.globalAlpha = a; g.font = f; g.fillStyle = c; g.textAlign = al; g.fillText(s, x, y); };
  let run = false, cur = -1;
  function frame(ms) {
    const T = calm ? 0 : ms / 1000, f = where(), i = Math.min(Math.floor(f), sh.length - 1), j = Math.min(i + 1, sh.length - 1), fr = f - i, near = Math.round(f);
    if (near !== cur) { cur = near; root.dispatchEvent(new CustomEvent('step', { detail: near })); }
    g.clearRect(0, 0, W, H);
    const mixT = Math.min(1, Math.max(0, (fr - .28) / .44));
    for (let n = 0; n < N; n++) {
      const p = P[n], e = Math.min(1, Math.max(0, mixT * 1.6 - p.d * .6)), m = e * e * (3 - 2 * e);
      const A = at(sh[i][n], T), B = at(sh[j][n], T), w = Math.sin(m * Math.PI) * .22;
      let x = cx + sc * (A[0] + (B[0] - A[0]) * m + Math.cos(p.a) * w), y = cy + sc * (A[1] + (B[1] - A[1]) * m + Math.sin(p.a) * w);
      if (!calm) { const dx = x - M.x, dy = y - M.y, q = dx * dx + dy * dy, R = 90; if (q < R * R) { const l = Math.sqrt(q) || 1, z = (1 - l / R) * 42; x += dx / l * z; y += dy / l * z; } p.x += (x - p.x) * p.k * 1.6; p.y += (y - p.y) * p.k * 1.6; } else { p.x = x; p.y = y; }
      const s = m > .5 ? B : A; let al = 1;
      if (sh[m > .5 ? j : i][n].length > 3 && s[1] < .1 && Math.abs(s[0]) < .24 && s[1] > -.4) al = .0;
      g.globalAlpha = al; g.fillStyle = COL[s[2]]; g.beginPath(); g.arc(p.x, p.y, dot, 0, 6.3); g.fill();
    }
    const show = n => { const k = names.indexOf(n); return k < 0 ? 0 : Math.max(0, 1 - Math.abs(f - k) * 3.2); };
    let a = show('logo'); if (a) { g.letterSpacing = sc * .05 + 'px'; label('REMAS ALROUBIE', cx, cy - sc * .005, a, `400 ${sc * .135}px Alexandria,sans-serif`, COL[0]); g.letterSpacing = '0px'; }
    specs.forEach((o, k) => { if (!o.bars) return; const v = Math.max(0, 1 - Math.abs(f - k) * 3.2); if (!v) return; const q = geo(o), many = q.length > 3; q.forEach(b => { const x = cx + sc * ((b.x + b.w / 2 - 200) / 200); label(b.txt, x, cy + sc * (178 - b.h) / 200 - 10, v, `600 ${Math.max(many ? 12 : 14, sc * (many ? .065 : .085))}px Alexandria,sans-serif`, COL[b.c]); label(b.name, x, cy + sc * .89 + 24, v, `400 ${Math.max(many && phone ? 11 : 13, sc * .055)}px Alexandria,sans-serif`, COL[0]); }); });
    g.globalAlpha = 1; if (run) requestAnimationFrame(frame);
  }
  const io = new IntersectionObserver(([e]) => { const was = run; run = e.isIntersecting && !calm; if (run && !was) requestAnimationFrame(frame); }); io.observe(root);
  const onS = () => frame(0); if (calm) { addEventListener('scroll', onS, { passive: true }); frame(0); document.fonts?.ready.then(() => frame(0)); }
  return () => { run = false; io.disconnect(); ro.disconnect(); removeEventListener('scroll', onS); root.removeEventListener('pointermove', move); root.removeEventListener('pointerleave', leave); };
};
