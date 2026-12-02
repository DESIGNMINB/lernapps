/* Lernmodul 14 · Werkzeuge: Briefing Builder, Spec-Builder kompakt, Vorlagenbibliothek, Checklisten,
   Project Lab (UX Implementation Package) mit Markdown- und ZIP-Export */
(() => {
'use strict';
const VC = window.VC, D = window.VC_DATA;
const { $, $$, esc, store, toast, download, copy, markDone } = VC;
const VAGUE = ['schnell', 'einfach', 'intuitiv', 'schön', 'modern', 'benutzerfreundlich', 'cool', 'optimal', 'ansprechend', 'nutzerfreundlich'];

/* ================================================================
   Briefing Builder (20 Felder, 6 Schritte) und kompakte Fassung
   ================================================================ */
const ALL_FIELDS = D.BUILDER.steps.flatMap((s) => s.f);
function toMarkdown(v, fields, opts = {}) {
  const title = (v.title || '').trim() || 'Unbenanntes Projekt';
  let md = `# Projektspezifikation: ${title}\n\n> Erstellt mit dem UX Coding Briefing Builder (Lernmodul 14 · UX & Vibe Coding). Stand: ${new Date().toLocaleDateString('de-DE')}\n\n`;
  md += D.BUILDER.preamble + '\n\n';
  for (const [k, l] of fields) {
    if (k === 'title') continue;
    const t = (v[k] || '').trim();
    md += `## ${l}\n\n${t ? t.split('\n').map((x) => (opts.lists && /^(MUSS|SOLL|KANN|Als |Gegeben|\d+\.)/.test(x) ? '- ' + x : x)).join('\n') : '_Offen – bitte ergänzen oder vom KI-Werkzeug als offene Frage markieren lassen._'}\n\n`;
  }
  return md.trim() + '\n';
}
function fromMarkdown(text, fields) {
  const v = {};
  const t = text.match(/^#\s+Projektspezifikation:\s*(.+)$/m); if (t) v.title = t[1].trim();
  const parts = text.split(/^##\s+/m).slice(1);
  for (const p of parts) {
    const nl = p.indexOf('\n'), head = p.slice(0, nl).trim(), body = p.slice(nl + 1).trim();
    const f = fields.find((x) => x[1].toLowerCase() === head.toLowerCase());
    if (f && !/^_Offen/.test(body)) v[f[0]] = body.replace(/^- (?=(MUSS|SOLL|KANN|Als |Gegeben|\d+\.))/gm, '');
  }
  return v;
}
function builder(root, opts) {
  const key = opts.key, compact = !!opts.compact;
  const steps = compact ? [{ t: 'Spezifikation', f: opts.fields.map((k) => ALL_FIELDS.find((f) => f[0] === k)) }] : D.BUILDER.steps;
  const fields = steps.flatMap((s) => s.f);
  let v = store.get(key, {}), step = compact ? 0 : Math.min(store.get(key + '-step', 0), steps.length - 1);
  root.innerHTML = `${compact ? '' : '<ol class="vc-steps-nav" data-nav aria-label="Schritte des Builders"></ol>'}
    <div class="vc-bld"><form class="vc-bld-form" data-form onsubmit="return false"></form>
    <div class="vc-bld-prev"><div class="demo-head" style="margin:0"><b>Live-Vorschau (Markdown)</b><span class="small muted" data-count></span></div><pre class="vc-pre" data-md aria-label="Vorschau der Spezifikation" tabindex="0"></pre>
      <ul class="vc-warnlist" data-warn aria-live="polite"></ul>
      <div class="vc-btnrow"><button type="button" class="btn btn-sm btn-primary" data-a="copy">In Zwischenablage kopieren</button><button type="button" class="btn btn-sm" data-a="dl">Als Markdown herunterladen</button></div>
      <div class="vc-btnrow"><button type="button" class="btn btn-sm" data-a="example">Campus-Bike-Beispiel laden</button><label class="btn btn-sm vc-file">Spezifikation importieren<input type="file" accept=".md,.markdown,.txt,.json,text/markdown,application/json" data-a="import"></label><button type="button" class="btn btn-sm vc-danger" data-a="reset">Eingaben zurücksetzen</button></div>
      <p class="small muted" style="margin:0">Automatisch lokal gespeichert. Import: eine zuvor exportierte Markdown- oder JSON-Datei.</p></div></div>`;
  const form = $('[data-form]', root);
  const renderNav = () => {
    if (compact) return;
    $('[data-nav]', root).innerHTML = steps.map((s, i) => { const filled = s.f.filter(([k]) => (v[k] || '').trim()).length; return `<li><button type="button" data-step="${i}" ${i === step ? 'aria-current="step"' : ''}><span class="n">${i + 1}</span> ${s.t} <span class="fill">${filled}/${s.f.length}</span></button></li>`; }).join('');
  };
  const renderForm = () => {
    const s = steps[step];
    form.innerHTML = (compact ? '' : `<h3 style="margin:0">Schritt ${step + 1} von ${steps.length}: ${s.t}</h3>`) + s.f.map(([k, l, type, help, ex]) => `<div class="vc-fld"><label for="${key}-${k}">${l}</label><p class="help" id="${key}-${k}-h">${help}</p>${type === 'line' ? `<input type="text" id="${key}-${k}" data-k="${k}" aria-describedby="${key}-${k}-h" value="${esc(v[k] || '')}">` : `<textarea id="${key}-${k}" data-k="${k}" rows="${compact ? 3 : 4}" aria-describedby="${key}-${k}-h">${esc(v[k] || '')}</textarea>`}<details><summary>Beispiel für eine gute Formulierung</summary><p>${esc(ex)}</p></details></div>`).join('')
      + (compact ? '' : `<div class="vc-btnrow"><button type="button" class="btn" data-go="-1" ${step === 0 ? 'disabled' : ''}>← Zurück</button><button type="button" class="btn btn-primary" data-go="1" ${step === steps.length - 1 ? 'disabled' : ''}>Weiter →</button></div>`);
  };
  const renderPrev = () => {
    $('[data-md]', root).textContent = toMarkdown(v, fields, { lists: true });
    const filled = fields.filter(([k]) => (v[k] || '').trim()).length;
    $('[data-count]', root).textContent = `${filled} von ${fields.length} Feldern ausgefüllt`;
    const w = [];
    const vague = fields.filter(([k]) => VAGUE.some((x) => new RegExp('(^|[^a-zäöüß])' + x + '([^a-zäöüß]|$)', 'i').test(v[k] || ''))).map((f) => f[1]);
    if (vague.length) w.push(`Vage Wörter in: ${vague.join(', ')}. Ersetzen Sie sie durch prüfbare Kriterien.`);
    if ((v.ac || '').trim() && !/gegeben/i.test(v.ac)) w.push('Akzeptanzkriterien ohne „Gegeben – Wenn – Dann“: Sind sie prüfbar?');
    if ((v.stories || '').trim() && !/damit/i.test(v.stories)) w.push('User Stories ohne „damit“: Der Nutzen fehlt.');
    if (filled < fields.length) w.push(`${fields.length - filled} Felder sind offen. Sie erscheinen in der Spezifikation als offene Fragen.`);
    $('[data-warn]', root).innerHTML = w.map((x) => `<li>${esc(x)}</li>`).join('');
    renderNav();
  };
  const save = () => { store.set(key, v); if (!compact) store.set(key + '-step', step); };
  root.addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; v[k] = e.target.value; save(); renderPrev(); });
  root.addEventListener('click', (e) => {
    const s = e.target.closest('[data-step]'); if (s) { step = +s.dataset.step; save(); renderForm(); renderNav(); form.querySelector('h3').setAttribute('tabindex', '-1'); form.querySelector('h3').focus(); return; }
    const g = e.target.closest('[data-go]'); if (g) { step = Math.max(0, Math.min(steps.length - 1, step + +g.dataset.go)); save(); renderForm(); renderNav(); const h = form.querySelector('h3'); h.setAttribute('tabindex', '-1'); h.focus(); return; }
    const a = e.target.closest('button[data-a]'); if (!a) return;
    const md = toMarkdown(v, fields, { lists: true }), name = ((v.title || 'spezifikation').toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-').replace(/^-|-$/g, '') || 'spezifikation') + '-spezifikation.md';
    if (a.dataset.a === 'copy') copy(md);
    if (a.dataset.a === 'dl') download(name, md);
    if (a.dataset.a === 'example') {
      if (fields.some(([k]) => (v[k] || '').trim()) && !confirm('Ihre bisherigen Eingaben werden durch das Campus-Bike-Beispiel ersetzt. Fortfahren?')) return;
      v = {}; for (const [k, , , , ex] of fields) v[k] = ex; save(); renderForm(); renderPrev(); toast('Campus-Bike-Beispiel geladen');
    }
    if (a.dataset.a === 'reset') { if (!confirm('Alle Eingaben in diesem Builder löschen?')) return; v = {}; step = 0; save(); renderForm(); renderPrev(); toast('Eingaben zurückgesetzt'); }
  });
  root.addEventListener('change', (e) => {
    if (e.target.dataset.a !== 'import') return;
    const f = e.target.files[0]; if (!f) return;
    f.text().then((t) => {
      let nv = null;
      try { const j = JSON.parse(t); nv = j.felder || j; } catch (err) { nv = fromMarkdown(t, fields); }
      const n = Object.keys(nv || {}).filter((k) => fields.some((x) => x[0] === k)).length;
      if (!n) { toast('Keine passenden Abschnitte gefunden. Importieren Sie eine mit diesem Builder exportierte Datei.'); return; }
      v = {}; for (const [k] of fields) if (nv[k]) v[k] = String(nv[k]); save(); renderForm(); renderPrev(); toast(`${n} Felder importiert`);
      e.target.value = '';
    });
  });
  renderForm(); renderPrev();
  return { get: () => v, md: () => toMarkdown(v, fields, { lists: true }) };
}
VC.builder = builder;

/* ================================================================
   Vorlagenbibliothek
   ================================================================ */
function initTemplates() {
  const root = $('#vc-templates');
  root.innerHTML = `<div class="vc-tpl-filter"><input type="search" data-q placeholder="Vorlage suchen, z. B. Debugging" aria-label="Vorlagen durchsuchen" style="flex:1;min-width:220px"><button type="button" class="btn btn-sm" data-all>Alle Vorlagen herunterladen</button></div><p class="small muted" data-n role="status"></p><div data-list></div>`;
  const full = (t) => `# Vorlage: ${t.t}\n\n**Wann:** ${t.when}\n\n## Vorlage\n\n\`\`\`text\n${t.body}\n\`\`\`\n\n## Beispiel (Campus Bike)\n\n\`\`\`text\n${t.ex}\n\`\`\`\n`;
  const render = (q = '') => {
    const L = D.TEMPLATES.filter((t) => !q || (t.t + ' ' + t.when + ' ' + t.body).toLowerCase().includes(q.toLowerCase()));
    $('[data-n]', root).textContent = `${L.length} von ${D.TEMPLATES.length} Vorlagen`;
    $('[data-list]', root).innerHTML = L.map((t, i) => `<details class="vc-tpl" id="tpl-${t.id}"><summary><span>${String(D.TEMPLATES.indexOf(t) + 1).padStart(2, '0')} · ${esc(t.t)}</span></summary><div class="vc-tpl-body"><p class="when"><b>Wann:</b> ${esc(t.when)}</p><pre class="vc-pre">${esc(t.body)}</pre><p class="small" style="margin:10px 0 4px"><b>Beispiel aus Campus Bike</b></p><pre class="vc-pre" style="background:#1F2937">${esc(t.ex)}</pre><div class="vc-btnrow"><button type="button" class="btn btn-sm btn-primary" data-copy="${t.id}">Vorlage kopieren</button><button type="button" class="btn btn-sm" data-dl="${t.id}">Als Markdown herunterladen</button><button type="button" class="btn btn-sm" data-txt="${t.id}">Als Textdatei herunterladen</button></div></div></details>`).join('') || '<p class="gl-empty">Keine Vorlage gefunden.</p>';
  };
  root.addEventListener('input', (e) => { if (e.target.dataset.q !== undefined) render(e.target.value.trim()); });
  root.addEventListener('click', (e) => {
    const c = e.target.closest('[data-copy]'), d = e.target.closest('[data-dl]'), x = e.target.closest('[data-txt]');
    const t = (id) => D.TEMPLATES.find((y) => y.id === id);
    if (c) copy(t(c.dataset.copy).body);
    if (d) download(`vorlage-${d.dataset.dl}.md`, full(t(d.dataset.dl)));
    if (x) download(`vorlage-${x.dataset.txt}.txt`, t(x.dataset.txt).body, 'text/plain');
    if (e.target.closest('[data-all]')) download('ux-vibe-coding-vorlagen.md', `# Vorlagenbibliothek · Lernmodul 14 UX & Vibe Coding\n\n` + D.TEMPLATES.map(full).join('\n---\n\n'));
  });
  render();
}

/* ================================================================
   Checklisten
   ================================================================ */
function initChecklists() {
  const root = $('#vc-checklists');
  let st = store.get('checklists', {});
  const md = (i) => { const [t, items] = D.CHECKLISTS[i], s = st[i] || []; return `## Checkliste: ${t}\n\n${items.map((x, n) => `- [${s[n] ? 'x' : ' '}] ${x}`).join('\n')}\n`; };
  const render = () => {
    const tot = D.CHECKLISTS.reduce((a, [, it]) => a + it.length, 0), done = D.CHECKLISTS.reduce((a, [, it], i) => a + it.filter((_, n) => (st[i] || [])[n]).length, 0);
    root.innerHTML = `<div class="vc-score"><span>Gesamt</span><div class="vc-meter"><span style="width:${(done / tot) * 100}%"></span></div><span class="mono small">${done} / ${tot}</span></div>
      <div class="vc-btnrow"><button type="button" class="btn btn-sm" data-allmd>Alle Listen als Markdown</button><button type="button" class="btn btn-sm vc-danger" data-allreset>Alle Häkchen entfernen</button></div>` +
      D.CHECKLISTS.map(([t, items], i) => { const s = st[i] || [], n = items.filter((_, k) => s[k]).length; return `<details class="vc-cl" data-i="${i}"><summary><span>${String(i + 1).padStart(2, '0')} · ${esc(t)}</span><div class="vc-meter" aria-hidden="true"><span style="width:${(n / items.length) * 100}%"></span></div><span class="mono">${n}/${items.length}</span></summary><div class="vc-cl-body"><ul>${items.map((x, k) => `<li><label><input type="checkbox" data-k="${k}" ${s[k] ? 'checked' : ''}><span>${esc(x)}</span></label></li>`).join('')}</ul><div class="vc-btnrow"><button type="button" class="btn btn-sm" data-md="${i}">Als Markdown herunterladen</button><button type="button" class="btn btn-sm" data-cp="${i}">Kopieren</button><button type="button" class="btn btn-sm" data-rs="${i}">Liste zurücksetzen</button></div></div></details>`; }).join('');
  };
  root.addEventListener('change', (e) => {
    const k = e.target.dataset.k; if (k === undefined) return;
    const det = e.target.closest('.vc-cl'), i = +det.dataset.i;
    st[i] = st[i] || []; st[i][+k] = e.target.checked; store.set('checklists', st);
    const items = D.CHECKLISTS[i][1], n = items.filter((_, x) => st[i][x]).length;
    det.querySelector('summary .vc-meter span').style.width = (n / items.length) * 100 + '%'; det.querySelector('summary .mono').textContent = `${n}/${items.length}`;
    const tot = D.CHECKLISTS.reduce((a, [, it]) => a + it.length, 0), done = D.CHECKLISTS.reduce((a, [, it], j) => a + it.filter((_, x) => (st[j] || [])[x]).length, 0);
    const top = root.querySelector('.vc-score'); top.querySelector('.vc-meter span').style.width = (done / tot) * 100 + '%'; top.querySelector('.mono').textContent = `${done} / ${tot}`;
  });
  root.addEventListener('click', (e) => {
    const m = e.target.closest('[data-md]'), c = e.target.closest('[data-cp]'), r = e.target.closest('[data-rs]');
    if (m) download(`checkliste-${String(+m.dataset.md + 1).padStart(2, '0')}.md`, md(+m.dataset.md));
    if (c) copy(md(+c.dataset.cp));
    if (r) { st[+r.dataset.rs] = []; store.set('checklists', st); const open = +r.dataset.rs; render(); root.querySelector(`.vc-cl[data-i="${open}"]`).open = true; toast('Liste zurückgesetzt'); }
    if (e.target.closest('[data-allmd]')) download('ux-vibe-coding-checklisten.md', '# Checklisten · Lernmodul 14 UX & Vibe Coding\n\n' + D.CHECKLISTS.map((_, i) => md(i)).join('\n'));
    if (e.target.closest('[data-allreset]')) { if (!confirm('Alle Häkchen in allen Checklisten entfernen?')) return; st = {}; store.set('checklists', st); render(); toast('Alle Checklisten zurückgesetzt'); }
  });
  render();
}

/* ================================================================
   ZIP ohne Kompression (Methode „stored“), damit keine Bibliothek nötig ist
   ================================================================ */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function makeZip(files) {
  const enc = new TextEncoder(), parts = [], central = [];
  let offset = 0;
  const d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  for (const [name, content] of files) {
    const nb = enc.encode(name), data = typeof content === 'string' ? enc.encode(content) : content, crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, time, true); h.setUint16(12, date, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nb.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), nb, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, time, true); c.setUint16(14, date, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nb.length, true); c.setUint16(30, 0, true); c.setUint16(32, 0, true);
    c.setUint16(34, 0, true); c.setUint16(36, 0, true); c.setUint32(38, 0, true); c.setUint32(42, offset, true);
    central.push(new Uint8Array(c.buffer), nb);
    offset += 30 + nb.length + data.length;
  }
  const cdSize = central.reduce((a, x) => a + x.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cdSize, true); e.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: 'application/zip' });
}
VC.makeZip = makeZip;

