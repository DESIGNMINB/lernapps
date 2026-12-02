/* Lernmodul 13 · Campus Bike – durchgängiges, fiktives Praxisbeispiel
   Eine kleine, tatsächlich funktionierende Web-App im Smartphone-Rahmen.
   CB.mount(root, opts) → Controller
   opts.mode: 'static' (Entwurf ohne Interaktion) | 'clickable' (Klickprototyp, keine Logik) | 'app' (funktionsfähig)
   opts.flags: absichtlich eingebaute Fehler (bug*) und Gestaltungsmängel (flaw*) für Debugging- und Audit-Labor
   opts.storeKey: Schlüssel für die gespeicherte Reservierung (localStorage über VC.store)
   Alle Stationen, Räder und Personen sind erfunden. Es gibt keine Karten-API und keinen Server. */
(() => {
'use strict';
const { esc, store } = window.VC;

const TYPES = { stadt: 'Stadtrad', ebike: 'E-Bike', lasten: 'Lastenrad' };
const STATIONS = [
  { id: 'mensa', name: 'Mensa', dist: 120, x: 30, y: 38, bikes: [['ebike', 12, 82], ['ebike', 14, 35], ['stadt', 3], ['stadt', 7]] },
  { id: 'bib', name: 'Bibliothek', dist: 300, x: 62, y: 28, bikes: [['stadt', 21], ['ebike', 18, 64], ['lasten', 2]] },
  { id: 'geb-e', name: 'Gebäude E', dist: 450, x: 74, y: 60, bikes: [['stadt', 9]] },
  { id: 'sport', name: 'Sportzentrum', dist: 650, x: 18, y: 72, bikes: [] },
  { id: 'nord', name: 'Wohnheim Nord', dist: 820, x: 48, y: 12, bikes: [['ebike', 31, 91], ['stadt', 33], ['stadt', 34], ['lasten', 5]] },
  { id: 'bhf', name: 'Haltestelle Campus', dist: 900, x: 86, y: 84, bikes: [['stadt', 40], ['ebike', 41, 22]] }
].map((s) => ({ ...s, bikes: s.bikes.map(([type, n, bat]) => ({ id: `${s.id}-${n}`, n, type, bat })) }));
const RES_MIN = 15;

const ICON = {
  back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
  bike: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5L9 9h6l3.5 7.5M9 9l3 7.5h-.5M14 5h2.5l-1.5 4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5.2-2.8M19 13a10 10 0 0 0-2-1.5M12 20h.01"/></svg>'
};

function availableBikes(st, filter, ignoreFilter) {
  return st.bikes.filter((b) => b.free !== false && (ignoreFilter || filter.type === 'alle' || b.type === filter.type));
}

function mount(root, opts = {}) {
  const mode = opts.mode || 'app';
  const flags = Object.assign({}, opts.flags || {});
  const key = opts.storeKey || 'cb-res';
  const listeners = [];
  // Eigene Kopie der Daten je Instanz, damit Demos sich nicht gegenseitig beeinflussen
  const data = STATIONS.map((s) => ({ ...s, bikes: s.bikes.map((b) => ({ ...b, free: true })) }));
  const S = {
    screen: opts.screen || (mode === 'app' && opts.onboarding ? 'onboarding' : 'list'),
    view: 'list', filter: { type: 'alle', avail: false }, station: 'mensa', bike: null,
    res: [], status: 'idle', msg: '', online: true, serverError: false, onb: 0
  };
  const load = () => {
    const saved = store.get(key, []);
    S.res = flags.bugPersist ? [] : (Array.isArray(saved) ? saved.filter((r) => r.until > Date.now()) : []);
    for (const s of data) for (const b of s.bikes) b.free = !S.res.some((r) => r.bike === b.id);
  };
  const save = () => { if (!flags.bugPersist) store.set(key, S.res); };
  if (mode === 'app') load();

  const emit = (ev, d) => { for (const f of listeners) f(ev, d, S); };
  const st = () => data.find((s) => s.id === S.station);
  const fmtDist = (m) => (m < 1000 ? m + ' m' : (m / 1000).toFixed(1).replace('.', ',') + ' km');

  root.classList.add('cb-host');
  root.innerHTML = `<div class="cb-phone${flags.flawContrast ? ' cb-flaw-contrast' : ''}${flags.flawSmallTarget ? ' cb-flaw-small' : ''}" data-mode="${mode}">
    <div class="cb-status" aria-hidden="true"><span>9:41</span><span class="cb-notch"></span><span>${S.online ? '5G' : '–'}</span></div>
    <div class="cb-screen" tabindex="-1"></div></div>`;
  const screen = root.querySelector('.cb-screen');
  const statusBar = root.querySelector('.cb-status span:last-child');

  /* ---------- Bausteine ---------- */
  const header = (title, back) => `<header class="cb-head">${back ? `<button type="button" class="cb-icon-btn" data-go="${back}" aria-label="Zurück">${ICON.back}</button>` : '<span class="cb-logo" aria-hidden="true">' + ICON.bike + '</span>'}<h3>${esc(title)}</h3>${S.res.length && S.screen !== 'confirm' ? `<button type="button" class="cb-res-pill" data-go="confirm">Reserviert</button>` : ''}</header>`;
  const offlineBanner = () => (!S.online ? `<div class="cb-banner cb-banner-off" role="status">${ICON.wifi}<span>Keine Verbindung. Verfügbarkeiten können veraltet sein. Reservieren ist erst wieder online möglich.</span></div>` : '');
  const availBadge = (n) => flags.flawColorOnly
    ? `<span class="cb-dot ${n ? (n < 2 ? 'few' : 'ok') : 'none'}" aria-hidden="true"></span>`
    : `<span class="cb-avail ${n ? (n < 2 ? 'few' : 'ok') : 'none'}">${n ? n + ' frei' : 'keine frei'}</span>`;
  const chips = () => `<div class="cb-chips" role="group" aria-label="Nach Radtyp filtern">${[['alle', 'Alle'], ['ebike', 'E-Bike'], ['stadt', 'Stadtrad'], ['lasten', 'Lastenrad']].map(([k, l]) => `<button type="button" class="cb-chip" data-filter="${k}" aria-pressed="${S.filter.type === k}">${l}</button>`).join('')}
    <label class="cb-check"><input type="checkbox" data-avail ${S.filter.avail ? 'checked' : ''}> nur verfügbar</label></div>`;

  /* ---------- Screens ---------- */
  const V = {
    onboarding() {
      const pages = [['Freie Räder auf einen Blick', 'Sehen Sie, an welcher Station gerade Räder frei sind, bevor Sie losgehen.'], ['15 Minuten reservieren', 'Reservieren Sie ein Rad. Es bleibt 15 Minuten für Sie frei.'], ['Einfach stornieren', 'Pläne geändert? Mit einem Tippen geben Sie das Rad wieder frei.']];
      const [t, d] = pages[S.onb];
      return `<div class="cb-onb"><div class="cb-onb-art" aria-hidden="true">${ICON.bike}</div><p class="cb-onb-step">Schritt ${S.onb + 1} von 3</p><h3>${t}</h3><p>${d}</p>
        <div class="cb-onb-dots" aria-hidden="true">${pages.map((_, k) => `<i${k === S.onb ? ' class="on"' : ''}></i>`).join('')}</div>
        <button type="button" class="cb-btn cb-primary" data-onb="next">${S.onb < 2 ? 'Weiter' : 'Los geht’s'}</button><button type="button" class="cb-btn cb-text" data-onb="skip">Überspringen</button></div>`;
    },
    list() {
      let list = data.map((s) => ({ s, n: availableBikes(s, S.filter).length })).filter((o) => !S.filter.avail || o.n > 0).sort((a, b) => a.s.dist - b.s.dist);
      const tabs = `<div class="cb-seg" role="group" aria-label="Ansicht"><button type="button" data-view="list" aria-pressed="${S.view === 'list'}">Liste</button><button type="button" data-view="map" aria-pressed="${S.view === 'map'}">Karte</button></div>`;
      let body;
      if (S.status === 'loading-list') body = `<div class="cb-skel" role="status" aria-label="Stationen werden geladen"><i></i><i></i><i></i></div>`;
      else if (S.status === 'error-list') body = `<div class="cb-empty"><h4>Stationen konnten nicht geladen werden</h4><p>${flags.flawJargon ? 'ERR_503 SERVICE_UNAVAILABLE' : 'Der Dienst antwortet gerade nicht. Bitte versuchen Sie es in einem Moment erneut.'}</p><button type="button" class="cb-btn cb-secondary" data-retry>Erneut versuchen</button></div>`;
      else if (!list.length) body = flags.flawNoEmpty ? '<div class="cb-blank"></div>' : `<div class="cb-empty"><h4>Keine Station passt zum Filter</h4><p>Gerade ist kein ${esc(TYPES[S.filter.type] || 'Rad')} frei. Entfernen Sie den Filter, um alle Stationen zu sehen.</p><button type="button" class="cb-btn cb-secondary" data-filter="alle">Filter zurücksetzen</button></div>`;
      else if (S.view === 'map') body = mapView(list);
      else body = `<ul class="cb-list">${list.map(({ s, n }) => `<li><button type="button" class="cb-card" data-station="${s.id}" ${flags.flawDivButton ? 'data-flaw="card"' : ''}><span class="cb-card-main"><b>${esc(s.name)}</b><small>${fmtDist(s.dist)} entfernt</small></span>${availBadge(n)}</button></li>`).join('')}</ul>`;
      return header('Stationen') + offlineBanner() + `<div class="cb-pad">${flags.flawNoLabel ? '<input class="cb-search" type="search" placeholder="Station suchen">' : '<label class="cb-search-l"><span class="cb-vh">Station suchen</span><input class="cb-search" type="search" placeholder="Station suchen" data-search></label>'}${tabs}${chips()}</div><div class="cb-body">${body}</div>`;
    },
    station() {
      const s = st();
      const bikes = availableBikes(s, S.filter, !!flags.bugFilter);
      const all = availableBikes(s, { type: 'alle' });
      let body;
      if (!all.length) {
        const next = data.filter((x) => x.id !== s.id && availableBikes(x, { type: 'alle' }).length).sort((a, b) => a.dist - b.dist)[0];
        body = `<div class="cb-empty"><h4>Gerade keine Räder frei</h4><p>An dieser Station ist im Moment kein Rad verfügbar.${next ? ` Nächste Station mit freien Rädern: <b>${esc(next.name)}</b>, ${fmtDist(next.dist)}.` : ''}</p>${next ? `<button type="button" class="cb-btn cb-secondary" data-station="${next.id}">${esc(next.name)} öffnen</button>` : ''}</div>`;
      } else if (!bikes.length) {
        body = `<div class="cb-empty"><h4>Kein ${esc(TYPES[S.filter.type])} frei</h4><p>Hier sind ${all.length} andere Räder verfügbar.</p><button type="button" class="cb-btn cb-secondary" data-filter="alle">Alle Räder zeigen</button></div>`;
      } else {
        body = `<fieldset class="cb-bikes"><legend>Rad auswählen</legend>${bikes.map((b) => `<label class="cb-bike"><input type="radio" name="bike-${key}" value="${b.id}" ${S.bike === b.id ? 'checked' : ''}><span class="cb-bike-i">${ICON.bike}</span><span><b>${TYPES[b.type]} ${b.n}</b>${b.bat ? `<small>Akku ${b.bat} %</small>` : '<small>ohne Motor</small>'}</span></label>`).join('')}</fieldset>`;
      }
      const sel = S.bike && bikes.some((b) => b.id === S.bike);
      const loading = S.status === 'loading';
      const err = S.status === 'error' ? `<div class="cb-banner cb-banner-err" role="alert"><span>${flags.flawJargon ? 'ERR_409 CONFLICT' : esc(S.msg)}</span></div>` : '';
      const btnLabel = loading ? 'Wird reserviert …' : S.res.length && !flags.bugDouble ? 'Bereits ein Rad reserviert' : 'Reservieren';
      const disabled = !sel || loading || !S.online || (S.res.length && !flags.bugDouble);
      const hint = !S.online ? 'Ohne Verbindung nicht möglich.' : S.res.length && !flags.bugDouble ? 'Sie können ein Rad gleichzeitig reservieren.' : !sel && bikes.length ? 'Wählen Sie zuerst ein Rad aus.' : '';
      const btn = flags.flawDivButton
        ? `<div class="cb-btn cb-primary${disabled ? ' is-disabled' : ''}" data-reserve data-flaw="reserve">${btnLabel}</div>`
        : `<button type="button" class="cb-btn cb-primary" data-reserve ${disabled ? 'aria-disabled="true"' : ''}>${loading && !flags.flawNoFeedback ? '<span class="cb-spin" aria-hidden="true"></span>' : ''}${flags.flawNoFeedback && loading ? 'Reservieren' : btnLabel}</button>`;
      return header(s.name, 'list') + offlineBanner() + `<div class="cb-body cb-pad"><p class="cb-meta">${ICON.pin}<span>${fmtDist(s.dist)} entfernt · ${all.length} ${all.length === 1 ? 'Rad' : 'Räder'} frei</span></p>${S.filter.type !== 'alle' ? `<p class="cb-filter-note">Filter: ${TYPES[S.filter.type]}</p>` : ''}${body}</div>
        ${all.length ? `<div class="cb-foot">${err}${btn}${hint ? `<p class="cb-hint" id="cb-hint-${key}">${hint}</p>` : ''}</div>` : ''}`;
    },
    confirm() {
      if (!S.res.length) {
        return header('Meine Reservierung', 'list') + `<div class="cb-body cb-pad"><div class="cb-empty"><h4>Keine aktive Reservierung</h4><p>Wählen Sie eine Station und ein freies Rad, um es 15 Minuten zu reservieren.</p><button type="button" class="cb-btn cb-primary" data-go="list">Stationen ansehen</button></div></div>`;
      }
      const r = S.res[S.res.length - 1], s = data.find((x) => x.id === r.station), b = s.bikes.find((x) => x.id === r.bike);
      const left = Math.max(0, r.until - Date.now()), mm = Math.floor(left / 60000), ss = Math.floor((left % 60000) / 1000);
      return header('Meine Reservierung', 'list') + `<div class="cb-body cb-pad"><div class="cb-success" ${S.justReserved && !flags.flawNoFeedback ? 'role="status"' : ''}>${flags.flawNoFeedback ? '' : '<span class="cb-check-i" aria-hidden="true">✓</span><h4>Reserviert</h4>'}<p><b>${TYPES[b.type]} ${b.n}</b> an Station <b>${esc(s.name)}</b></p>
        <p class="cb-count" aria-label="Noch ${mm} Minuten reserviert"><span data-countdown>${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}</span><small>bleibt das Rad für Sie frei</small></p></div>
        ${S.res.length > 1 ? `<p class="cb-warn">Achtung: ${S.res.length} Reservierungen gleichzeitig aktiv.</p>` : ''}
        ${S.confirmCancel ? `<div class="cb-dialog" role="alertdialog" aria-labelledby="cb-dlg-${key}"><p id="cb-dlg-${key}">Reservierung wirklich stornieren? Das Rad wird sofort für andere freigegeben.</p><div class="cb-row"><button type="button" class="cb-btn cb-danger" data-cancel="yes">Stornieren</button><button type="button" class="cb-btn cb-secondary" data-cancel="no">Behalten</button></div></div>`
          : `<button type="button" class="cb-btn cb-secondary" data-cancel="ask">Reservierung stornieren</button>`}</div>`;
    }
  };
  function mapView(list) {
    return `<div class="cb-map" role="group" aria-label="Campusplan mit Stationen (fiktiv)"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="100" class="cb-map-bg"/><path d="M0 50 H100 M50 0 V100 M10 90 L90 10" class="cb-map-road"/><rect x="22" y="44" width="16" height="10" class="cb-map-b"/><rect x="56" y="16" width="14" height="10" class="cb-map-b"/><rect x="66" y="64" width="16" height="12" class="cb-map-b"/><rect x="8" y="76" width="18" height="12" class="cb-map-b"/><rect x="40" y="2" width="18" height="6" class="cb-map-b"/><circle cx="50" cy="50" r="6" class="cb-map-green"/></svg>
      ${list.map(({ s, n }) => `<button type="button" class="cb-pin ${n ? (n < 2 ? 'few' : 'ok') : 'none'}" style="left:${s.x}%;top:${s.y}%" data-station="${s.id}" aria-label="${esc(s.name)}, ${n ? n + ' frei' : 'keine frei'}">${flags.flawColorOnly ? '' : n}</button>`).join('')}
      <span class="cb-map-note">Fiktiver Campusplan, keine Karten-API</span></div>`;
  }

  /* ---------- Rendern ---------- */
  let timer = null;
  function render(focusSel) {
    statusBar.textContent = S.online ? '5G' : 'offline';
    screen.innerHTML = V[S.screen] ? V[S.screen]() : V.list();
    screen.dataset.screen = S.screen;
    clearInterval(timer);
    if (S.screen === 'confirm' && S.res.length && mode === 'app') {
      timer = setInterval(() => {
        if (!root.isConnected) { clearInterval(timer); return; }
        const r = S.res[S.res.length - 1]; if (!r) return;
        const left = r.until - Date.now();
        if (left <= 0) { S.res = S.res.filter((x) => x !== r); freeBike(r.bike, true); save(); S.msg = ''; render(); emit('expired', r); return; }
        const c = screen.querySelector('[data-countdown]'); if (c) c.textContent = String(Math.floor(left / 60000)).padStart(2, '0') + ':' + String(Math.floor((left % 60000) / 1000)).padStart(2, '0');
      }, 1000);
    }
    if (mode === 'static') for (const el of screen.querySelectorAll('button, input, a, [tabindex]')) { el.setAttribute('tabindex', '-1'); el.setAttribute('aria-hidden', 'true'); }
    if (focusSel) { const f = screen.querySelector(focusSel); if (f) f.focus(); }
    emit('render', S.screen);
  }
  function freeBike(id, v) { for (const s of data) for (const b of s.bikes) if (b.id === id) b.free = v; }
  function go(scr) { S.screen = scr; S.status = S.status === 'loading' ? 'idle' : (S.status === 'error' ? 'idle' : S.status); S.justReserved = false; S.confirmCancel = false; render('h3'); const h = screen.querySelector('h3'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } }

  function reserve() {
    const s = st(), b = s.bikes.find((x) => x.id === S.bike);
    if (!b || S.status === 'loading' || !S.online || (S.res.length && !flags.bugDouble)) return;
    if (!flags.bugDouble) S.status = 'loading';
    render();
    emit('reserve-start', b.id);
    const finish = () => {
      if (S.serverError) { S.status = 'error'; S.msg = 'Das Rad wurde gerade von jemand anderem reserviert. Bitte wählen Sie ein anderes Rad.'; freeBike(b.id, false); S.bike = null; render('[data-reserve]'); emit('reserve-error', b.id); return; }
      S.res.push({ station: s.id, bike: b.id, until: Date.now() + RES_MIN * 60000 });
      freeBike(b.id, false); save(); S.status = 'idle'; S.bike = null; S.justReserved = true; S.screen = 'confirm'; render('h4'); emit('reserved', b.id);
      if (S.res.length > 1) emit('double', S.res.length);
    };
    if (mode === 'app') setTimeout(finish, flags.bugDouble ? 50 : 900); else finish();
  }

  /* ---------- Ereignisse ---------- */
  root.addEventListener('click', (e) => {
    if (mode === 'static') return;
    const t = e.target.closest('[data-go],[data-station],[data-filter],[data-view],[data-reserve],[data-cancel],[data-onb],[data-retry]');
    if (!t || !root.contains(t)) return;
    if (mode === 'clickable') {
      // Klickprototyp: Hotspots wechseln Screens, aber nichts wird berechnet oder gespeichert
      if (t.dataset.go) go(t.dataset.go);
      else if (t.dataset.station) { S.station = t.dataset.station; go('station'); }
      else if (t.dataset.reserve !== undefined) { S.screen = 'confirm'; S.res = [{ station: S.station, bike: st().bikes[0] ? st().bikes[0].id : 'mensa-12', until: Date.now() + RES_MIN * 60000 }]; render('h3'); }
      else if (t.dataset.cancel) { S.res = []; go('list'); }
      else if (t.dataset.view) { S.view = t.dataset.view; render(`[data-view="${S.view}"]`); }
      emit('hotspot', t.dataset);
      return;
    }
    if (t.dataset.onb) { if (t.dataset.onb === 'next' && S.onb < 2) { S.onb++; render('[data-onb="next"]'); } else go('list'); return; }
    if (t.dataset.go) { go(t.dataset.go); return; }
    if (t.dataset.station) { S.station = t.dataset.station; S.bike = null; go('station'); emit('open-station', S.station); return; }
    if (t.dataset.filter) { S.filter.type = t.dataset.filter; render(`[data-filter="${S.filter.type}"]`); emit('filter', S.filter.type); return; }
    if (t.dataset.view) { S.view = t.dataset.view; render(`[data-view="${S.view}"]`); return; }
    if (t.dataset.retry !== undefined) { S.status = 'loading-list'; render(); setTimeout(() => { S.status = 'idle'; render(); }, 700); return; }
    if (t.dataset.reserve !== undefined) {
      if (t.getAttribute('aria-disabled') === 'true' || t.classList.contains('is-disabled')) { const h = screen.querySelector('.cb-hint'); if (h) { h.classList.remove('cb-pulse'); void h.offsetWidth; h.classList.add('cb-pulse'); } return; }
      reserve(); return;
    }
    if (t.dataset.cancel === 'ask') { S.confirmCancel = true; render('[data-cancel="no"]'); return; }
    if (t.dataset.cancel === 'no') { S.confirmCancel = false; render('[data-cancel="ask"]'); return; }
    if (t.dataset.cancel === 'yes') {
      const r = S.res.pop(); if (r && !flags.bugCancel) freeBike(r.bike, true);
      save(); S.confirmCancel = false; S.screen = 'list'; render('h3'); emit('cancelled', r && r.bike);
    }
  });
  root.addEventListener('change', (e) => {
    if (mode !== 'app') return;
    if (e.target.matches('[data-avail]')) { S.filter.avail = e.target.checked; render('[data-avail]'); }
    if (e.target.name === 'bike-' + key) { S.bike = e.target.value; S.status = S.status === 'error' ? 'idle' : S.status; render(`input[value="${S.bike}"]`); emit('select-bike', S.bike); }
  });

  render();
  return {
    el: root, state: S, data, flags,
    on(f) { listeners.push(f); },
    render,
    set(patch) { Object.assign(S, patch); render(); },
    setFlags(patch) { Object.assign(flags, patch); root.querySelector('.cb-phone').classList.toggle('cb-flaw-contrast', !!flags.flawContrast); root.querySelector('.cb-phone').classList.toggle('cb-flaw-small', !!flags.flawSmallTarget); render(); },
    setOnline(v) { S.online = v; if (S.status === 'loading') S.status = 'idle'; render(); emit(v ? 'online' : 'offline'); },
    setServerError(v) { S.serverError = v; },
    reload() { S.screen = 'list'; S.status = 'idle'; for (const s of data) for (const b of s.bikes) b.free = true; load(); render(); emit('reload'); },
    reset() { store.del(key); S.res = []; S.filter = { type: 'alle', avail: false }; S.bike = null; S.status = 'idle'; S.screen = 'list'; S.onb = 0; for (const s of data) for (const b of s.bikes) b.free = true; render(); emit('reset'); },
    expireNow() { const r = S.res[S.res.length - 1]; if (r) { r.until = Date.now() + 1500; save(); } },
    count(stationId) { const s = data.find((x) => x.id === stationId); return availableBikes(s, { type: 'alle' }).length; },
    // Für automatisierte Regressionstests im Debugging-Labor
    test: { availableBikes, STATIONS: data }
  };
}

window.CB = { mount, TYPES, STATIONS };
})();
