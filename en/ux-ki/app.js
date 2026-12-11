(() => {
'use strict';

/* ================================================================
   English version of the UX & AI module (German original: ../../ux-ki/app.js).
   Page ids, anchors and stored answer codes are identical to the German version,
   so that the language switch lands on the same chapter and progress is shared.
   Free-text entries (prompt builder, documentation) are stored separately per language.
   ================================================================ */
const MEDIA = '../../ux-ki/media/';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const RM = matchMedia('(prefers-reduced-motion: reduce)');

// Same prefix as the German version: progress and answers are shared between languages
const store = {
  get(k, d) { try { const v = localStorage.getItem('ki1:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ki1:' + k, JSON.stringify(v)); } catch (e) { /* storage not available */ } }
};

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

/* ================================================================
   Navigation and page structure
   ================================================================ */
const ICONS = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  einleitung: 'M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z',
  modelle: 'M4 4h4v4H4zM10 4h4v4h-4zM16 4h4v4h-4zM4 10h4v4H4zM16 10h4v4h-4zM4 16h4v4H4zM10 16h4v4h-4zM16 16h4v4h-4zM10 10h4v4h-4z',
  prozess: 'M2 12l5-6 5 6-5 6zM12 12l5-6 5 6-5 6z',
  prompting: 'M4 5h16v10H9l-5 4zM8 9h8M8 12h5',
  regie: 'M3 7h4l2-3h6l2 3h4v12H3zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z',
  bewertung: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM14.5 14.5L20 20M7.5 10l2 2 3-3.5',
  bearbeitung: 'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3M17 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z',
  workflows: 'M3 5h6v5H3zM15 5h6v5h-6zM9 15h6v5H9zM9 7.5h6M6 10v3h6v2M18 10v3h-6',
  appdesign: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',
  recht: 'M12 3v18M5 21h14M4 7h16M7 7l-3 7h6zM17 7l-3 7h6z',
  'ue-frontier': 'M3 17l4-6 3 4 4-8 3 5 4-4M3 21h18',
  'ue-mare': 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  'ue-kamera': 'M3 7h4l2-3h6l2 3h4v12H3zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM18 3l3 3',
  'ue-fehler': 'M12 3l10 18H2zM12 10v5M12 18v.5',
  'ue-bearbeitung': 'M4 4h16v16H4zM4 15l5-5 4 4 3-3 4 4',
  'ue-doku': 'M9 3h6v3H9zM6 5H4v16h16V5h-2M8 11h8M8 15h8M8 19h5',
  'ue-briefing': 'M4 5h16M4 10h10M4 15h16M4 20h7M17 17l4 4M21 17l-4 4',
  'ue-veroeffentlichen': 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6zM8.5 12l2.5 2.5 4.5-5',
  quiz: 'M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6',
  literatur: 'M4 4h4v16H4zM10 4h4v16h-4zM16 5l3.5-1 3 15.5-3.5 1z',
  glossar: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h12M9 8h6M9 11h4'
};

const PAGES = [
  { id: 'home', t: 'Overview' },
  { id: 'einleitung', t: 'Introduction', sub: 'AI as a partner in design', group: 'Foundations' },
  { id: 'modelle', t: 'How image models work', sub: 'Diffusion, latent space, jagged frontier' },
  { id: 'prozess', t: 'AI in the UX process', sub: 'Double Diamond and mobile workflow' },
  { id: 'prompting', t: 'Prompting as briefing', sub: 'The (R)MARE(Z) principle' },
  { id: 'regie', t: 'Visual direction', sub: 'Photography and film in the prompt', group: 'Images' },
  { id: 'bewertung', t: 'Judging AI images', sub: 'Criteria and typical errors' },
  { id: 'bearbeitung', t: 'Generative image editing', sub: 'Inpainting, outpainting, relighting' },
  { id: 'workflows', t: 'Tools and workflows', sub: 'From briefing to asset', group: 'Practice' },
  { id: 'appdesign', t: 'AI screens and accessibility', sub: 'Prove, don’t claim' },
  { id: 'recht', t: 'Law, ethics, role', sub: 'Copyright, AI Act, C2PA' },
  { id: 'ue-frontier', t: 'Strong or weak?', sub: 'Assess the jagged frontier', group: 'Exercises', ex: 1 },
  { id: 'ue-mare', t: 'Take a prompt apart', sub: 'Assign sentences to MARE blocks', ex: 2 },
  { id: 'ue-kamera', t: 'Recognise camera language', sub: 'Six images, six instructions', ex: 3 },
  { id: 'ue-fehler', t: 'Find the image errors', sub: 'Check a real AI image', ex: 4 },
  { id: 'ue-bearbeitung', t: 'Which edit fits?', sub: 'Choose a technique or decline', ex: 5 },
  { id: 'ue-doku', t: 'AI image documentation', sub: 'For your own project', ex: 6 },
  { id: 'ue-briefing', t: 'Specification or briefing?', sub: 'Cutting a landing page prompt', ex: 7 },
  { id: 'ue-veroeffentlichen', t: 'May this be published?', sub: 'Three cases on law and data protection', ex: 8 },
  { id: 'quiz', t: 'Knowledge test', sub: '18 questions', group: 'Knowledge' },
  { id: 'literatur', t: 'Literature', sub: 'Sources and image credits' },
  { id: 'glossar', t: 'Index of terms', sub: 'Terms from A to Z' }
];
const EX_IDS = PAGES.filter((p) => p.ex).map((p) => p.id);
const pageById = (id) => PAGES.find((p) => p.id === id);
const CHAPTERS = PAGES.filter((p) => !p.ex && !['home', 'quiz', 'literatur', 'glossar'].includes(p.id));

function icon(id) { return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[id]}"/></svg>`; }

function renderNav() {
  let html = '';
  for (const p of PAGES) {
    if (p.group) html += `<div class="nav-label">${esc(p.group)}</div>`;
    html += `<a href="#${p.id}" data-nav="${p.id}">${icon(p.id)}<span>${esc(p.t)}</span>${p.ex ? '<span class="done-dot" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg><span class="visually-hidden">done</span></span>' : ''}</a>`;
  }
  $('#nav').innerHTML = html;
}

function renderTiles() {
  const mk = (p, num) => `<a class="ptile" href="#${p.id}" data-tile="${p.id}"><div class="art"><img class="bg" src="${MEDIA}tile-${p.id}.webp?v=2" alt="" loading="lazy">${p.ex ? '<span class="tag-ex">Exercise</span><span class="tag-done" hidden>Done</span>' : ''}<span class="chip-num" aria-hidden="true">${num}</span></div><div class="tile-body"><h3>${esc(p.t)}</h3><p>${esc(p.sub)}</p><span class="go">${p.ex ? 'Start exercise' : 'Open chapter'}</span></div></a>`;
  $('#tiles-theory').innerHTML = CHAPTERS.map((p, i) => mk(p, String(i + 1).padStart(2, '0'))).join('');
  $('#tiles-ex').innerHTML = PAGES.filter((p) => p.ex).map((p) => mk(p, 'E' + p.ex)).join('');
  $('#tiles-know').innerHTML = [['quiz', '?'], ['literatur', 'Lit'], ['glossar', 'A–Z']].map(([id, n]) => mk(pageById(id), n)).join('');
}

function renderPagers() {
  for (const el of $$('[data-pager]')) {
    const id = el.closest('.page').dataset.page;
    const i = PAGES.findIndex((p) => p.id === id);
    const prev = PAGES[i - 1], next = PAGES[i + 1];
    el.innerHTML = (prev ? `<a href="#${prev.id}"><span class="label">← Back</span><b>${esc(prev.t)}</b></a>` : '<span></span>') +
      (next ? `<a href="#${next.id}"><span class="label">Next →</span><b>${esc(next.t)}</b></a>` : '');
  }
}

const pageHooks = {};
const leaveHooks = [];
function show(id, focus = false) {
  if (!pageById(id)) return false;
  for (const f of leaveHooks) f(id);
  for (const p of $$('.page')) p.classList.toggle('active', p.dataset.page === id);
  for (const a of $$('[data-nav]')) {
    if (a.dataset.nav === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  $('#app').classList.remove('nav-open');
  $('#menu-btn').setAttribute('aria-expanded', 'false');
  window.scrollTo(0, 0);
  document.title = (id === 'home' ? '' : pageById(id).t + ' · ') + 'UX & AI Learning Module';
  // Move focus to the new heading on page change (WCAG 2.4.3)
  if (focus) { const h = $(`#p-${id} h1`); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
  if (pageHooks[id]) pageHooks[id]();
  store.set('last', id);
  return true;
}
function route(e) {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) { show('home', !!e); return; }
  if (show(id, !!e)) return;
  // Jump target inside a chapter, e.g. #bildnachweis
  const t = document.getElementById(id), pg = t && t.closest('.page');
  if (pg) { show(pg.dataset.page); t.setAttribute('tabindex', '-1'); requestAnimationFrame(() => { t.scrollIntoView({ block: 'start' }); t.focus({ preventScroll: true }); }); return; }
  if (!$('.page.active')) show('home');
}

/* ================================================================
   Progress
   ================================================================ */
const done = new Set(store.get('done', []));
function setDone(id, v) {
  if (v) done.add(id); else done.delete(id);
  store.set('done', [...done]);
  updateProgress();
}
function markDone(id) {
  if (!done.has(id)) { setDone(id, true); toast('Exercise saved as done'); if (window.LernTrack) window.LernTrack.event('ki-en-' + id); }
}
function updateProgress() {
  const n = EX_IDS.filter((id) => done.has(id)).length;
  const pct = (n / EX_IDS.length) * 100 + '%';
  $('#side-count').textContent = `${n}/${EX_IDS.length}`;
  $('#side-bar').style.width = pct;
  $('#home-bar').style.width = pct;
  $('#home-count').textContent = `${n} / ${EX_IDS.length} exercises`;
  for (const id of EX_IDS) {
    const dot = $(`[data-nav="${id}"] .done-dot`); if (dot) dot.hidden = !done.has(id);
    const tag = $(`[data-tile="${id}"] .tag-done`); if (tag) tag.hidden = !done.has(id);
  }
  for (const el of $$('.ex-done')) {
    const id = el.dataset.ex, d = done.has(id);
    el.innerHTML = `<span class="state${d ? ' is-done' : ''}">${d ? '✓ This exercise is done.' : 'Finished? Mark the exercise to save your progress.'}</span>
      <button class="btn ${d ? '' : 'btn-primary'}" type="button" data-toggle-done="${id}">${d ? 'Mark as open' : 'Mark as done'}</button>`;
  }
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-toggle-done]');
  if (!b) return;
  const id = b.dataset.toggleDone;
  setDone(id, !done.has(id));
  toast(done.has(id) ? 'Exercise saved as done' : 'Exercise open again');
  const nb = $(`[data-toggle-done="${id}"]`); if (nb) nb.focus();
});

/* Toggle buttons with aria-pressed (group of buttons) */
function pressGroup(root, btn) {
  for (const b of $$('button', root)) b.setAttribute('aria-pressed', String(b === btn));
}
function onGroup(root, fn) {
  root.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !root.contains(b)) return; pressGroup(root, b); fn(b); });
}
/* Build a tab bar from data: items = [{id, label}] */
function tabs(root, items, fn, start = 0) {
  root.innerHTML = items.map((it, i) => `<button type="button" data-id="${it.id}" aria-pressed="${i === start}">${esc(it.label)}</button>`).join('');
  onGroup(root, (b) => fn(items.find((it) => it.id === b.dataset.id)));
  fn(items[start]);
}

/* ================================================================
   Home: video with pause button (WCAG 2.2.2)
   ================================================================ */
