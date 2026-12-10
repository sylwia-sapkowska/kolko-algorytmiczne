// Two pointers step by step on a sorted array: one cell per element, pointers l and r drawn above the cells.
// The steps follow the code on the slides exactly.
//
// config: {
//   mode: 'twosum'      'twosum': l from the left, r from the right, looking for a[l] + a[r] == target
//                       'bierki': caterpillar, window [l, r] with a[l] + a[l+1] > a[r], r goes right, l follows
//                       'gasienica': longest window with sum <= target (positive numbers), drawn as a crawling caterpillar
//   array: [7,9,12,18,21,30,35,44]   must already be sorted
//   target: 39          twosum: the pair sum; gasienica: the bound S
//   width: 560, height: 190
//   step: 0             step shown in the default state (-1: the end)
// }
// Colours: blue = l, pink = r, amber = the current window (bierki) or the pair found (twosum),
// dimmed = elements already ruled out (twosum), green = the best window so far (bierki).
// Default (and print) state: the frame after `step` steps.
import { C, h, isPrint } from './util.js';

// Every frame: { l, r, note, found, best: [l, r] | null, out: Set of ruled-out indices }
function trace(mode, a, target) {
  const n = a.length, frames = [];
  if (mode === 'twosum') {
    let l = 0, r = n - 1;
    const out = () => a.map((_, i) => i < l || i > r);
    frames.push({ l, r, out: out(), note: 'start: l = 0, r = n − 1' });
    while (l < r) {
      const s = a[l] + a[r];
      if (s === target) {
        frames.push({ l, r, out: out(), found: true, note: `${a[l]} + ${a[r]} = ${s} = S: znalezione` });
        return frames;
      }
      if (s < target) {
        frames.push({ l, r, out: out(), note: `${a[l]} + ${a[r]} = ${s} < ${target}: nawet z największą pozostałą ceną za mało, a[l] odpada, l++` });
        l++;
      } else {
        frames.push({ l, r, out: out(), note: `${a[l]} + ${a[r]} = ${s} > ${target}: nawet z najmniejszą pozostałą ceną za dużo, a[r] odpada, r−−` });
        r--;
      }
      frames.push({ l, r, out: out(), note: `teraz l = ${l}, r = ${r}` });
    }
    frames.push({ l, r, out: out(), note: 'l = r: takiej pary nie ma' });
    return frames;
  }
  if (mode === 'gasienica') {
    let l = 0, sum = 0, best = null, bestLen = 0;
    const S = target;
    frames.push({ l, r: null, sum, best, note: `start: S = ${S}, gąsienica jeszcze nie weszła na tablicę` });
    for (let r = 0; r < n; r++) {
      sum += a[r];
      frames.push({ l, r, sum, best, bad: sum > S, note: `głowa wchodzi na a[${r}] = ${a[r]}: suma ${sum} ${sum > S ? `> ${S}, za dużo` : `≤ ${S}`}` });
      while (sum > S) {
        sum -= a[l]; l++;
        frames.push({ l, r, sum, best, bad: sum > S, note: `ogon schodzi z a[${l - 1}] = ${a[l - 1]}: suma ${sum} ${sum > S ? `> ${S}, dalej za dużo` : `≤ ${S}`}` });
      }
      const len = r - l + 1, f = frames[frames.length - 1];
      if (len > bestLen) { bestLen = len; best = [l, r]; }
      f.best = best;
      f.note += ` · [${l}, ${r}] ma ${len} el. · najdłuższy: ${bestLen}`;
    }
    frames[frames.length - 1].note += ' · koniec';
    return frames;
  }
  // bierki
  let l = 0, best = null, bestLen = 0;
  frames.push({ l, r: null, best, note: 'start: l = 0' });
  for (let r = 2; r < n; r++) {
    while (a[l] + a[l + 1] <= a[r]) {
      frames.push({ l, r, best, bad: true, note: `r = ${r}: ${a[l]} + ${a[l + 1]} = ${a[l] + a[l + 1]} ≤ ${a[r]}, z tych bierek nie będzie trójkąta, l++` });
      l++;
    }
    const len = r - l + 1;
    if (len > bestLen) { bestLen = len; best = [l, r]; }
    frames.push({ l, r, best, note: `r = ${r}: ${a[l]} + ${a[l + 1]} = ${a[l] + a[l + 1]} > ${a[r]}, przedział ma ${len} bierek · najdłuższy: ${bestLen}` });
  }
  frames[frames.length - 1].note += ' · koniec';
  return frames;
}