/* ================================================================
   Labor 8 · Project Lab: UX Implementation Package
   ================================================================ */
const PKG_EXAMPLE = {
  konzept: 'Problem: Studierende wissen erst an der Station, ob ein Rad frei ist, und verlieren Zeit zwischen Veranstaltungen.\nZielgruppe: Studierende und Beschäftigte, 18–65 Jahre, unterschiedliche Technikerfahrung, auch mit Sehbeeinträchtigung.\nNutzungskontext: unterwegs, Smartphone in einer Hand, draußen, teils schlechter Empfang.\nErfolgskriterium: 5 von 6 Testpersonen reservieren ohne Hilfe in unter 60 Sekunden.',
  ia: 'Onboarding (einmalig, überspringbar)\nStationen\n  Liste | Karte (Umschalter), Filter Radtyp, „nur verfügbar“\n  › Station: Räder zur Auswahl\n    › Reservieren → Meine Reservierung\nMeine Reservierung: Countdown, Stornieren (über Hinweis „Reserviert“ im Kopf jedes Screens erreichbar)',
  flow: 'Hauptablauf: Start → Stationsliste (nach Entfernung) → Station wählen → Rad wählen → Reservieren → Bestätigung mit Countdown 15:00\nAlternativen: Filter E-Bike; Station ohne Räder → Hinweis auf nächste Station; Stornieren mit Rückfrage\nFehlerwege: Rad gerade vergeben → Meldung, anderes Rad wählen; offline → Banner, Reservieren gesperrt',
  wireframes: 'Stationen: Kopf mit Titel · Suchfeld mit Label · Umschalter Liste/Karte · Filterchips · Karten (Name, Entfernung, „4 frei“)\nStation: Kopf mit Zurück · Entfernung und Anzahl · Liste der Räder als Radiobuttons · fixierter Button „Reservieren“ mit Hinweistext\nBestätigung: Häkchen, „Reserviert“, Rad und Station, großer Countdown, „Stornieren“ (sekundär)\nSkizzen: wireframes/*.png',
  spec: 'Siehe spezifikation.md (Briefing Builder). Kernauszug:\nMUSS: Stationsliste mit Verfügbarkeit, Filter, Reservierung (1 gleichzeitig, 15 Min.), Stornieren, Persistenz im Local Storage\nGegeben eine aktive Reservierung, wenn ich neu lade, dann sehe ich sie mit Restcountdown.',
  ds: 'Tokens: tokens.json und tokens.css (verbindlich). Primär #5B2E90 nur für Aktionen, Sekundär #0F766E für Auswahl, Text #1F2937 auf #F7F6FA. IBM Plex Sans 15 px, Skala 1,2. Spacing 6-12-18-24. Radius 12 px.\nKomponenten: Button (primär, sekundär, Text), StationCard (ok, wenige, keine), BikeItem, FilterChip, Banner (Info, Fehler, Offline), Countdown.\nRegeln: eine primäre Aktion pro Screen, Verfügbarkeit nie nur über Farbe, Zielgröße ≥ 44 px, keine Emojis, keine Verläufe.',
  states: 'Kein Rad gewählt –Rad wählen→ Rad gewählt\nRad gewählt –Reservieren→ Wird reserviert\nWird reserviert –erfolgreich→ Reserviert · –vergeben→ Fehler · –Verbindung weg→ Offline\nFehler –Rad wählen→ Rad gewählt\nReserviert –Stornieren→ Kein Rad gewählt · –Zeit abgelaufen→ Kein Rad gewählt\nOffline –Verbindung zurück→ Rad gewählt',
  plan: '1. Stationsliste mit fiktiven Daten (Test: 6 Stationen, sortiert)\n2. Detailansicht und Zurück\n3. Reservieren mit Bestätigung und Countdown\n4. Stornieren und Persistenz\n5. Filter und „nur verfügbar“\n6. Zustände: Empty, Error, Offline\n7. Kartenansicht (fiktiver Campusplan)\n8. Accessibility-Prüfung und Korrekturen\nNach jedem Schritt: Funktionstest, Regressionstest, Commit.',
  test: 'Funktion: alle Akzeptanzkriterien, Randfälle (doppelt tippen, offline, Konflikt, Neuladen)\nUsability: 5 Studierende, Aufgaben „freies E-Bike reservieren“, „Reservierung stornieren“, Erfolgsquote und Zeit\nAccessibility: Tastatur, VoiceOver, Kontraste, Zielgrößen, Zoom 200 %, Reflow 320 px, reduzierte Bewegung',
  ki: 'Werkzeug: Coding Agent im lokalen Projektordner, Instruktionen in AGENTS.md.\nPrompts: docs/prompts.md (Schritt 1–8).\nIterationen: Filterfehler in Schritt 5 per gezielter Korrektur behoben; ungefragter Login in Schritt 3 entfernt.\nManuell geprüft: Tastatur, Screenreader, Texte, Kontraste.\nReifegrad: funktionaler Prototyp für Usability-Tests, nicht produktionsreif.'
};
function labProjekt() {
  const root = $('#lab-projekt-root');
  let v = store.get('package', {});
  const exported = () => store.get('package-exported', false);
  const agents = () => `# AGENTS.md – ${v.title || 'Projekt'}\n\nDieses Projekt wird KI-gestützt umgesetzt. Lies vor jeder Aufgabe die Dateien in diesem Paket.\n\n## Dateien\n- 01-konzept.md bis 10-ki-dokumentation.md: Kontext und Anforderungen\n- tokens.json, tokens.css: verbindliches Designsystem (falls vorhanden)\n\n## Arbeitsweise\n1. Erstelle zuerst einen Plan nach 08-implementierungsplan.md und warte auf Freigabe.\n2. Setze jeweils einen Schritt um und nenne Testschritte aus 09-testplan.md.\n3. Stelle Rückfragen zu offenen Punkten, statt Annahmen zu treffen.\n4. Verwende ausschließlich die Tokens und Komponenten aus 06-designsystem.md.\n5. Ändere nur, was der aktuelle Schritt erfordert.\n6. Keine Geheimnisse, keine echten Personendaten, keine ungefragten Abhängigkeiten.\n`;
  const md = () => `# UX Implementation Package: ${v.title || 'Projekt'}\n\n> Erstellt im Project Lab, Lernmodul 14 · UX & Vibe Coding. Stand: ${new Date().toLocaleDateString('de-DE')}\n\n` + D.PACKAGE.map(([k, t, s], i) => `## ${i + 1}. ${t}\n_${s}_\n\n${(v[k] || '').trim() || '_Offen_'}\n`).join('\n') + '\n---\n\n' + agents();
  const filled = () => D.PACKAGE.filter(([k]) => (v[k] || '').trim().length >= 80).length;
  const render = () => {
    root.innerHTML = `<div class="vc-fld" style="margin-bottom:14px"><label for="pkg-title">Projekttitel</label><input type="text" id="pkg-title" data-k="title" value="${esc(v.title || '')}" placeholder="z. B. Campus Bike"></div>
      <div class="vc-btnrow"><button type="button" class="btn btn-sm" data-a="builder">Aus Briefing Builder übernehmen</button><button type="button" class="btn btn-sm" data-a="tokens">Tokens aus Design System Lab übernehmen</button><button type="button" class="btn btn-sm" data-a="example">Campus-Bike-Beispiel laden</button></div>
      <div class="vc-score"><span>Vollständigkeit</span><div class="vc-meter"><span data-bar></span></div><span class="mono small" data-n></span></div>
      <div class="vc-pkg">${D.PACKAGE.map(([k, t, s, ph], i) => `<div class="vc-pkg-item"><h3><label for="pkg-${k}">${i + 1}. ${t}</label><span class="mono small" data-c="${k}"></span></h3><p id="pkg-${k}-h">${s}</p><textarea id="pkg-${k}" data-k="${k}" rows="5" aria-describedby="pkg-${k}-h" placeholder="${esc(ph)}">${esc(v[k] || '')}</textarea></div>`).join('')}</div>
      <div class="row-btns" style="margin-top:16px"><button type="button" class="btn btn-primary" data-a="zip">Als ZIP-Paket exportieren</button><button type="button" class="btn" data-a="md">Als eine Markdown-Datei exportieren</button><button type="button" class="btn" data-a="copy">Markdown kopieren</button></div>
      <div data-out aria-live="polite"></div>
      <details style="margin-top:14px"><summary class="small" style="cursor:pointer;font-weight:600">Inhalt des ZIP-Pakets</summary><pre class="vc-pre">${esc(['README.md', 'AGENTS.md', ...D.PACKAGE.map(([k, t], i) => `${String(i + 1).padStart(2, '0')}-${slug(t)}.md`), 'tokens.json, tokens.css (falls im Design System Lab oder Kapitel 08 angelegt)', 'spezifikation.md (falls im Briefing Builder angelegt)'].join('\n'))}</pre></details>`;
    root.querySelector('.row-btns').append(Object.assign(document.createElement('button'), { type: 'button', className: 'btn vc-danger', textContent: 'Labor zurücksetzen', onclick: () => { if (!confirm('Alle Eingaben im Project Lab löschen?')) return; v = {}; store.del('package'); store.del('package-exported'); render(); toast('Project Lab zurückgesetzt'); } }));
    upd();
  };
  const slug = (t) => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const upd = () => {
    const n = filled();
    $('[data-bar]', root).style.width = (n / 10) * 100 + '%'; $('[data-n]', root).textContent = `${n} / 10`;
    for (const [k] of D.PACKAGE) { const l = (v[k] || '').trim().length; $(`[data-c="${k}"]`, root).textContent = l >= 80 ? '✓' : `${l}/80`; }
    const pass = n === 10 && exported();
    $('[data-out]', root).innerHTML = pass ? `<div class="feedback ok" role="status"><p><strong>Paket vollständig und exportiert.</strong></p><p>Weiter mit der Abschlussaufgabe unten: Setzen Sie das Paket in einem KI-Werkzeug Ihrer Wahl ein.</p></div>` : `<p class="small muted">Bestanden, wenn alle zehn Bestandteile mindestens 80 Zeichen haben und das Paket exportiert wurde.</p>`;
    if (pass) markDone('lab-projekt');
  };
  root.addEventListener('input', (e) => { const k = e.target.dataset.k; if (!k) return; v[k] = e.target.value; store.set('package', v); upd(); });
  root.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'builder') {
      const b = store.get('builder', {}); if (!Object.keys(b).length) { toast('Der Briefing Builder ist noch leer.'); return; }
      v.title = v.title || b.title || '';
      const j = (...ks) => ks.map((k) => (b[k] || '').trim()).filter(Boolean).join('\n');
      v.konzept = j('problem', 'goal', 'audience', 'context') || v.konzept; v.ia = b.ia || v.ia; v.flow = b.flows || v.flow;
      v.spec = j('stories', 'fr', 'nfr', 'ac') || v.spec; v.plan = b.impl || v.plan; v.test = b.tests || v.test; v.states = b.states || v.states;
      v.ds = j('visual', 'ds', 'components') || v.ds;
      store.set('package', v); render(); toast('Inhalte aus dem Briefing Builder übernommen');
    }
    if (a.dataset.a === 'tokens') {
      const t = store.get('tokens-lab', null) || store.get('tokens', null); if (!t) { toast('Noch keine Tokens angelegt. Öffnen Sie das Design System Lab.'); return; }
      v.ds = `Tokens: Primär ${t.primary}, Sekundär ${t.secondary}, Hintergrund ${t.bg}, Text #1F2937. Schrift ${t.font} px, Skala ${t.scale}. Spacing-Basis ${t.space} px, Radius ${t.radius} px, Rahmen ${t.border} px, Schatten ${t.shadow}, Buttons ${t.button}. Dateien: tokens.json, tokens.css (im ZIP enthalten).\n` + (v.ds || '');
      store.set('package', v); render(); toast('Tokens übernommen');
    }
    if (a.dataset.a === 'example') { if (D.PACKAGE.some(([k]) => (v[k] || '').trim()) && !confirm('Ihre Eingaben werden durch das Campus-Bike-Beispiel ersetzt. Fortfahren?')) return; v = Object.assign({ title: 'Campus Bike' }, PKG_EXAMPLE); store.set('package', v); render(); toast('Beispiel geladen'); }
    if (a.dataset.a === 'md') { download(`${slug(v.title || 'projekt')}-implementation-package.md`, md()); store.set('package-exported', true); upd(); }
    if (a.dataset.a === 'copy') copy(md());
    if (a.dataset.a === 'zip') {
      const dir = slug(v.title || 'projekt') + '-implementation-package/';
      const files = [[dir + 'README.md', `# ${v.title || 'Projekt'} · UX Implementation Package\n\nKontextpaket für einen Coding Agent, erstellt im Lernmodul 14 · UX & Vibe Coding.\n\n## Inhalt\n\n${D.PACKAGE.map(([, t, s], i) => `- ${String(i + 1).padStart(2, '0')}-${slug(t)}.md: ${s}`).join('\n')}\n- AGENTS.md: Arbeitsanweisungen für den Coding Agent\n\n## Verwendung\n\n1. Ordner in ein neues Projektverzeichnis kopieren.\n2. Coding Agent im Verzeichnis starten und auf AGENTS.md verweisen.\n3. Zuerst den Plan erstellen lassen und freigeben.\n`], [dir + 'AGENTS.md', agents()]];
      D.PACKAGE.forEach(([k, t, s], i) => files.push([`${dir}${String(i + 1).padStart(2, '0')}-${slug(t)}.md`, `# ${t}\n\n_${s}_\n\n${(v[k] || '').trim() || '_Offen_'}\n`]));
      const tk = store.get('tokens-lab', null) || store.get('tokens', null);
      if (tk && VC.tokenExport) { const ex = VC.tokenExport(tk); files.push([dir + 'tokens.json', ex.json], [dir + 'tokens.css', ex.css]); }
      const b = store.get('builder', {}); if (Object.keys(b).length) files.push([dir + 'spezifikation.md', toMarkdown(b, ALL_FIELDS, { lists: true })]);
      download(`${slug(v.title || 'projekt')}-implementation-package.zip`, makeZip(files));
      store.set('package-exported', true); upd();
    }
  });
  render();
}

VC.inits.push(
  () => builder($('#vc-builder'), { key: 'builder' }),
  () => builder($('#vc-spec-mini'), { key: 'spec-mini', compact: true, fields: ['title', 'problem', 'audience', 'context', 'stories', 'fr', 'nfr', 'ac'] }),
  initTemplates, initChecklists, labProjekt
);
})();