function initHero() {
  const v = $('#hero-video'), b = $('#hero-video-btn');
  const setBtn = (playing) => {
    b.setAttribute('aria-pressed', String(playing));
    b.innerHTML = playing
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg><span>Pause video</span>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Play video</span>';
  };
  b.addEventListener('click', () => { if (v.paused) { v.play().catch(() => {}); setBtn(true); } else { v.pause(); setBtn(false); } store.set('video-off', v.paused); });
  v.addEventListener('pause', () => setBtn(false));
  v.addEventListener('play', () => setBtn(true));
  // Autoplay only without “reduced motion” and only on the home page
  pageHooks.home = () => { if (!RM.matches && store.get('video-off', false) !== true) v.play().catch(() => {}); };
  leaveHooks.push(() => { if (!v.paused) v.pause(); });
}

/* ================================================================
   Chapter 02: diffusion and tokens
   ================================================================ */
function initDiffusion() {
  const cv = $('#diff-canvas'), ctx = cv.getContext('2d', { willReadFrequently: true });
  const W = cv.width, H = cv.height;
  const img = new Image();
  let base = null, noise = null, timer = null;
  const tmp = document.createElement('canvas'); tmp.width = W; tmp.height = H;
  const tctx = tmp.getContext('2d', { willReadFrequently: true });
  // Generate the noise once so that it does not flicker while dragging
  noise = new Uint8ClampedArray(W * H * 4);
  for (let i = 0; i < noise.length; i += 4) { noise[i] = Math.random() * 255; noise[i + 1] = Math.random() * 255; noise[i + 2] = Math.random() * 255; noise[i + 3] = 255; }
  const texts = [
    [0, 'Pure noise. Every image starts here. A different random value (seed) produces a different image.'],
    [8, 'Rough structures: light and dark areas, the position of the large shapes.'],
    [18, 'Shapes and colours become recognisable: street, person, backlight.'],
    [29, 'Details emerge: edges, textures, rims of light.'],
    [30, 'Finished image. Real models take 20 to 50 steps depending on the method, fast variants only 4.']
  ];
  const draw = (s) => {
    $('#diff-step').textContent = s;
    $('#diff-range').setAttribute('aria-valuetext', `Step ${s} of 30`);
    // While playing, announce only the phase texts, not every step: set text only when it changes
    const t0 = texts.filter(([k]) => s >= k).pop()[1];
    if ($('#diff-text').textContent !== t0) $('#diff-text').textContent = t0;
    if (!base) return;
    const t = 1 - s / 30;
    tctx.filter = t > 0 ? `blur(${(t * 16).toFixed(1)}px)` : 'none';
    tctx.drawImage(img, ...base);
    tctx.filter = 'none';
    const d = tctx.getImageData(0, 0, W, H), p = d.data, a = Math.pow(t, 0.85);
    for (let i = 0; i < p.length; i += 4) {
      p[i] = p[i] * (1 - a) + noise[i] * a; p[i + 1] = p[i + 1] * (1 - a) + noise[i + 1] * a; p[i + 2] = p[i + 2] * (1 - a) + noise[i + 2] * a;
    }
    ctx.putImageData(d, 0, 0);
  };
  img.onload = () => {
    const r = Math.max(W / img.width, H / img.height), w = img.width * r, h = img.height * r;
    base = [(W - w) / 2, (H - h) / 2, w, h];
    draw(+$('#diff-range').value);
  };
  img.src = MEDIA + 'k-golden.webp';
  draw(0);
  const range = $('#diff-range');
  range.addEventListener('input', () => { clearTimeout(timer); draw(+range.value); });
  const stop = () => { clearTimeout(timer); timer = null; };
  $('#diff-play').addEventListener('click', () => {
    stop();
    let s = +range.value >= 30 ? 0 : +range.value;
    const tick = () => { range.value = s; draw(s); if (s < 30) { s++; timer = setTimeout(tick, 110); } };
    tick();
  });
  $('#diff-reset').addEventListener('click', () => { stop(); range.value = 0; draw(0); });
  leaveHooks.push(stop);
}

const TOK = {
  a: { add: 'The best colour for a call-to-action button is', c: [['orange', .38, 'b'], ['green', .24, 'b'], ['red', .17, 'b'], ['yellow', .12, 'b'], ['blue', .07, 'b']] },
  b: { add: ', because it', c: [['grabs attention', .46], ['conveys energy', .21], ['builds trust', .18], ['fits the brand', .09]] }
};
function initToken() {
  let words = [], node = 'a';
  const render = () => {
    const n = TOK[node];
    $('#tok-sent').innerHTML = words.map((w, i) => i === words.length - 1 && words.length > 1 ? `<mark>${esc(w)}</mark>` : esc(w)).join(' ').replace(/ ,/g, ',') + (n ? ' …' : '.');
    if (!n) {
      $('#tok-cands').innerHTML = '<div class="feedback ok" role="status"><p><strong>Plausible, but is it true?</strong> No colour is “the best” in itself. Whether a button stands out depends on its contrast with the surroundings, on the brand and on conventions. The model picks what often appeared this way in its data, not what is right in your context.</p></div>';
      return;
    }
    $('#tok-cands').innerHTML = n.c.map(([w, p], i) => `<button type="button" class="cand" data-i="${i}"><span>${esc(w)}</span><span class="bar" aria-hidden="true"><i style="width:${Math.round(p * 100 / n.c[0][1])}%"></i></span><span class="p">${Math.round(p * 100)}%</span></button>`).join('');
  };
  const start = () => { words = [TOK.a.add]; node = 'a'; render(); };
  $('#tok-cands').addEventListener('click', (e) => {
    const b = e.target.closest('.cand'); if (!b) return;
    const [w, , next] = TOK[node].c[+b.dataset.i];
    words.push(w);
    if (next) { words.push(TOK[next].add.trim()); node = next; } else node = null;
    render();
    const f = $('#tok-cands .cand') || $('#tok-reset'); f.focus();
  });
  $('#tok-reset').addEventListener('click', start);
  start();
}

/* ================================================================
   Chapter 03: Double Diamond and mobile workflow
   ================================================================ */
const DD = [
  { id: 'discover', label: 'Discover', sub: 'Explore', path: 'M0 30 L100 0 L100 60 Z', m: 'Empathy, user research, contextual inquiry', ki: ['transcribe interviews and find first patterns', 'draft questionnaires and interview guides', 'condense persona drafts from real data'], you: 'Conduct the conversations yourself. AI-generated personas never replace real people; at most they summarise what you have collected.' },
  { id: 'define', label: 'Define', sub: 'Focus', path: 'M0 0 L100 30 L0 60 Z', m: 'Synthesis, point of view, “How might we …?”', ki: ['cluster findings', 'prepare SWOT analyses', 'have problem statements drafted and compare them'], you: 'Decide which problem will be solved. This is the most important decision in the whole process, and it stays with you.' },
  { id: 'develop', label: 'Develop', sub: 'Create', path: 'M0 30 L100 0 L100 60 Z', m: 'Ideation, prototyping, moodboards', ki: ['many variants in a short time', 'wireframes and screen variants', 'imagery and moodboards: this is where image generation comes in'], you: 'Evaluate variants against criteria, select and develop them further. Generating is only worthwhile once the problem is clear.' },
  { id: 'deliver', label: 'Deliver', sub: 'Implement', path: 'M0 0 L100 30 L0 60 Z', m: 'Testing, iteration, implementation', ki: ['analyse usability issues in advance', 'create A/B variants', 'revise texts and microcopy', 'code from a specification'], you: 'Test with real people and take responsibility for the results. Learning module 11 shows how.' }
];
const MF = [
  { id: 'kontext', label: 'Context', ki: 'Work out the target group, jobs to be done and usage scenarios: where is the app used? How much time does the person have? Which input is realistic? Which emotion dominates?', check: 'Do the assumptions match your research, or has the AI added clichés?', p: 'Analyse this app idea along the mobile design workflow: context, main task, user flow, screen types, accessibility risks and test questions.' },
  { id: 'flow', label: 'Flow', ki: 'Generate flow variants for the main task, including alternatives and disruptions.', check: 'Screens named? User actions clear? System feedback defined? Error states present? Cancelling and going back possible?', p: 'Create a user flow for a mobility app. Goal: choose a sustainable route in under 30 seconds. List screens, user actions, system feedback and error states.' },
  { id: 'wireframe', label: 'Wireframe', ki: 'Suggest rough layout variants and information architecture.', check: 'Mobile first: is the main task solved first? Is the most important thing within the thumb zone?', p: 'Suggest three wireframe variants for the start screen. Priority: what does the person need in the first five seconds?' },
  { id: 'screen', label: 'Screen', ki: 'Design screens for typical screen types and suitable microcopy.', check: 'iOS and Android platform conventions? Touch targets large enough? Empty and error states designed?', p: 'For an app for sustainable commuting, design one screen each for onboarding, home, route list, detail view, empty state and error case.' },
  { id: 'system', label: 'System', ki: 'Find deviations from the design system, suggest components and tokens.', check: 'AI screens look high-quality but are rarely consistent. Do colours, spacing and components match your tokens?', p: 'Compare these screens with our design tokens (attached) and list all deviations in colour, spacing, type and components.' },
  { id: 'test', label: 'Test', ki: 'Prepare test scenarios and tasks for a usability test, check accessibility in advance.', check: 'AI does not replace testing with people. It helps with preparation and analysis.', p: 'Write five realistic test tasks for a usability test of this app without giving away the solution in the task text.' }
];
function initProzess() {
  const dd = $('#dd');
  dd.innerHTML = DD.map((p, i) => `<button type="button" data-id="${p.id}" aria-pressed="${i === 2}"><svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="${p.path}"/></svg><span>${p.label}</span><small>${p.sub}</small></button>`).join('');
  const showDD = (p) => {
    $('#dd-panel').innerHTML = `<h3>${esc(p.label)} · ${esc(p.sub)}</h3><p class="small muted">${esc(p.m)}</p><div class="grid g2" style="margin:0"><div><div class="label">Where AI helps</div><ul class="list small">${p.ki.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></div><div><div class="label">What you are responsible for</div><p class="small" style="margin-top:8px">${esc(p.you)}</p></div></div>`;
  };
  onGroup(dd, (b) => showDD(DD.find((p) => p.id === b.dataset.id)));
  showDD(DD[2]);
  tabs($('#mf'), MF, (s) => {
    $('#mf-panel').innerHTML = `<h3>${esc(s.label)}</h3><p><strong>AI helps:</strong> ${esc(s.ki)}</p><p><strong>You check:</strong> ${esc(s.check)}</p><div class="label">Example prompt</div><p class="ki-pre" style="margin:8px 0 0">${esc(s.p)}</p>`;
  });
}

/* ================================================================
   Chapter 04: prompt builder
   ================================================================ */