export function mount(el, cfg) {
  const W = cfg.width || 560, H = cfg.height || 190, mode = cfg.mode || 'twosum';
  const a = cfg.array || [7, 9, 12, 18, 21, 30, 35, 44], target = cfg.target ?? 39;
  const frames = trace(mode, a, target);
  const start = cfg.step ?? 0;
  let k = start < 0 ? frames.length - 1 : Math.min(start, frames.length - 1), timer = null;
  // gasienica: the drawn caterpillar slides smoothly between frames (lf, rf: its current tail and head)
  let lf = frames[k].l, rf = frames[k].r ?? frames[k].l - 1, anim = null;

  const canvas = h('canvas', { width: W, height: H });
  const g = canvas.getContext('2d');
  const note = h('span', { class: 'readout' });

  function caterpillar(X, cw, slot, y) {
    if (rf < lf - 0.01) return;
    // two body segments per cell, so the body is one continuous chain
    const cx = i => X(i) + cw / 2, rad = Math.min(slot * 0.34, 16);
    const segs = Math.max(1, Math.round(2 * (rf - lf)) + 1), x0 = cx(lf), x1 = cx(rf);
    const sx = i => (segs === 1 ? x1 : x0 + (x1 - x0) * i / (segs - 1));
    const sy = i => y + (i % 2 ? -3 : 3);
    // legs, then body from tail to head
    g.strokeStyle = '#17914a'; g.lineWidth = 2;
    for (let i = 0; i < segs; i++) {
      g.beginPath(); g.moveTo(sx(i) - 6, sy(i) + rad - 4); g.lineTo(sx(i) - 9, sy(i) + rad + 5);
      g.moveTo(sx(i) + 6, sy(i) + rad - 4); g.lineTo(sx(i) + 9, sy(i) + rad + 5); g.stroke();
    }
    for (let i = 0; i < segs; i++) {
      const head = i === segs - 1, rr = head ? rad * 1.08 : i === 0 && segs > 1 ? rad * 0.82 : rad;
      g.fillStyle = head ? '#7be0a3' : C.green; g.strokeStyle = '#17914a'; g.lineWidth = 2;
      g.beginPath(); g.arc(sx(i), sy(i), rr, 0, 2 * Math.PI); g.fill(); g.stroke();
    }
    // head: antennae and eyes
    const hx = sx(segs - 1), hy = sy(segs - 1), hr = rad * 1.08;
    g.strokeStyle = '#17914a'; g.lineWidth = 2;
    for (const d of [-1, 1]) {
      g.beginPath(); g.moveTo(hx + d * 5, hy - hr + 2); g.lineTo(hx + d * 10, hy - hr - 9); g.stroke();
      g.fillStyle = C.accent; g.beginPath(); g.arc(hx + d * 10, hy - hr - 10, 3, 0, 2 * Math.PI); g.fill();
    }
    for (const d of [-1, 1]) {
      g.fillStyle = '#ffffff'; g.beginPath(); g.arc(hx + 4 + d * 6, hy - 3, 5, 0, 2 * Math.PI); g.fill();
      g.fillStyle = '#000000'; g.beginPath(); g.arc(hx + 6 + d * 6, hy - 3, 2.4, 0, 2 * Math.PI); g.fill();
    }
  }

  function draw() {
    const f = frames[k], n = a.length;
    g.fillStyle = C.bg2; g.fillRect(0, 0, W, H);
    const slot = (W - 30) / n, cw = Math.min(slot * 0.86, 62), top = mode === 'gasienica' ? 92 : 78, ch = 52;
    const X = i => 15 + i * slot + (slot - cw) / 2;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    // window / best range under the cells
    const band = (rng, col, y) => {
      if (!rng) return;
      g.strokeStyle = col; g.lineWidth = 3;
      g.beginPath(); g.moveTo(X(rng[0]), y - 6); g.lineTo(X(rng[0]), y); g.lineTo(X(rng[1]) + cw, y); g.lineTo(X(rng[1]) + cw, y - 6); g.stroke();
    };
    for (let i = 0; i < n; i++) {
      let stroke = C.line, fill = C.bg3, txt = C.fg;
      if (mode === 'twosum' && f.out[i]) { txt = '#72688a'; fill = C.bg2; }
      if (mode === 'bierki' && f.r != null && i >= f.l && i <= f.r) stroke = f.bad && i !== f.l && i !== f.l + 1 && i !== f.r ? C.line : C.accent;
      if (mode === 'twosum' && f.found && (i === f.l || i === f.r)) { stroke = C.accent; txt = C.accent; }
      if (mode === 'gasienica' && f.r != null && i >= f.l && i <= f.r) stroke = f.bad ? C.red : C.accent;
      g.fillStyle = fill; g.strokeStyle = stroke; g.lineWidth = 2;
      g.beginPath(); g.roundRect(X(i), top, cw, ch, 6); g.fill(); g.stroke();
      g.fillStyle = txt; g.font = '600 20px Inter, Arial';
      g.fillText(a[i], X(i) + cw / 2, top + ch / 2 + 1);
      g.fillStyle = C.dim; g.font = '13px Inter, Arial';
      g.fillText(i, X(i) + cw / 2, top + ch + 14);
    }
    if (mode === 'gasienica') {
      caterpillar(X, cw, slot, top + ch + 46);
      band(f.best, C.green, H - 8);
      // sum readout in the top-left corner, above the pointer labels
      g.textAlign = 'left'; g.fillStyle = f.bad ? C.red : C.fg; g.font = '600 16px Inter, Arial';
      g.fillText(`suma = ${f.sum}${f.bad ? ` > ${target}` : ` ≤ ${target}`}`, 14, 16);
      g.textAlign = 'center';
    }
    if (mode === 'bierki') {
      if (f.r != null && !f.bad) band([f.l, f.r], C.accent, top + ch + 30);
      band(f.best, C.green, top + ch + 44);
    }
    // pointers
    const ptr = (i, label, col, dy) => {
      if (i == null) return;
      const x = X(i) + cw / 2;
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, top - 34 + dy); g.lineTo(x, top - 8); g.stroke();
      g.beginPath(); g.moveTo(x - 6, top - 14); g.lineTo(x, top - 4); g.lineTo(x + 6, top - 14); g.closePath(); g.fill();
      g.font = 'italic 600 18px Inter, Arial';
      g.fillText(label, x, top - 46 + dy);
    };
    const same = f.l === f.r;
    ptr(f.l, 'l', C.blue, same ? -18 : 0);
    ptr(f.r, 'r', C.purple, 0);
    g.strokeStyle = '#5f5671'; g.lineWidth = 2; g.strokeRect(1, 1, W - 2, H - 2);
    note.textContent = `krok ${k}/${frames.length - 1} · ${f.note}`;
  }

  // move to frame j; in gasienica mode slide the caterpillar there
  function go(j) {
    k = j;
    const tl = frames[k].l, tr = frames[k].r ?? frames[k].l - 1;
    if (mode !== 'gasienica' || isPrint()) { lf = tl; rf = tr; draw(); return; }
    const fl = lf, fr = rf, t0 = performance.now(), T = 380;
    if (anim) cancelAnimationFrame(anim);
    const tick = now => {
      const t = Math.min(1, (now - t0) / T), e = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
      lf = fl + (tl - fl) * e; rf = fr + (tr - fr) * e; draw();
      anim = t < 1 ? requestAnimationFrame(tick) : null;
    };
    anim = requestAnimationFrame(tick);
  }

  function stop() { if (timer) { clearInterval(timer); timer = null; playBtn.textContent = '▶ odtwarzaj'; } }
  function step() { if (k < frames.length - 1) go(k + 1); else stop(); }
  const playBtn = h('button', {
    onclick: () => {
      if (timer) { stop(); return; }
      if (k >= frames.length - 1) go(0);
      playBtn.textContent = '⏸ pauza';
      timer = setInterval(step, 900);
    },
  }, '▶ odtwarzaj');

  el.classList.add('widget');
  el.append(canvas,
    h('div', { class: 'wctl interactive-only' },
      h('button', { onclick: () => { stop(); if (k > 0) go(k - 1); } }, 'wstecz'),
      h('button', { onclick: () => { stop(); step(); } }, 'krok'),
      playBtn,
      h('button', { onclick: () => { stop(); go(0); } }, 'od nowa')),
    h('div', { class: 'wctl', style: `width:${W}px; min-height:2.9em; align-items:flex-start` }, note));
  draw();
  if (isPrint()) stop();
}