const PB = [
  { k: 'r', c: 'c-r', l: 'Role (optional)', ph: 'e.g. You work as an experienced UX professional …', ex: 'You work as an experienced UX professional specialising in mobile user experience and conversion optimisation.' },
  { k: 'm', c: 'c-m', l: 'Motivation: Why?', ph: 'context and goal of the project', ex: 'We are developing an urban e-bike sharing app for commuters. 45% of users leave the app during registration. We want to remove obstacles and build trust in order to reduce the drop-off rate.', core: 1 },
  { k: 'a', c: 'c-a', l: 'Assignment: What exactly?', ph: 'a clear, concrete instruction', ex: 'Design a user-friendly onboarding flow in four parts. For each screen, describe the UX goal, the psychological trigger and the most important UI elements.', core: 1 },
  { k: 'res', c: 'c-res', l: 'Result: Which format?', ph: 'format, length, tone', ex: 'Create a Markdown table with the columns Screen, UX goal, Psychological trigger and UI elements. Tone: professional, analytical, practical.', core: 1 },
  { k: 'e', c: 'c-e', l: 'Examples: What to follow?', ph: 'example or reference', ex: 'Example row: Screen 1 “Welcome” | show the added value immediately | benefit framing | large image, one concise sentence, button “Get started”.', core: 1 },
  { k: 'z', c: 'c-z', l: 'Additional info (optional)', ph: 'guidelines, background, material', ex: 'Registration via Apple or Google in addition to e-mail. We only ask for the ID document at the first rental, not during onboarding.' }
];
const PB_COL = { r: '#4B5563', m: '#7A2862', a: '#A63F00', res: '#1D6B52', e: '#3E4C9A', z: '#6B5B2E' };
function initBuilder() {
  const st = Object.assign({}, store.get('pb-en', {}));
  $('#pb-form').innerHTML = PB.map((f) => `<label><span class="k"><i class="${f.c}" aria-hidden="true"></i>${esc(f.l)}</span><textarea rows="${f.core ? 3 : 2}" data-k="${f.k}" placeholder="${esc(f.ph)}"></textarea></label>`).join('');
  $('#pb-meter').innerHTML = PB.map(() => '<i></i>').join('');
  const fill = () => { for (const t of $$('#pb-form textarea')) t.value = st[t.dataset.k] || ''; };
  const render = () => {
    const parts = PB.filter((f) => (st[f.k] || '').trim());
    $('#pb-out').innerHTML = parts.length ? parts.map((f) => `<span style="border-color:${PB_COL[f.k]}">${esc(st[f.k].trim())}</span>`).join('\n\n') : '<span class="muted" style="border:0">Still empty. Fill in at least motivation and assignment on the left.</span>';
    PB.forEach((f, i) => $$('#pb-meter i')[i].classList.toggle('on', !!(st[f.k] || '').trim()));
    const core = PB.filter((f) => f.core && (st[f.k] || '').trim()).length;
    const miss = PB.filter((f) => f.core && !(st[f.k] || '').trim()).map((f) => f.l.split(':')[0]);
    $('#pb-status').textContent = core === 4 ? 'All four core building blocks are there. Test the prompt and refine it deliberately.' : `Core building blocks: ${core} of 4. Missing: ${miss.join(', ')}.`;
  };
  $('#pb-form').addEventListener('input', (e) => { const t = e.target.closest('[data-k]'); if (!t) return; st[t.dataset.k] = t.value; store.set('pb-en', st); render(); });
  $('#pb-example').addEventListener('click', () => { for (const f of PB) st[f.k] = f.ex; store.set('pb-en', st); fill(); render(); toast('Example from the lecture notes loaded'); });
  $('#pb-clear').addEventListener('click', () => { for (const f of PB) st[f.k] = ''; store.set('pb-en', st); fill(); render(); });
  $('#pb-copy').addEventListener('click', async () => {
    const txt = PB.filter((f) => (st[f.k] || '').trim()).map((f) => st[f.k].trim()).join('\n\n');
    if (!txt) { toast('The prompt is still empty'); return; }
    try { await navigator.clipboard.writeText(txt); toast('Prompt copied to the clipboard'); } catch (e) { toast('Copying not possible'); }
  });
  fill(); render();
}

/* ================================================================
   Chapter 05: director’s desk and prompt styles
   ================================================================ */
const KAM = [
  { id: 'k-24', label: '24 mm, low angle', p: 'Shot with a 24mm wide-angle lens from a low angle close to the ground, deep focus, overcast daylight', w: 'The street pulls into the depth, the houses tilt slightly inwards, the person looks tall and confident. The space tells part of the story.', use: 'Architecture, places, dynamism', alt: 'Wide-angle shot from a low angle: the woman with her bicycle stands on a long cobblestone street between old houses' },
  { id: 'k-85', label: '85 mm, f/1.8', p: 'Portrait shot with an 85mm lens at f/1.8 at eye level, head and shoulders, very shallow depth of field', w: 'The background dissolves into blur, the eye goes straight to the person. The long focal length compresses and flatters.', use: 'Portrait, testimonial, team', alt: 'Portrait of the woman in a yellow rain jacket, the background is strongly blurred' },
  { id: 'k-top', label: 'Top shot', p: 'Top shot, camera directly overhead looking straight down, graphic pattern of the cobblestones', w: 'From a bird’s-eye view the scene becomes a pattern. That looks graphic and analytical, but distant.', use: 'Flat lay, infographic, overview', alt: 'Top view from above: woman and bicycle on a pattern of cobblestones' },
  { id: 'k-golden', label: 'Golden hour', p: '50mm lens at eye level, golden hour, low warm sun behind her creating a glowing backlight and long shadows', w: 'Warm backlight puts a rim of light around hair and jacket. The mood becomes emotional and inviting.', use: 'Campaign, lifestyle, emotion', alt: 'The woman with her bicycle in the warm backlight of the low sun' },
  { id: 'k-lowkey', label: 'Low-key, rim light', p: 'at night, low-key lighting, mostly deep black shadows, a single hard rim light from behind outlines her silhouette', w: 'Lots of black, a hard rim of light from behind. That looks dramatic, exciting and premium, but shows little detail.', use: 'Suspense, premium, night', alt: 'Night scene: the woman and the bicycle are visible almost only as an illuminated outline against a dark street' },
  { id: 'k-highkey', label: 'High-key, softbox', p: 'in a photo studio, high-key lighting with large studio softboxes, seamless pure white background, almost no shadows', w: 'Bright, clean, almost shadowless. The subject is easy to cut out. The scene looks factual, but also interchangeable.', use: 'Shop, product, catalogue', alt: 'The woman with her bicycle against a pure white studio background, evenly lit' }
];
const PSTYLE = [
  { id: 'p-a', label: 'A: list of building blocks', m: 'Seedream 5 Pro', p: 'Hero image for a mobile banking app, target group 20–30, person in the right third, smartphone visible, negative space on the left for the headline, 35mm, f/2.8, natural window light, calm, trustworthy, no logos, no readable screen text.', o: 'Requirements largely met, but the person stands rather in the centre. Clean, but with a cool stock look.', alt: 'A young person with a smartphone sits roughly in the centre of the image against a light background' },
  { id: 'p-b', label: 'B: narrative briefing', m: 'Seedream 5 Pro', p: 'A young woman in her mid-twenties sits relaxed by the window in a bright living room and smiles at her smartphone. She is in the right third of the image; the left half stays calm and bright so that a headline can go there later. Soft daylight, a warm, trusting mood. There is no readable text on the screen and no logos in the image.', o: 'Warm and natural, person on the right, calm free space on the left. Fits “trustworthy” best.', alt: 'A young woman sits on the right by the window smiling at her smartphone, on the left there is a calm bright area' },
  { id: 'p-c', label: 'C: minimal briefing', m: 'Magnific One', p: 'Hero image for a banking app: a young person looks at her smartphone in a relaxed way, space on the left for a headline.', o: 'Strongest visual impact and largest free space, but a trendy look and an unrequested neon sign. The requirements “calm” and “no lettering” were missing from the prompt.', alt: 'A young woman in a purple jacket sits on the right in an armchair with a smartphone, a pink neon sign glows at the top right' }
];
function initRegie() {
  tabs($('#rg-tabs'), KAM, (k) => {
    const img = $('#rg-img'); img.src = `${MEDIA}${k.id}.webp`; img.alt = k.alt;
    $('#rg-panel').innerHTML = `<div class="label">Changed part of the prompt</div><span class="mono">${esc(k.p)}</span><p style="margin-top:12px"><strong>Effect:</strong> ${esc(k.w)}</p><p><strong>Typical use:</strong> ${esc(k.use)}</p><p class="small muted" style="margin:0">Also notice what changes unintentionally: face, bicycle and street are not identical despite the same seed. For real series you need reference images.</p>`;
  });
  tabs($('#ps-tabs'), PSTYLE, (s) => {
    const img = $('#ps-img'); img.src = `${MEDIA}${s.id}.webp`; img.alt = s.alt;
    $('#ps-panel').innerHTML = `<div class="label">Model: ${esc(s.m)}</div><p class="ki-pre" style="margin:8px 0 12px">${esc(s.p)}</p><p class="small muted" style="margin:0 0 10px">The test used German prompts; shown here in translation.</p><p style="margin:0"><strong>Observation:</strong> ${esc(s.o)}</p>`;
  });
}

/* ================================================================
   Chapter 06: three-second test
   ================================================================ */
function initThree() {
  const stage = $('#t3-stage'), q = $('#t3-q');
  let timer;
  $('#t3-start').addEventListener('click', () => {
    clearInterval(timer); q.innerHTML = '';
    stage.innerHTML = `<img src="${MEDIA}p-b.webp" alt="Test image, hidden after three seconds"><span class="count" aria-hidden="true">3</span>`;
    let n = 3;
    timer = setInterval(() => {
      n--;
      if (n > 0) { $('.count', stage).textContent = n; return; }
      clearInterval(timer);
      stage.innerHTML = '<p class="ph">Image hidden. What stuck in your mind?</p>';
      q.innerHTML = `<p style="margin:0 0 10px"><strong>Which mood stuck in your mind?</strong></p><div class="options">${[['l', 'Calm and trustworthy'], ['r', 'Hectic and loud'], ['o', 'Cool and technical'], ['n', 'Dramatic and gloomy']].map(([k, t], i) => `<button type="button" class="opt" data-k="${k}"><span class="k">${'ABCD'[i]}</span>${t}</button>`).join('')}</div><div id="t3-fb"></div>`;
      $('.opt', q).focus();
    }, 1000);
  });
  q.addEventListener('click', (e) => {
    const b = e.target.closest('.opt'); if (!b) return;
    const ok = b.dataset.k === 'l';
    for (const x of $$('.opt', q)) { x.disabled = true; if (x.dataset.k === 'l') x.classList.add('right'); }
    if (!ok) b.classList.add('wrong');
    $('#t3-fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}" role="status" style="margin-top:12px"><p><strong>${ok ? 'That was the intention.' : 'The intention was: calm and trustworthy.'}</strong> Soft daylight, warm tones and a relaxed posture carry the effect. If the intended mood comes across after three seconds, the image works. Compare your answer in the team: if impressions differ, that points to an unclear message.</p></div>`;
    stage.innerHTML = `<img src="${MEDIA}p-b.webp" alt="A young woman sits on the right by the window smiling at her smartphone, on the left there is a calm bright area">`;
  });
  leaveHooks.push(() => clearInterval(timer));
}

/* ================================================================
   Chapter 07: before/after
   ================================================================ */
const BA = [
  { id: 'entfernen', label: 'Remove object', a: 'b-base', b: 'b-entfernt', tool: 'Magnific, Ideogram 4.5 “Precise Edit”: “Remove the plastic bottle and the crumpled napkin. Everything else stays the same.”', o: 'Bottle and napkin have disappeared, table and teapot are unchanged. But a faint outline of the bottle remains on the window frame on the right. You only find something like this if you zoom in.', warn: 1, altA: 'Grey teapot on a wooden table, next to it on the right a plastic bottle and a crumpled napkin', altB: 'The same scene without bottle and napkin, a faint outline of the bottle can be seen on the window frame' },
  { id: 'frei', label: 'Cut out', a: 'b-base', b: 'b-freigestellt', tool: 'Magnific “Remove background” with a light background #F3EEF2', o: 'Clean edges on the handle and lid knob. Bottle and napkin were recognised as background and are gone. The shadow is missing. In a shop that is often intended; otherwise you add a soft shadow again.', altA: 'Grey teapot on a wooden table with bottle and napkin', altB: 'The teapot alone against a light, plain background' },
  { id: 'licht', label: 'Relighting', a: 'b-base', b: 'b-relight', tool: 'Magnific Relight: a warm light from the left at a low angle', o: 'The mood becomes warm like late afternoon. But the grey teapot now looks beige. That is fine for a mood picture. Not for a product photo in a shop, because the product colour would be falsified.', warn: 1, altA: 'Grey teapot in neutral daylight', altB: 'The same scene in warm orange light, the teapot looks beige' },
  { id: 'out', label: 'Outpainting', a: 'b-base', b: 'b-expand', side: 1, tool: 'Magnific Expand from 4:3 to 16:9 with the instruction “more table and wall, a window edge on the left”', o: 'Table, wall and a window with a garden have been added on the right and left. It looks coherent but is invented: the garden never existed. In addition, the extended image is only 1312 pixels wide; for large formats it would then have to be upscaled.', altA: 'Original image in 4:3 format', altB: 'Extended image in 16:9 format with an additional window and a view into a garden' },
  { id: 'up', label: 'Upscaling', a: 'b-up-vorher', b: 'b-up-nachher', tool: 'Magnific Upscaler, “creative” mode, 2×, “subtle” preset. Detail around the lid, strongly enlarged.', o: 'Edges become clearer, the glaze looks smoother. At the same time the wall gets a fine texture that was not there before. Upscaling invents details. With documentary images that is problematic.', warn: 1, altA: 'Enlarged detail of the lid, somewhat soft and blurred', altB: 'The same detail after upscaling, sharper, the wall shows a new fine texture' },
  { id: 'ebenen', label: 'Split into layers', a: 'b-base', b: 'b-ebene-hintergrund', warn: 1, tool: 'Magnific, Nano Banana 3 (beta, December 2026): “Split this photo into layers and show only the background layer: table and wall without the teapot, without the plastic bottle and without the napkin. Fill in the hidden areas of the table and wall. Framing, perspective and light stay exactly the same.” (prompt in German) In the Gemini app, the layer feature delivers all layers at once; here the background layer is recreated with a prompt.', o: 'The table edge, the joint and the window reveal continue cleanly. But everything that lay behind the teapot, bottle and napkin is invented: the grain and the wall look plausible, but nobody knows what the table really looked like there. The shadows of the objects have also disappeared. As a background for a new subject this is usable, as documentation it is not.', altA: 'Grey teapot on a wooden table with bottle and napkin', altB: 'Empty wooden table in front of a light wall, without teapot, bottle and napkin' },
  { id: 'objekt', label: 'Edit one object', a: 'b-base', b: 'b-knauf', tool: 'Magnific, Nano Banana 3 (beta, December 2026), without a mask: “Change only the lid knob of the teapot: it should be made of light wood instead of ceramic. Everything else in the image stays exactly the same.” (prompt in German)', o: 'The knob is now wooden and the rest looks unchanged. A difference image shows, however, that the model recalculated the whole image. The grain, napkin, bottle and lid rim differ in fine details, and at 1152 pixels wide the output is smaller than the 1200-pixel original. That is enough for design variants. If only one area may really change, place the result as a masked layer over the original.', altA: 'Grey teapot on a wooden table with bottle and napkin', altB: 'The same grey teapot, now with a lid knob made of light wood' }
];
function initBA() {
  tabs($('#ba-tabs'), BA, (s) => {
    const stage = $('#ba-stage');
    if (s.side) {
      stage.innerHTML = `<div class="ki-side"><figure><img src="${MEDIA}${s.a}.webp" alt="${esc(s.altA)}" width="1200" height="900"><figcaption>Before · 4:3</figcaption></figure><figure><img src="${MEDIA}${s.b}.webp" alt="${esc(s.altB)}" width="1200" height="675"><figcaption>After · 16:9</figcaption></figure></div>`;
    } else {
      stage.innerHTML = `<div class="ki-ba"><img src="${MEDIA}${s.a}.webp" alt="Before: ${esc(s.altA)}"><div class="after-wrap"><img src="${MEDIA}${s.b}.webp" alt="After: ${esc(s.altB)}"></div><span class="line" aria-hidden="true"></span><span class="lb l" aria-hidden="true">Before</span><span class="lb r" aria-hidden="true">After</span></div><label class="ki-ba-range">Comparison: before on the left, after on the right<input type="range" min="0" max="100" value="50" aria-valuetext="50% after"></label>`;
      const r = $('input', stage), wrap = $('.after-wrap', stage), line = $('.line', stage);
      const set = () => { wrap.style.clipPath = `inset(0 0 0 ${r.value}%)`; line.style.left = r.value + '%'; r.setAttribute('aria-valuetext', `${100 - r.value}% of after visible`); };
      r.addEventListener('input', set); set();
    }
    $('#ba-info').innerHTML = `<p class="small muted" style="margin:12px 0 0"><strong>Tool:</strong> ${esc(s.tool)}</p><div class="ki-obs${s.warn ? ' warn' : ''}"><strong>${s.warn ? 'Caution: ' : 'Observation: '}</strong>${esc(s.o)}</div>`;
  });
}

/* ================================================================
   Chapter 09: alt texts
   ================================================================ */
const ALT = [
  { id: 'icon', label: 'Magnifier icon in the header', type: 'Functional', t: 'The icon is a button. Describe what it does, not what it looks like.', code: '<button aria-label="Open search">\n  <svg aria-hidden="true">…</svg>\n</button>', bad: '“Magnifier” or “Icon”' },
  { id: 'chart', label: 'Chart of cafeteria visits', type: 'Complex', t: 'The key message belongs in the alt text, the details in a table or text next to it.', code: '<img src="visits.png"\n  alt="Bar chart: cafeteria visits rose by 18 percent in 2026, most strongly on Tuesdays.">\n<table>… values per weekday …</table>', bad: '“Chart”' },
  { id: 'deko', label: 'Decorative wave', type: 'Decorative', t: 'The image carries no information. An empty alt attribute ensures that screen readers skip it.', code: '<img src="wave.svg" alt="">', bad: 'Leaving out the alt attribute (then the file name is often read out)' },
  { id: 'produkt', label: 'Product photo in a shop', type: 'Informative', t: 'Briefly describe what matters for the purchase decision.', code: '<img src="teapot.jpg"\n  alt="Grey teapot made of matt stoneware, 1 litre">', bad: '“Product image” or a description of mood instead of facts' }
];
function initAlt() {
  tabs($('#alt-tabs'), ALT, (a) => {
    $('#alt-panel').innerHTML = `<span class="ki-tag">${esc(a.type)}</span><p style="margin-top:10px">${esc(a.t)}</p><pre class="ki-pre" style="margin:10px 0"><code>${esc(a.code)}</code></pre><p class="small muted" style="margin:0"><strong>Not like this:</strong> ${esc(a.bad)}</p>`;
  });
}

/* ================================================================
   Exercises: shared building blocks
   ================================================================ */
function selectHtml(name, opts, val, label) {
  return `<select data-sel="${name}" aria-label="${esc(label)}"><option value="">Please choose …</option>${opts.map(([v, t]) => `<option value="${v}"${v === val ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
}
function resultBox(el, right, total, pass, okText, badText) {
  const ok = right >= pass;
  el.innerHTML = `<div class="feedback ${ok ? 'ok' : 'bad'}" role="status"><p><strong>${right} of ${total} correct.</strong> ${esc(ok ? okText : badText)}</p></div>`;
  return ok;
}
/* Matching exercise: list of statements with a select field */
function selectExercise({ key, list, check, reset, fb, items, opts, pass, okText, badText, ex, render: custom }) {
  const st = store.get(key, {});
  const L = $(list);
  const render = () => {
    L.innerHTML = items.map((it, i) => custom ? custom(it, i, st) : `<div class="ki-ex-item" data-i="${i}"><h3>${i + 1}. ${esc(it[0])}</h3>${selectHtml(i, opts, st[i], 'Answer to ' + (i + 1))}<div class="why" hidden></div></div>`).join('');
  };
  render();
  L.addEventListener('change', (e) => { const s = e.target.closest('[data-sel]'); if (!s) return; st[s.dataset.sel] = s.value; store.set(key, st); });
  $(check).addEventListener('click', () => {
    let right = 0;
    items.forEach((it, i) => {
      const a = it[1], why = it[2], el = $(`.ki-ex-item[data-i="${i}"]`, L), ok = st[i] === a; if (ok) right++;
      el.classList.toggle('is-ok', ok); el.classList.toggle('is-bad', !ok);
      const w = $('.why', el); w.hidden = false;
      w.innerHTML = `<b class="${ok ? 'ok' : 'bad'}">${ok ? 'Correct.' : 'Better: ' + esc(opts.find((o) => o[0] === a)[1]) + '.'}</b> ${esc(why)}`;
    });
    if (resultBox($(fb), right, items.length, pass, okText, badText)) markDone(ex);
  });
  $(reset).addEventListener('click', () => { for (const k of Object.keys(st)) delete st[k]; store.set(key, st); render(); $(fb).innerHTML = ''; });
}

/* ---------- Exercise 1: jagged frontier ---------- */
const FR_OPTS = [['s', 'AI is usually strong here'], ['w', 'AI is surprisingly weak here']];
const FR_ITEMS = [
  ['Create ten variants of an onboarding illustration', 's', 'Producing variants in a short time is a classic strength.'],
  ['Check whether an image motif fits the brand and target group', 'w', 'Brand fit and target-group fit require context and judgement that the model lacks.'],
  ['Rewrite an app’s error messages in plain language', 's', 'Simplifying and rephrasing usually works very well. Still check that the content is correct.'],
  ['State the correct number of chairs in a generated café photo', 'w', 'Reliably counting objects or letters is a known weakness.'],
  ['Form first theme clusters from 30 interview transcripts', 's', 'AI is good at structuring and summarising large amounts of text. Interpreting them remains your job.'],
  ['Depict a hand gripping a cup by its handle in a physically correct way', 'w', 'Contact points and gripping are still among the critical image errors.'],
  ['Design a wireframe for a standard login screen', 's', 'Standardised design tasks with many precedents suit AI.'],
  ['Decide whether an image showing identifiable people may be published', 'w', 'Ethical and legal judgement and responsibility for it stay with people.'],
  ['Write a React component from a precise specification', 's', 'Code from a clear specification is a strength. You still have to test it.'],
  ['Develop an image idea that has never existed before', 'w', 'Models produce the most likely average of their data. Genuine novelty without precedent is hard for them.']
];

/* ---------- Exercise 2: MARE ---------- */
const MR_OPTS = [['r', 'Role'], ['m', 'Motivation'], ['a', 'Assignment'], ['res', 'Result'], ['e', 'Examples'], ['z', 'Additional info']];
const MR_ITEMS = [
  ['“You are an experienced food photographer with a feel for young target groups.”', 'r', 'The role steers tone and technical language. It is optional and, according to studies, does not reliably improve accuracy.'],
  ['“We are redesigning our university’s cafeteria app. Many students think the food is boring.”', 'm', 'Context and problem: why is the image being made?'],
  ['“Create a hero image for the start screen: a fresh bowl on a cafeteria tray, students blurred in the background.”', 'a', 'The concrete instruction: what should be created?'],
  ['“Format 16:9, a calm area on the left for the headline, no text and no logos in the image.”', 'res', 'Format, composition and exclusions describe the expected result.'],
  ['“Follow the two attached photos from our last campaign: daylight, warm wood tones.”', 'e', 'Reference images are the strongest example of the style.'],
  ['“The cafeteria offers a vegan dish every day. The app uses the university’s corporate design.”', 'z', 'Background knowledge that influences the design but is not an instruction.'],
  ['“The goal is for more students to open the menu in the app instead of on the notice board.”', 'm', 'The project’s goal belongs to the motivation.'],
  ['“Deliver four variants to choose from.”', 'res', 'Number and form of delivery are part of the result.']
];

/* ---------- Exercise 3: camera language ---------- */
const KM_ORDER = ['k-golden', 'k-top', 'k-85', 'k-highkey', 'k-24', 'k-lowkey'];
const KM_OPTS = KAM.map((k) => [k.id, k.label]);
const KM_ITEMS = KM_ORDER.map((id) => { const k = KAM.find((x) => x.id === id); return [id, id, k.w]; });

/* ---------- Exercise 5: editing ---------- */
const BB_OPTS = [['inp', 'Remove object (inpainting)'], ['out', 'Extend image (outpainting)'], ['frei', 'Cut out'], ['relight', 'Relighting'], ['up', 'Upscaling'], ['no', 'Decline: distorts the message']];
const BB_ITEMS = [
  ['A photo in 4:3 format is to appear as a 16:9 banner with space for the headline.', 'out', 'Outpainting extends the area. Check what is newly invented in the process.'],
  ['In a mood picture for the start page, an electrical box in the background is distracting.', 'inp', 'A mood picture does not document anything. A distracting detail may go.'],
  ['For the online shop, all products should stand against a uniform light background.', 'frei', 'Cutting out separates the product from the background without changing it.'],
  ['An old team photo 800 pixels wide is to go on a trade-fair wall.', 'up', 'Upscaling increases the resolution. Check faces carefully, because details are added.'],
  ['Five campaign images from different shoots are to get the same warm evening mood.', 'relight', 'Relighting unifies the lighting mood of a series.'],
  ['The shop is to show a jumper additionally in dark green. This colour does not exist.', 'no', 'That misleads about the product. AI must not falsify the product’s identity.'],
  ['Distracting placards are to be removed from a press photo of a demonstration.', 'no', 'A documentary image would be falsified. Documentary truth applies here.']
];

/* ---------- Exercise 7: specification or briefing ---------- */
const SP_OPTS = [['std', 'Standard today: can go'], ['proj', 'Project-specific: steers'], ['risk', 'Caution: makes the model invent']];
const SP_ITEMS = [
  ['“Mobile-first responsive layout”', 'std', 'Current models usually deliver mobile first on their own. Only mention special cases and check the result.'],
  ['“Primary color: Orange (#FF6B35)”', 'proj', 'Only your project knows the brand colour. But check the contrast: white on this orange only reaches 2.8:1.'],
  ['“Testimonial cards with avatar, name, and quote”', 'risk', 'Without real voices, the model invents people and quotes. Invented testimonials are misleading advertising.'],
  ['“Hover states for buttons and cards”', 'std', 'Hover states are standard today. Visible focus states for the keyboard matter more.'],
  ['“Headline: Your favorite food, delivered fast”', 'proj', 'A concrete headline is real content that the model cannot know.'],
  ['“Trust indicators: rating, delivery time, number of restaurants”', 'risk', 'Ratings, delivery times and restaurant numbers would be invented. Mark placeholders and replace them before publishing.'],
  ['“Visible focus states and WCAG-compliant color contrast”', 'proj', 'Accessibility as a checkable acceptance criterion steers the result. You still have to measure it yourself.'],
  ['“Use realistic marketing copy”', 'risk', 'Realistic-sounding marketing copy quickly contains invented promises. Better: supply real content and mark placeholders.']
];

/* ---------- Exercise 8: may this be published? ---------- */
const VO_OPTS = [['ja', 'Yes'], ['auflagen', 'Yes, with conditions'], ['nein', 'No']];
const VO_ITEMS = [
  ['Case 1: Can the first club use copyright to act against the copy?', 'nein', 'A pure prompt output is generally not protected. The Munich Local Court ruled the same way in 2026 for three AI logos. Trademark protection remains possible if the logo is registered as a trademark.'],
  ['Case 1: May the first club keep using the AI logo itself?', 'auflagen', 'Yes, but only if it does not take over third-party trademarks or works and the tool’s terms of use allow it. Your own creative revision can also establish protection.'],
  ['Case 1: Could a documented revision of the logo of their own have improved the situation?', 'ja', 'Yes. Your own creative work that reaches the threshold of originality can be protected, and documentation proves it in a dispute.'],
  ['Case 2: May the fellow student’s photo be uploaded without her consent?', 'nein', 'Her photo is personal data (GDPR), plus there is the right to one’s own image (§ 22 KUG). It is not possible without consent.'],
  ['Case 2: May the poster appear if she has consented in writing?', 'auflagen', 'Yes, with conditions: the consent must cover the AI editing and the purpose, the tool must comply with data protection law, and the depiction must be disclosed.'],
  ['Case 2: Does the deceptively real beach scene have to be labelled?', 'ja', 'Yes. A deceptively real depiction of a real person in a place she has never been is a deepfake and must be disclosed under Art. 50(4) AI Act.'],
  ['Case 3: May the image be published because a style is not protected?', 'nein', 'A style is not protected, but a specific work is. If the result resembles a particular work, there is a risk of copyright infringement.'],
  ['Case 3: May you use the motif after removing the name from the prompt, regenerating and checking the resemblance?', 'auflagen', 'Yes, with conditions: compare it with the illustrator’s works, document the prompt and the check, and have a second person take a look.']
];

/* ---------- Exercise 4: image errors ---------- */
const ER_ITEMS = [
  ['The small chalk lettering at the bottom left of the board makes no sense.', true, 'Correct: small type often consists of word-like, meaningless characters.', 33.6, 32.5],
  ['The main German text on the board contains spelling mistakes.', false, 'It is correct, even with umlauts. Short, large texts usually work today.'],
  ['Behind the milk jug a red sign glows that nobody asked for and whose characters make no sense.', true, 'Correct: unrequested signs and lettering with made-up characters are typical.', 66.8, 46.7],
  ['The hand holding the jug has six fingers.', false, 'The hand is anatomically fine. Errors in hands have become rarer.'],
  ['The waiter in the background carries only one glass; three were requested.', true, 'Correct: the image looks coherent but does not fully implement the prompt. Counting is a weakness.', 23.5, 52],
  ['The stream of milk flows upwards out of the jug.', false, 'The stream falls correctly into the cup.'],
  ['On the right of the board there is slanted lettering made of meaningless characters.', true, 'Correct: this small text is not legible either.', 71.8, 27],
  ['The cup has no handle.', false, 'The cup has a handle, on the left in the image.']
];
function initFehler() {
  const st = store.get('er', {});
  const L = $('#er-list');
  const render = () => {
    L.innerHTML = ER_ITEMS.map(([t], i) => `<label data-i="${i}"><input type="checkbox" data-k="${i}"${st[i] ? ' checked' : ''}><span>${esc(t)}</span><span class="why" hidden></span></label>`).join('');
    for (const m of $$('.mk', $('#er-img'))) m.remove();
  };
  render();
  L.addEventListener('change', (e) => { const c = e.target.closest('[data-k]'); if (!c) return; st[c.dataset.k] = c.checked; store.set('er', st); });
  $('#er-check').addEventListener('click', () => {
    let right = 0, n = 0;
    for (const m of $$('.mk', $('#er-img'))) m.remove();
    ER_ITEMS.forEach(([, real, why, x, y], i) => {
      const el = $(`label[data-i="${i}"]`, L), ok = !!st[i] === real; if (ok) right++;
      el.classList.toggle('is-ok', ok); el.classList.toggle('is-bad', !ok);
      const w = $('.why', el); w.hidden = false;
      w.innerHTML = `<b style="color:var(${ok ? '--ok' : '--bad'})">${real ? `Real error (marker ${++n}).` : 'Not an error.'}</b> ${esc(why)}`;
      if (real) $('#er-img').insertAdjacentHTML('beforeend', `<span class="mk" style="left:${x}%;top:${y}%" aria-hidden="true"><b>${n}</b></span>`);
    });
    if (resultBox($('#er-fb'), right, ER_ITEMS.length, 7, 'You check thoroughly. The errors are in the details, not in the main subject.', 'Zoom in and read every text letter by letter. The markers in the image show where the errors are.')) markDone('ue-fehler');
  });
  $('#er-reset').addEventListener('click', () => { for (const k of Object.keys(st)) delete st[k]; store.set('er', st); render(); $('#er-fb').innerHTML = ''; });
}

/* ---------- Exercise 6: documentation ---------- */
const HELV_W = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const WIN_ANSI = { '€': 128, '‚': 130, '„': 132, '…': 133, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '→': 0 };
function pdfChar(ch) {
  if (ch === '→') return '->';
  if (WIN_ANSI[ch]) return String.fromCharCode(WIN_ANSI[ch]);
  const c = ch.charCodeAt(0);
  if (c === 9) return ' ';
  return c < 256 ? ch : '?';
}
const pdfText = (t) => [...String(t)].map(pdfChar).join('');
function textWidth(t, size, bold) {
  let w = 0;
  for (const ch of t) { const c = ch.charCodeAt(0); w += (c >= 32 && c <= 126 ? HELV_W[c - 32] : 556); }
  return w * size / 1000 * (bold ? 1.08 : 1);
}
function wrap(t, size, max, bold) {
  const out = [];
  for (const para of String(t).split('\n')) {
    let line = '';
    for (const word of para.split(/ +/)) {
      const test = line ? line + ' ' + word : word;
      if (textWidth(test, size, bold) <= max || !line) line = test; else { out.push(line); line = word; }
    }
    out.push(line);
  }
  return out;
}
function makePdf(blocks, footer) {
  const W = 595.28, H = 841.89, M = 56, maxW = W - 2 * M;
  const pages = []; let ops = [], y = H - M;
  const esc = (t) => t.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const newPage = () => { pages.push(ops); ops = []; y = H - M; };
  const need = (h) => { if (y - h < M + 24) newPage(); };
  const text = (t, x, size, bold, rgb = '0.12 0.16 0.22') => ops.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${rgb} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${esc(t)}) Tj ET`);
  for (const b of blocks) {
    const size = b.size || 10.5, lh = size * 1.42, x = M + (b.indent || 0);
    if (b.space) y -= b.space;
    if (b.rule) { need(8); ops.push(`0.39 0.22 0.55 RG 1.6 w ${M} ${y.toFixed(2)} m ${W - M} ${y.toFixed(2)} l S`); y -= 14; continue; }
    const lines = wrap(pdfText(b.text), size, maxW - (b.indent || 0) - (b.box ? 18 : 0), b.bold);
    if (b.keep) need(lh * Math.min(lines.length, 2) + 30);
    lines.forEach((ln, i) => {
      need(lh);
      if (b.box && i === 0) {
        ops.push(`0.22 0.25 0.32 RG 0.9 w ${x} ${(y - 1.5).toFixed(2)} 9 9 re S`);
        if (b.checked) ops.push(`0.08 0.5 0.24 RG 1.4 w ${x + 2} ${(y + 3).toFixed(2)} m ${x + 4} ${(y + 0.5).toFixed(2)} l ${x + 7.5} ${(y + 6).toFixed(2)} l S`);
      }
      text(ln, x + (b.box ? 18 : 0), size, b.bold, b.rgb);
      y -= lh;
    });
    y -= b.after || 0;
  }
  pages.push(ops);
  const objs = [];
  const add = (o) => { objs.push(o); return objs.length; };
  add('<< /Type /Catalog /Pages 2 0 R >>');
  add(null);
  const f1 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const f2 = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = [];
  pages.forEach((p, i) => {
    const foot = `BT /F1 8 Tf 0.29 0.33 0.39 rg ${M} 30 Td (${esc(pdfText(footer))}) Tj ET BT /F1 8 Tf ${W - M - 40} 30 Td (${esc(`Page ${i + 1}/${pages.length}`)}) Tj ET`;
    const stream = p.concat(foot).join('\n');
    const c = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${c} 0 R >>`));
  });
  objs[1] = `<< /Type /Pages /Kids [${kids.map((k) => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'; const offs = [];
  objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const bytes = new Uint8Array(out.length);
  for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  return new Blob([bytes], { type: 'application/pdf' });
}

const DK_CHECKS = [['tech', 'Anatomy, text, physics and artefacts checked (200% zoom)'], ['brand', 'Visual language, brand and target group checked'], ['rights', 'no real people, logos or protected styles reproduced'], ['bias', 'Stereotypes and one-sidedness checked'], ['c2pa', 'Content Credentials (C2PA) preserved if the tool sets them'], ['second', 'a second person has checked the image']];
const DK_SHARE = ['Fully AI-generated', 'AI-generated and post-processed', 'Own design with AI elements'];
const DK_LABEL = ['Yes, visibly labelled', 'Not necessary: no deepfake, use of AI documented in the project', 'Still open'];
function initDoku() {
  const st = Object.assign({ c: {} }, store.get('dk-en', {}));
  const inp = (k, label, ph, type = 'text') => `<label>${esc(label)}<input type="${type}" data-k="${k}" placeholder="${esc(ph)}"></label>`;
  const ta = (k, label, ph, rows = 3) => `<label>${esc(label)}<textarea data-k="${k}" rows="${rows}" placeholder="${esc(ph)}"></textarea></label>`;
  const sel = (k, label, opts) => `<label>${esc(label)}<select data-k="${k}"><option value="">Please choose …</option>${opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select></label>`;
  $('#dk-form').innerHTML = `<fieldset><legend>Image and use</legend><div class="g">${inp('pr', 'Project', 'e.g. CampusCafeteria app')}${inp('use', 'Use', 'e.g. hero image start screen, 16:9')}${inp('date', 'Date', '', 'date')}</div></fieldset>
    <fieldset><legend>Creation</legend><div class="g2s">${inp('tool', 'Tool or platform', 'e.g. Magnific, Midjourney, ComfyUI')}${inp('model', 'Model and version', 'e.g. FLUX 2, seed 4242')}</div>
    ${ta('prompts', 'Prompt versions (one per line, the chosen one last)', 'V1: …\nV2: …', 4)}
    ${ta('refs', 'Reference images and sources', 'e.g. two campaign photos 2025 (own rights), moodboard', 2)}</fieldset>
    <fieldset><legend>Own contribution</legend>${ta('edit', 'Manual editing steps', 'e.g. cropping, colour correction in Photoshop, logo and headline set in the layout', 3)}
    <div class="g2s">${sel('share', 'AI share', DK_SHARE)}${inp('lic', 'Rights of use and licence', 'e.g. commercial use permitted under the terms of service')}</div></fieldset>
    <fieldset><legend>Checks and labelling</legend><div class="cb">${DK_CHECKS.map(([k, t]) => `<label><input type="checkbox" data-c="${k}">${esc(t)}</label>`).join('')}</div>${sel('label', 'Labelling', DK_LABEL)}</fieldset>`;
  for (const el of $$('#dk-form [data-k]')) el.value = st[el.dataset.k] ?? '';
  for (const el of $$('#dk-form [data-c]')) el.checked = !!st.c[el.dataset.c];
  $('#dk-form').addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset.k) st[el.dataset.k] = el.value; else if (el.dataset.c) st.c[el.dataset.c] = el.checked; else return;
    store.set('dk-en', st);
  });
  $('#dk-form').addEventListener('change', (e) => { const el = e.target; if (el.dataset.c) { st.c[el.dataset.c] = el.checked; store.set('dk-en', st); } });
  const s = (v) => (v == null ? '' : String(v)).trim();
  const dateEn = () => s(st.date) ? new Date(st.date + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  const checked = () => DK_CHECKS.filter(([k]) => st.c[k]).map(([, t]) => t);
  const md = () => `# AI image documentation: ${s(st.pr) || '…'}\n\n| Field | Entry |\n|---|---|\n| Use | ${s(st.use) || '…'} |\n| Date | ${dateEn() || '…'} |\n| Tool | ${s(st.tool) || '…'} |\n| Model | ${s(st.model) || '…'} |\n| AI share | ${s(st.share) || '…'} |\n| Rights of use | ${s(st.lic) || '…'} |\n| Labelling | ${s(st.label) || '…'} |\n\n## Prompt versions\n\n${s(st.prompts).split('\n').filter(Boolean).map((l) => '- ' + l).join('\n') || '…'}\n\n## References and sources\n\n${s(st.refs) || '…'}\n\n## Manual editing\n\n${s(st.edit) || '…'}\n\n## Checks\n\n${DK_CHECKS.map(([k, t]) => `- [${st.c[k] ? 'x' : ' '}] ${t}`).join('\n')}\n`;
  $('#dk-check').addEventListener('click', () => {
    const issues = [];
    const need = [['pr', 'the project name'], ['use', 'the use'], ['date', 'the date'], ['tool', 'the tool'], ['model', 'model and version']];
    const miss = need.filter(([k]) => s(st[k]).length < 2).map(([, t]) => t);
    if (miss.length) issues.push('Missing: ' + miss.join(', ') + '.');
    if (s(st.prompts).length < 15) issues.push('Note down the prompts, at least the chosen version.');
    if (s(st.edit).length < 10) issues.push('Describe your manual steps. They prove your own contribution (chapter 10).');
    if (!s(st.share)) issues.push('Choose the AI share.');
    if (s(st.lic).length < 3) issues.push('Record whether the rights of use have been checked.');
    if (checked().length < 4) issues.push(`You have confirmed ${checked().length} of ${DK_CHECKS.length} checks. At least the first four should be done.`);
    else if (!st.c.tech || !st.c.rights) issues.push('The technical check and the check for third-party rights are mandatory.');
    if (!s(st.label)) issues.push('Decide on labelling.');
    else if (st.label === DK_LABEL[2]) issues.push('Labelling is still open. Clarify whether the image could count as a deepfake (Art. 50(4) AI Act).');
    $('#dk-fb').innerHTML = `<div class="feedback ${issues.length ? 'bad' : 'ok'}" role="status">${issues.length ? `<p><strong>Not quite finished yet.</strong></p>${issues.map((t) => `<p>• ${esc(t)}</p>`).join('')}` : '<p><strong>Your documentation is complete.</strong> Download it and file it with the project data.</p>'}</div>`;
    if (!issues.length) markDone('ue-doku');
  });
  const dl = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
  $('#dk-md').addEventListener('click', () => { dl(new Blob([md()], { type: 'text/markdown' }), 'ai-image-documentation.md'); toast('Saved as ai-image-documentation.md'); });
  $('#dk-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(md()); toast('Documentation copied to the clipboard'); } catch (e) { toast('Copying not possible, please download'); } });
  $('#dk-pdf').addEventListener('click', () => {
    const P = '0.48 0.16 0.38';
    const sec = (t) => ({ text: t, bold: true, size: 11.5, rgb: P, space: 10, after: 3, keep: true });
    const row = (l, v) => ({ text: `${l}: ${s(v) || '–'}`, after: 2 });
    const blocks = [
      { text: 'LEARNING MODULE 11 · UX & AI · AI IMAGE DOCUMENTATION', bold: true, size: 8, rgb: '0.8 0.31 0', after: 4 },
      { text: 'AI image documentation: ' + (s(st.pr) || '…'), bold: true, size: 18, rgb: P, space: 10, after: 6 },
      { rule: true },
      row('Use', st.use), row('Date', dateEn()), row('Tool', st.tool), row('Model', st.model), row('AI share', st.share), row('Rights of use', st.lic), row('Labelling', st.label),
      sec('Prompt versions'), ...(s(st.prompts).split('\n').filter(Boolean).map((l) => ({ text: '• ' + l, after: 2 })).concat(s(st.prompts) ? [] : [{ text: '–' }])),
      sec('References and sources'), { text: s(st.refs) || '–' },
      sec('Manual editing'), { text: s(st.edit) || '–' },
      sec('Checks'), ...DK_CHECKS.map(([k, t]) => ({ text: t, box: true, checked: !!st.c[k], after: 3 }))
    ];
    dl(makePdf(blocks, `Created on ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} · Learning module 13 UX & AI · designminb.github.io/lernapps`), 'ai-image-documentation.pdf');
    toast('Saved as ai-image-documentation.pdf');
  });
}

/* ================================================================
   Knowledge test
   ================================================================ */
const QUIZ = [
  ['How does a diffusion model create an image?', ['It assembles matching photos from a database', 'It gradually removes noise, guided by the prompt', 'It first draws outlines and then fills them in', 'It searches the internet for the most similar image'], 1, 'An image emerges from random noise in 20 to 50 steps. Rough shapes first, then details.'],
  ['What is latent space?', ['The storage space for generated images', 'A compressed space of meaning in which similar concepts lie close together', 'The invisible edge of an image', 'The queue on the server'], 1, 'Like a library sorted by content instead of title. Small changes to the prompt shift the result only slightly.'],
  ['Why are hallucinations and image errors normal in generative AI?', ['Because the servers are overloaded', 'Because models calculate probabilities and do not understand what they show', 'Because prompts are always too short', 'Because only old models make mistakes'], 1, 'Plausible does not mean correct. That is why the third ground rule is: always check results.'],
  ['What does the “jagged frontier” describe?', ['The boundary between photo and illustration', 'AI is strong at some tasks that seem hard and weak at some that seem easy', 'The maximum resolution of an image model', 'The edge in outpainting'], 1, 'The term comes from a study by Dell’Acqua, Mollick et al. (2023).'],
  ['In which phase of the Double Diamond does image generation make sense?', ['Discover', 'Define', 'Develop', 'Before the project starts'], 2, 'Only once the problem is clear in “Define” is it worth generating variants.'],
  ['What does the M in the (R)MARE(Z) principle stand for?', ['Model', 'Motivation', 'Medium', 'Mask'], 1, 'Motivation: why am I doing this? Context and goal of the project.'],
  ['Which “example” usually has the strongest effect on image models?', ['A long text about the style', 'Reference images', 'As many adjectives as possible', 'A note on the image resolution'], 1, 'Reference images show the desired style more directly than any description.'],
  ['You want a portrait with a blurred background. Which specification fits?', ['24mm, f/11', '85mm, f/1.8', 'Top shot', 'deep focus'], 1, 'A long focal length and a wide aperture produce a shallow depth of field.'],
  ['What effect does “low-key lighting” have?', ['Bright and shadowless', 'Dramatic, with lots of shadow', 'Warm as at sunset', 'Neutral as in a studio'], 1, 'Low-key means: predominantly dark, few lights. The opposite is high-key.'],
  ['How do you check text in AI images?', ['Not at all, text always works today', 'Letter by letter, especially small type and special characters', 'Only the headline', 'With the browser’s spell checker'], 1, 'Short headlines usually work, small and long texts often do not.'],
  ['What is outpainting?', ['Removing an object from the image', 'Extending the image beyond its edge', 'Turning the image into an illustration', 'Increasing the resolution'], 1, 'This creates new content that never existed in the original.'],
  ['Which edit is not acceptable for a product photo in an online shop?', ['Cutting out the background', 'Removing a piece of fluff from the background', 'Changing the product colour through relighting', 'Upscaling the image for print'], 2, 'AI may improve an image, but must not falsify the identity of the product.'],
  ['Is pure AI output protected under German copyright law?', ['Yes, always', 'Generally not, because only humans can be authors', 'Yes, if the prompt is long enough', 'Only with paid tools'], 1, 'Under section 2 UrhG only personal intellectual creations are protected. Your own creative work can establish protection.'],
  ['What is C2PA?', ['An image format like JPEG', 'An open standard for signed provenance information in media files', 'An AI model from Adobe', 'An EU testing authority'], 1, 'Content Credentials record who created and edited an image, how, and whether AI was involved.'],
  ['What should a briefing prompt for a landing page contain instead of “use realistic marketing copy”?', ['Real content and marked placeholders', 'Invented customer reviews as a trust signal', 'As many style clichés as possible, such as “clean, modern, premium”', '“Production-ready” instead of acceptance criteria'], 0, 'Invented reviews and figures are misleading advertising. Supply real content and mark placeholders.'],
  ['Which layers are new in video prompting compared with image prompts?', ['Only the focal length', 'Timing, sound and references such as keyframes', 'As many camera movements per shot as possible', 'The seed'], 1, 'Time stamps, audio and start and end frames steer the video. One camera movement per shot is enough.'],
  ['How large must a touch target be at minimum under WCAG 2.2 (2.5.8)?', ['10 × 10 CSS pixels', '24 × 24 CSS pixels or enough spacing', '100 × 100 CSS pixels', 'There is no requirement'], 1, 'AA requires at least 24 × 24 CSS pixels. Apple recommends 44 pt, Android 48 dp.'],
  ['A magnifier icon opens the search. Which alt text fits?', ['“Magnifier”', '“Icon”', '“Open search”', 'no alt text'], 2, 'For functional images you describe the function, not the appearance.']
];
function initQuiz() {
  const root = $('#quiz');
  let i = 0, score = 0, answers = [];
  const render = (focus) => {
    if (i >= QUIZ.length) {
      const pct = Math.round((score / QUIZ.length) * 100), best = store.get('quiz-best', 0);
      if (score > best) store.set('quiz-best', score);
      root.innerHTML = `<div class="quiz-result"><div class="label">Your result</div><div class="big" tabindex="-1" id="quiz-res">${score}<small> / ${QUIZ.length}</small></div><p style="margin:12px auto;max-width:46ch">${pct >= 80 ? 'Very good. You know how generative AI works and how to use it responsibly in design.' : pct >= 50 ? 'A solid foundation. Have another look at the explanations for the wrong answers.' : 'Read chapters 02 to 10 again and then try once more.'}</p><div class="dots" style="justify-content:center" aria-hidden="true">${answers.map((r) => `<span class="${r ? 'ok' : 'bad'}"></span>`).join('')}</div><p class="small muted">Best result so far: ${Math.max(best, score)} / ${QUIZ.length}</p><button class="btn btn-dark" type="button" id="quiz-restart">Repeat test</button></div>`;
      $('#quiz-res').focus();
      $('#quiz-restart').addEventListener('click', () => { i = 0; score = 0; answers = []; render(true); });
      return;
    }
    const [q, opts, a, ex] = QUIZ[i];
    root.innerHTML = `<div class="pq-count">Question ${i + 1} of ${QUIZ.length}</div><h2 class="quiz-q" tabindex="-1" id="quiz-q">${esc(q)}</h2><div class="options">${shuffle(opts.map((_, k) => k)).map((k, n) => `<button type="button" class="opt" data-k="${k}"><span class="k">${'ABCD'[n]}</span>${esc(opts[k])}</button>`).join('')}</div><div id="quiz-fb"></div><div class="dots" aria-hidden="true">${QUIZ.map((_, k) => `<span class="${k < answers.length ? (answers[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('')}</div>`;
    if (focus) $('#quiz-q').focus();
    for (const b of $$('.opt', root)) b.addEventListener('click', () => {
      const k = +b.dataset.k, right = k === a;
      if (right) score++;
      answers.push(right);
      for (const x of $$('.opt', root)) { x.disabled = true; if (+x.dataset.k === a) x.classList.add('right'); }
      if (!right) b.classList.add('wrong');
      $('#quiz-fb').innerHTML = `<div class="feedback ${right ? 'ok' : 'bad'}" role="status"><p><strong>${right ? 'Correct.' : 'Unfortunately wrong.'}</strong></p><p>${esc(ex)}</p></div><button class="btn btn-dark" type="button" id="quiz-next" style="margin-top:14px">${i + 1 < QUIZ.length ? 'Next question' : 'Show result'}</button>`;
      $('#quiz-next').addEventListener('click', () => { i++; render(true); });
      $('#quiz-next').focus();
    });
  };
  render();
}

/* ================================================================
   Literature and image credits
   ================================================================ */
const LIT = [
  ['2024', 'When “A Helpful Assistant” Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models', 'Mingqian Zheng, Jiaxin Pei, Lajanugen Logeswaran et al.', 'Findings of EMNLP 2024, doi.org/10.18653/v1/2024.findings-emnlp.888', 'Personas in the system prompt do not reliably improve performance. Their effect is largely random.'],
  ['2020', 'Denoising Diffusion Probabilistic Models', 'Jonathan Ho, Ajay Jain, Pieter Abbeel', 'Advances in Neural Information Processing Systems (NeurIPS) 33', 'Foundational paper on denoising as image generation.'],
  ['2022', 'High-Resolution Image Synthesis with Latent Diffusion Models', 'Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, Björn Ommer', 'Proceedings CVPR 2022', 'Diffusion in latent space, the basis of Stable Diffusion.'],
  ['2023', 'Navigating the Jagged Technological Frontier', 'Fabrizio Dell’Acqua, Ethan Mollick et al.', 'Harvard Business School Working Paper 24-013', 'Field study with consultants, origin of the term “jagged frontier”.'],
  ['2023', 'Web Content Accessibility Guidelines (WCAG) 2.2', 'W3C', 'w3.org/TR/WCAG22', 'Framework for checking AI-generated screens, with level AA as the target.'],
  ['2024', 'Regulation (EU) 2024/1689 (Artificial Intelligence Act)', 'European Parliament and Council', 'eur-lex.europa.eu', 'Art. 50 sets out the transparency and labelling obligations.'],
  ['2025', 'Effective context engineering for AI agents', 'Anthropic', 'anthropic.com/engineering, 29 September 2025', 'Why relevant context achieves more than ever longer instructions.'],
  ['2026', 'Image generation models prompting guide', 'OpenAI', 'platform.openai.com, 21 April 2026', 'Notes on prompting GPT Image, including text in images and edits.'],
  ['2026', 'Vibe Coding hat sich verändert (Vibe coding has changed)', 'Niklas Steenfatt', 'YouTube, 16 October 2026, in German', 'An assessment of how prompting is changing, applied to design in the lecture notes.'],
  ['2025', 'GEMA v. OpenAI, judgment of 11 November 2025', 'Munich Regional Court I', 'Case 42 O 14139/24, not final', 'Storing song lyrics in the model and outputting them infringes copyright.'],
  ['2026', 'No copyright protection for AI logos, judgment of 13 February 2026', 'Munich Local Court', 'Case 142 C 9786/25, beck-aktuell.de, in German', 'Three AI logos are not protected because the prompts did not shape the result enough.'],
  ['2026', 'GEMA v. Suno, judgment of 31 July 2026', 'Munich Regional Court I', 'Case 42 O 763/25, not final when announced', 'Training and output of musical works without a licence prohibited.'],
  ['2026', 'ChatGPT 5.2 vs Gemini 3.1 vs Claude 4.6 for Web Design', 'UX Planet', 'uxplanet.org, 2026', 'Source of the “Foodiez” specification prompt in chapter 04.'],
  ['2026', 'Design und künstliche Intelligenz (Design and Artificial Intelligence)', 'Thomas Hinz', 'Lecture notes, Karlsruhe University of Applied Sciences, as of 12/2026, in German', 'Basis of this learning module.'],
  ['Spec', 'C2PA Technical Specification', 'Coalition for Content Provenance and Authenticity', 'c2pa.org', 'Standard for signed provenance information (Content Credentials).'],
  ['Online', 'Images Tutorial and Alt Decision Tree', 'W3C Web Accessibility Initiative', 'w3.org/WAI/tutorials/images', 'Decision aid for alt texts according to the function of the image.'],
  ['Online', 'Understanding SC 2.5.8: Target Size (Minimum)', 'W3C Web Accessibility Initiative', 'w3.org/WAI/WCAG22/Understanding', 'Minimum size for touch and click targets in WCAG 2.2.'],
  ['Online', 'A Design Turn', 'Jon Kolko', 'jonkolko.com', 'Essay on the shift of the design role from craft to cultural technique.'],
  ['Online', 'One Useful Thing', 'Ethan Mollick', 'oneusefulthing.org', 'Newsletter with practical articles on working with AI.']
];
const BIKE = 'Photo of a young woman with short red hair in a mustard yellow raincoat standing next to her dark green city bicycle on a cobblestone street. … No logos, no readable text.';
const CREDITS = [
  ['Hero video (home page)', 'Magnific, Kling 2.5, 5 s, 720p', 'Start frame: chapter image “Introduction”. “The two students calmly look at the image variants on the monitor, the young woman points at one picture and smiles … slow gentle camera push-in”. Compressed with ffmpeg.'],
  ['Director’s desk and exercise 3 (six images)', 'Magnific, auto mode, 3:2, seed 4242', BIKE + ' Each image extended with the part shown on the director’s desk.'],
  ['Teapot, original image', 'Magnific, auto mode, 4:3', '“Photo: a light grey ceramic teapot on a wooden kitchen table, next to it a crumpled paper napkin and a clear plastic water bottle, soft neutral daylight …”'],
  ['Teapot, five edits', 'Magnific: Ideogram 4.5 Precise Edit, Remove background, Relight, Expand, Upscaler', 'Settings: see chapter 07. No manual post-processing, so that the errors remain visible.'],
  ['Teapot, layers and lid knob', 'Magnific, Nano Banana 3 (beta), 1K, 4:3, 11 December 2026', 'Prompts: see chapter 07. No manual post-processing.'],
  ['Café scene (exercise 4)', 'Magnific, auto mode, 3:2', '“Photo in a cozy café: close-up of a barista’s two hands, one holding a metal milk jug and pouring milk into a cappuccino cup … a waiter in the background carries three glasses, behind them a chalkboard with the handwritten German text …”'],
  ['Field test A, B, C (chapter 05)', 'Magnific, Seedream 5 Pro and Magnific One, 21 October 2026', 'From the lecture notes “Design und künstliche Intelligenz”; prompts (in German, translated) in the chapter.'],
  ['Chapter, exercise and tile images', 'Magnific, auto mode, 16:9', 'One prompt per image in English, always with “no logos, no readable text”. One run, selection after visual inspection, scaled down with sips.'],
  ['Exercise images 7 and 8', 'Crops of existing images, sips', 'Exercise 7: image B from the field test (chapter 05), cropped to 16:9. Exercise 8: crop of the chapter image “Law, ethics, role”.'],
  ['Chapter image “Prompting as briefing”', 'Magnific, auto mode, 16:9, second run', 'In the first image the designer had no neck, a typical anatomy error that was overlooked during visual inspection. Regenerated from a side perspective with the addition “head, neck and shoulders clearly visible and anatomically correct”.']
];
function initLit() {
  $('#lit').innerHTML = LIT.map(([y, t, by, pub, d]) => `<div class="lit-item"><span class="yr">${y}</span><div><h3>${esc(t)}</h3><div class="by">${esc(by)} · ${esc(pub)}</div><p>${esc(d)}</p></div></div>`).join('');
  $('#credits').innerHTML = CREDITS.map(([a, b, c]) => `<tr><td><strong>${esc(a)}</strong></td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('');
}

/* ================================================================
   Index of terms
   ================================================================ */
const GL = [
  ['Alt text', 'Accessibility', 'Text alternative for an image. Depending on its function: informative, functional, decorative (empty) or complex.', 'appdesign'],
  ['Autoregressive image generation', 'Models', 'The image is created piece by piece like text instead of by denoising. Known since DALL·E 1 (2021) and Parti (2022), widely used since 2025 by multimodal chat models such as GPT Image or Gemini.', 'modelle'],
  ['Bias', 'Ethics', 'Distortion caused by the training data, for example stereotypical depictions of professions or origin.', 'recht'],
  ['Focal length', 'Visual language', 'Determines angle of view and effect: 24 mm wide and spatial, 85 mm narrow and compressing.', 'regie'],
  ['C2PA', 'Law', 'Open standard for cryptographically signed provenance information in media files.', 'recht'],
  ['ComfyUI', 'Tools', 'Node-based editor for local image generation with Stable Diffusion or FLUX.', 'workflows'],
  ['Confident wrong output', 'Judging', 'A result that looks convincing and is nevertheless wrong.', 'bewertung'],
  ['Content Credentials', 'Law', 'Proof of provenance according to C2PA that some tools attach to images automatically.', 'recht'],
  ['Creative direction', 'Role', 'The new role of designers: commissioning, selecting, checking and taking responsibility.', 'einleitung'],
  ['Deepfake', 'Law', 'AI-generated or manipulated image, audio or video content that resembles existing persons, objects, places, entities or events and would falsely appear authentic (Art. 3(60) AI Act). Deployers must disclose it.', 'recht'],
  ['Diffusion', 'Models', 'A method that creates an image from noise in many steps.', 'modelle'],
  ['GDPR', 'Law', 'General Data Protection Regulation. Applies as soon as photos of people or customer data are uploaded to an AI tool.', 'recht'],
  ['Double Diamond', 'Process', 'Process model with the phases Discover, Define, Develop and Deliver.', 'prozess'],
  ['Examples (MARE)', 'Prompting', 'Building block of the MARE principle: examples or reference images for style and form.', 'prompting'],
  ['Layer decomposition', 'Editing', 'Splitting a flat image into layers for background, objects and text. The AI invents the hidden areas in the process.', 'bearbeitung'],
  ['Cutting out', 'Editing', 'Separating the subject from the background, for example for product photos.', 'bearbeitung'],
  ['Golden hour', 'Visual language', 'Warm, low-angle light shortly after sunrise or before sunset.', 'regie'],
  ['Hallucination', 'Models', 'Plausible but false output of an AI model.', 'modelle'],
  ['High-key', 'Visual language', 'Bright, almost shadowless lighting.', 'regie'],
  ['Human in the loop', 'Process', 'A person checks and decides at defined points in an AI workflow.', 'appdesign'],
  ['Inpainting', 'Editing', 'Regenerating a masked area of an image according to a prompt.', 'bearbeitung'],
  ['Keyframe', 'Tools', 'Start or end frame that sets corner points of the movement in video AI.', 'regie'],
  ['Jagged frontier', 'Models', 'The jagged performance boundary of AI: strong at some hard tasks, weak at some easy ones.', 'modelle'],
  ['AI Act', 'Law', 'EU Regulation 2024/1689. Art. 50 sets out transparency obligations: machine-readable marking by providers, disclosure of deepfakes and certain texts by deployers.', 'recht'],
  ['Latent space', 'Models', 'Compressed space of meaning in which similar concepts lie close together.', 'modelle'],
  ['LoRA', 'Tools', 'Low-rank adaptation: a small add-on model that teaches an image model a style, a product or a character.', 'workflows'],
  ['Low-key', 'Visual language', 'Dark lighting with lots of shadow and few lights.', 'regie'],
  ['Specification prompt', 'Prompting', 'A long prompt that dictates every detail. Today often replaced by a shorter briefing with context and acceptance criteria.', 'prompting'],
  ['MARE principle', 'Prompting', 'Motivation, assignment, result, examples (from the German Motivation, Aufgabe, Resultat, Exempel), optionally extended by role and additional info.', 'prompting'],
  ['Model Context Protocol (MCP)', 'Tools', 'Open standard through which language models control external tools.', 'workflows'],
  ['Outpainting', 'Editing', 'Extending an image beyond its edge.', 'bearbeitung'],
  ['Prompt', 'Prompting', 'An instruction to an AI model. At best, a precise briefing.', 'prompting'],
  ['Relighting', 'Editing', 'Changing the light direction and lighting mood of an image afterwards.', 'bearbeitung'],
  ['Rim light', 'Visual language', 'Light from behind that puts a glowing rim around the subject.', 'regie'],
  ['Depth of field', 'Visual language', 'The area that appears sharp. A wide aperture and a long focal length reduce it.', 'regie'],
  ['Seed', 'Tools', 'Starting value of the random noise. The same seed and the same settings produce a similar image.', 'workflows'],
  ['Style reference', 'Tools', 'A reference image that sets the style of a generation.', 'workflows'],
  ['Token', 'Models', 'The smallest unit a language model processes, such as a word or part of a word.', 'modelle'],
  ['Touch target', 'Accessibility', 'Tappable area. WCAG 2.2 requires at least 24 × 24 CSS pixels, iOS recommends 44 pt, Android 48 dp.', 'appdesign'],
  ['Top shot', 'Visual language', 'Shot vertically from above. Looks graphic and analytical.', 'regie'],
  ['UWG', 'Law', 'German Act against Unfair Competition. Invented reviews or testimonials count as misleading advertising.', 'prompting'],
  ['Video prompt', 'Prompting', 'Director’s instruction for video AI: subject, scene, look, camera and sound, often with time stamps.', 'regie'],
  ['WCAG 2.2', 'Accessibility', 'Web accessibility guidelines with the principles perceivable, operable, understandable and robust. AA is the target level.', 'appdesign'],
  ['Upscaling', 'Editing', 'Increasing the resolution. AI upscalers also add details in the process.', 'bearbeitung'],
  ['Copyright (section 2 UrhG)', 'Law', 'German copyright law protects only personal intellectual creations. Pure AI output is generally not protected.', 'recht'],
  ['Three-second test', 'Judging', 'What sticks after looking for three seconds? Checks hierarchy and effect.', 'bewertung']
];
function initGlossar() {
  const ALL = 'All';
  const cats = [ALL, ...[...new Set(GL.map((g) => g[1]))].sort((a, b) => a.localeCompare(b, 'en'))];
  let cat = ALL, q = '';
  $('#gl-cats').innerHTML = cats.map((c) => `<button type="button" class="chip" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  const norm = (s) => s.toLowerCase();
  const letterOf = (t) => (/^[0-9]/.test(t) ? '#' : t[0].toUpperCase());
  const render = () => {
    const list = GL.filter((g) => (cat === ALL || g[1] === cat) && (!q || norm(g[0] + ' ' + g[2]).includes(norm(q)))).sort((a, b) => a[0].localeCompare(b[0], 'en'));
    const letters = [...new Set(list.map((g) => letterOf(g[0])))];
    $('#gl-count').textContent = `${list.length} ${list.length === 1 ? 'term' : 'terms'}`;
    $('#gl-az').innerHTML = '#ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((L) => letters.includes(L) ? `<a href="#" data-jump="${L === '#' ? 'num' : L}">${L}</a>` : `<span aria-hidden="true">${L}</span>`).join('');
    if (!list.length) { $('#gl-list').innerHTML = '<p class="gl-empty">No term found. Check the spelling or choose “All”.</p>'; return; }
    let html = '', last = '';
    for (const [t, c, d, p] of list) {
      const L = letterOf(t);
      if (L !== last) { html += `<div class="gl-letter" id="gl-${L === '#' ? 'num' : L}">${L}</div>`; last = L; }
      html += `<div class="gl-item"><div><h3>${esc(t)}</h3><span class="cat">${esc(c)}</span></div><div><p>${esc(d)}</p><p class="see">→ <a href="#${p}">${esc(pageById(p).t)}</a></p></div></div>`;
    }
    $('#gl-list').innerHTML = html;
  };
  $('#gl-cats').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; pressGroup($('#gl-cats'), b); render(); });
  $('#gl-search').addEventListener('input', (e) => { q = e.target.value.trim(); render(); });
  $('#gl-az').addEventListener('click', (e) => { const a = e.target.closest('[data-jump]'); if (!a) return; e.preventDefault(); const t = $('#gl-' + a.dataset.jump); if (t) { t.setAttribute('tabindex', '-1'); t.scrollIntoView({ behavior: RM.matches ? 'auto' : 'smooth', block: 'start' }); t.focus({ preventScroll: true }); } });
  render();
}

/* ================================================================
   Start
   ================================================================ */
function initExercises() {
  selectExercise({ key: 'fr', list: '#fr-list', check: '#fr-check', reset: '#fr-reset', fb: '#fr-fb', items: FR_ITEMS, opts: FR_OPTS, pass: 8, ex: 'ue-frontier',
    okText: 'You judge well where AI helps and where you need to look closely.', badText: 'Read about the jagged frontier in chapter 02 again: what seems hard often works, what seems easy does not always.' });
  selectExercise({ key: 'mr', list: '#mr-list', check: '#mr-check', reset: '#mr-reset', fb: '#mr-fb', items: MR_ITEMS, opts: MR_OPTS, pass: 6, ex: 'ue-mare',
    okText: 'You recognise the building blocks of a good briefing.', badText: 'Ask for each sentence: why (motivation), what (assignment), in what form (result), following what (examples)?' });
  selectExercise({ key: 'km', list: '#km-list', check: '#km-check', reset: '#km-reset', fb: '#km-fb', items: KM_ITEMS, opts: KM_OPTS, pass: 5, ex: 'ue-kamera',
    okText: 'You read camera and lighting language confidently.', badText: 'Pay attention to spatial depth (focal length), blur (aperture), angle of view and the distribution of light and dark.',
    render: (it, i, st) => { const k = KAM.find((x) => x.id === it[0]); return `<div class="ki-ex-item" data-i="${i}"><img src="${MEDIA}${k.id}.webp" alt="Image ${i + 1}: woman in a yellow rain jacket with a green bicycle" loading="lazy" width="1200" height="805"><h3>Image ${i + 1}</h3>${selectHtml(i, KM_OPTS, st[i], 'Instruction for image ' + (i + 1))}<div class="why" hidden></div></div>`; } });
  selectExercise({ key: 'bb', list: '#bb-list', check: '#bb-check', reset: '#bb-reset', fb: '#bb-fb', items: BB_ITEMS, opts: BB_OPTS, pass: 6, ex: 'ue-bearbeitung',
    okText: 'You choose suitable techniques and recognise when an edit distorts the message.', badText: 'Remember the guiding principle: improving yes, falsifying product identity and documentary truth no.' });
  selectExercise({ key: 'sp', list: '#sp-list', check: '#sp-check', reset: '#sp-reset', fb: '#sp-fb', items: SP_ITEMS, opts: SP_OPTS, pass: 6, ex: 'ue-briefing',
    okText: 'You separate the obvious from what only your project knows and recognise where the model would invent things.', badText: 'Ask for each instruction: does the model deliver this anyway? Do only I know this? Would the model have to invent something for it?' });
  selectExercise({ key: 'vo', list: '#vo-list', check: '#vo-check', reset: '#vo-reset', fb: '#vo-fb', items: VO_ITEMS, opts: VO_OPTS, pass: 6, ex: 'ue-veroeffentlichen',
    okText: 'You ask the right questions about copyright, data protection and labelling before a sign-off.', badText: 'Reread the sections on copyright, court decisions, data protection and Art. 50 in chapter 10.' });
}
function boot() {
  renderNav();
  renderTiles();
  renderPagers();
  const inits = [initHero, initDiffusion, initToken, initProzess, initBuilder, initRegie, initThree, initBA, initAlt, initExercises, initFehler, initDoku, initQuiz, initLit, initGlossar];
  // An error in one demo should not break the whole module
  for (const f of inits) { try { f(); } catch (err) { console.error(f.name, err); } }
  updateProgress();
  // Attach column headers as labels to each cell so that tables remain readable as cards on phones
  for (const t of $$('.table-wrap table')) {
    const heads = $$('thead th', t).map((th) => th.textContent.trim());
    for (const tr of $$('tbody tr', t)) [...tr.children].forEach((td, i) => { if (heads[i]) td.dataset.label = heads[i]; });
  }
  const closeNav = () => { $('#app').classList.remove('nav-open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); $('#menu-btn').setAttribute('aria-label', 'Open navigation'); };
  $('#menu-btn').addEventListener('click', () => {
    const open = $('#app').classList.toggle('nav-open');
    $('#menu-btn').setAttribute('aria-expanded', String(open));
    $('#menu-btn').setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  document.addEventListener('click', (e) => {
    if ($('#app').classList.contains('nav-open') && !e.target.closest('#sidebar') && !e.target.closest('#menu-btn')) closeNav();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#app').classList.contains('nav-open')) { closeNav(); $('#menu-btn').focus(); } });
  window.addEventListener('hashchange', route);
  route();
}
boot();
})();
