/* Lernmodul 14 · Interaktive Kapitel-Beispiele und wiederverwendbare Komponenten
   Komponenten für Kapitel und Labore: VC.inspector, VC.tokenEditor, VC.stateMachine, VC.reservationCard */
(() => {
'use strict';
const VC = window.VC;
const { $, $$, esc, store, toast, download, copy, pressGroup, markDone } = VC;
const dots = (n) => `<span class="vc-dots" role="img" aria-label="${n} von 5">${[1, 2, 3, 4, 5].map((k) => `<i${k <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;

/* Zuordnungsübung mit Buttons (barrierefreie Alternative zu Drag-and-Drop) */
function choiceList(root, items, cats, opts = {}) {
  const sel = {};
  root.innerHTML = items.map((it, i) => `<div class="vc-item" data-i="${i}"><p>${esc(it.t)}</p><div class="vc-btnrow" role="group" aria-label="Zuordnung für: ${esc(it.t)}">${cats.map((c, k) => `<button type="button" class="vc-choice" data-k="${k}" aria-pressed="false">${esc(c)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`).join('');
  root.addEventListener('click', (e) => {
    const b = e.target.closest('.vc-choice'); if (!b) return;
    const item = b.closest('.vc-item'), i = +item.dataset.i;
    sel[i] = +b.dataset.k;
    pressGroup(item, b);
    if (opts.instant) reveal(i);
  });
  function reveal(i) {
    const item = root.querySelector(`.vc-item[data-i="${i}"]`), it = items[i], ok = sel[i] === it.a;
    item.classList.toggle('is-right', ok); item.classList.toggle('is-wrong', !ok);
    item.querySelector('.fb').innerHTML = `<b>${ok ? 'Passt.' : 'Eher: ' + esc(cats[it.a]) + '.'}</b> ${esc(it.e)}`;
  }
  return {
    check() { let n = 0; items.forEach((it, i) => { if (sel[i] === undefined) return; reveal(i); if (sel[i] === it.a) n++; }); return { n, answered: Object.keys(sel).length }; },
    reset() { for (const k in sel) delete sel[k]; for (const it of $$('.vc-item', root)) { it.classList.remove('is-right', 'is-wrong'); it.querySelector('.fb').innerHTML = ''; for (const b of $$('.vc-choice', it)) b.setAttribute('aria-pressed', 'false'); } }
  };
}
VC.choiceList = choiceList;

/* ================================================================
   Kapitel 01: Vergleichsmatrix und Prototyping-Stufen
   ================================================================ */
function initMatrix() {
  const C = ['Vorwissen', 'Kontrolle', 'Geschwindigkeit', 'Flexibilität', 'Wartbarkeit'];
  const R = [
    ['Klassische Entwicklung', [1, 5, 1, 5, 5]],
    ['No-Code', [5, 2, 4, 1, 2]],
    ['Low-Code', [4, 3, 4, 2, 3]],
    ['AI-assisted Coding', [2, 5, 3, 5, 4]],
    ['Vibe Coding', [5, 1, 5, 3, 1]],
    ['Agentic Coding (mit Prüfung)', [3, 4, 4, 5, 4]],
    ['Conversational Prototyping', [4, 2, 5, 3, 2]]
  ];
  let crit = -1;
  const seg = $('#vc-matrix-crit'), tbl = $('#vc-matrix-table');
  seg.innerHTML = `<button type="button" aria-pressed="true" data-c="-1">Alle</button>` + C.map((c, i) => `<button type="button" aria-pressed="false" data-c="${i}">${c}</button>`).join('');
  const NOTE = ['Kaum Vorwissen nötig: No-Code und Vibe Coding. Dafür sinken Kontrolle und Wartbarkeit.', 'Hohe Kontrolle: klassische Entwicklung und AI-assisted Coding, weil Menschen jede Zeile verantworten.', 'Am schnellsten zum Ergebnis: Vibe Coding und Conversational Prototyping, ideal für Exploration.', 'Am flexibelsten: Code-basierte Ansätze. No-Code endet an den Grenzen der Plattform.', 'Am besten wartbar: Ansätze, bei denen Menschen Code prüfen, strukturieren und dokumentieren.'];
  const render = () => {
    const max = crit >= 0 ? Math.max(...R.map((r) => r[1][crit])) : 0;
    tbl.innerHTML = `<thead><tr><th>Ansatz</th>${C.map((c, i) => `<th${i === crit ? ' aria-sort="descending"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${R.map(([n, v]) => `<tr${crit >= 0 && v[crit] === max ? ' class="hl"' : ''}><td>${n}</td>${v.map((x, i) => `<td data-label="${C[i]}">${dots(x)}</td>`).join('')}</tr>`).join('')}</tbody>`;
    $('#vc-matrix-note').textContent = crit >= 0 ? NOTE[crit] : '';
  };
  seg.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; crit = +b.dataset.c; pressGroup(seg, b); render(); });
  render();
}

function initFidelity() {
  const T = {
    static: ['Statischer Entwurf', 'Wie sieht die Startansicht aus? Stimmen Hierarchie, Begriffe und Gestaltung?', 'Nichts reagiert. Sie können Layout, Lesbarkeit und Gestaltung beurteilen, aber kein Verhalten.', 'Figma-Entwurf, Screenshot, Wireframe', 'Sehr schnell, viele Varianten möglich'],
    clickable: ['Klickprototyp', 'Finden Menschen den Weg von der Liste zur Reservierung? Ist die Navigation verständlich?', 'Hotspots (blau umrandet) wechseln Screens. Filter, Auswahl und Countdown sind nicht echt: Es wird nichts berechnet und nichts gespeichert. Tippen Sie auf eine Station.', 'Figma-Prototyp, verknüpfte Frames', 'Schnell, aber jeder Pfad muss einzeln verbunden werden'],
    app: ['Funktionsfähige Web-App', 'Wie fühlt sich der echte Ablauf an? Was passiert bei leeren Listen, Fehlern, Neuladen?', 'Filter, Auswahl, Reservierung, Countdown, Stornieren und Speicherung funktionieren wirklich. Probieren Sie auch „nur verfügbar“, die Station Sportzentrum und das Neuladen.', 'Code: HTML, CSS, JavaScript, Local Storage', 'Mit KI in Stunden, mit Prüfung in Tagen']
  };
  let ctrl = null, mode = 'static';
  const host = $('#vc-fid-app'), txt = $('#vc-fid-text');
  const render = () => {
    host.innerHTML = '<div class="cb-stack"><div></div></div>';
    ctrl = window.CB.mount(host.firstChild.firstChild, { mode, storeKey: 'cb-res' });
    const [t, q, d, tool, eff] = T[mode];
    txt.innerHTML = `<h3>${t}</h3><p>${d}</p><dl><dt>Prüft die Frage</dt><dd>${q}</dd><dt>Typisches Werkzeug</dt><dd>${tool}</dd><dt>Aufwand</dt><dd>${eff}</dd></dl>${mode === 'app' ? '<div class="cb-ctl"><button type="button" class="btn btn-sm" data-cb="reload">Seite neu laden (simuliert)</button><label><input type="checkbox" data-cb="offline"> Offline</label><label><input type="checkbox" data-cb="err"> Konflikt beim Reservieren</label><button type="button" class="btn btn-sm" data-cb="reset">Demo zurücksetzen</button></div>' : ''}`;
  };
  $('#vc-fid-seg').addEventListener('click', (e) => { const b = e.target.closest('[data-fid]'); if (!b) return; mode = b.dataset.fid; pressGroup($('#vc-fid-seg'), b); render(); });
  txt.addEventListener('click', (e) => { const b = e.target.closest('button[data-cb]'); if (!b) return; if (b.dataset.cb === 'reload') { ctrl.reload(); toast('App neu geladen: Gespeichertes bleibt erhalten'); } if (b.dataset.cb === 'reset') { ctrl.reset(); toast('Demo zurückgesetzt'); } });
  txt.addEventListener('change', (e) => { const i = e.target.closest('input[data-cb]'); if (!i) return; if (i.dataset.cb === 'offline') ctrl.setOnline(!i.checked); if (i.dataset.cb === 'err') ctrl.setServerError(i.checked); });
  render();
}

/* ================================================================
   Kapitel 02: Mensch, KI oder beides
   ================================================================ */
function initRoles() {
  const cats = ['Mensch', 'KI', 'Mensch und KI'];
  const items = [
    { t: 'Interviews mit Studierenden führen und deuten', a: 0, e: 'Empathie, Nachfragen und Deutung im Kontext sind menschliche Arbeit. KI kann Transkripte zusammenfassen, aber nicht zuhören.' },
    { t: 'Das Problem in einem Satz definieren', a: 0, e: 'Die Problemdefinition ist eine Wertentscheidung: Welches Problem ist es wert, gelöst zu werden?' },
    { t: 'Fünf Varianten für die Stationskarte erzeugen', a: 1, e: 'Varianten zu erzeugen ist eine Stärke von KI. Die Auswahl bleibt menschlich.' },
    { t: 'Die beste Variante auswählen und begründen', a: 0, e: 'Auswahl braucht Urteil über Design Intent, Zielgruppe und Kontext.' },
    { t: 'User Stories aus Interviewnotizen ableiten', a: 2, e: 'KI kann einen Entwurf liefern, Menschen prüfen, ob die Stories die Beobachtungen treffen und nichts erfinden.' },
    { t: 'Grundgerüst aus HTML, CSS und JavaScript schreiben', a: 1, e: 'Wiederkehrender Code ist gut automatisierbar, solange Spezifikation und Tokens vorliegen.' },
    { t: 'Akzeptanzkriterien formulieren', a: 2, e: 'KI schlägt Kriterien vor, Menschen entscheiden, was „erfüllt“ bedeutet.' },
    { t: 'Testdaten für sechs fiktive Stationen erzeugen', a: 1, e: 'Fiktive Daten sind eine typische Hilfsaufgabe. Prüfen, dass keine echten Personendaten entstehen.' },
    { t: 'Einen Fehler in der Filterlogik beheben', a: 2, e: 'Menschen reproduzieren und beschreiben den Fehler, KI schlägt die Korrektur vor, Menschen testen.' },
    { t: 'Barrierefreiheit mit Screenreader prüfen', a: 2, e: 'Automatische Prüfungen helfen, die eigentliche Erfahrung mit dem Screenreader beurteilen Menschen.' },
    { t: 'Entscheiden, ob der Prototyp mit echten Daten live geht', a: 0, e: 'Freigaben mit Folgen für Sicherheit und Datenschutz sind professionelle Verantwortung.' },
    { t: 'Den KI-Einsatz in der Dokumentation offenlegen', a: 0, e: 'Offenlegung ist eine Frage der Verantwortung und Redlichkeit. KI kann beim Formulieren helfen, entscheidet aber nicht, was offengelegt wird.' }
  ];
  const cl = choiceList($('#vc-roles-list'), items, cats);
  $('#vc-roles-check').addEventListener('click', () => {
    const r = cl.check();
    if (r.answered < items.length) { $('#vc-roles-fb').innerHTML = `<div class="feedback info" role="status"><p>Noch ${items.length - r.answered} Aufgaben ohne Zuordnung. Die bisherigen sind ausgewertet.</p></div>`; return; }
    $('#vc-roles-fb').innerHTML = `<div class="feedback ${r.n >= 9 ? 'ok' : 'info'}" role="status"><p><strong>${r.n} von ${items.length} passend.</strong></p><p>Muster: Wo Werte, Urteil und Verantwortung im Spiel sind, bleibt der Mensch zuständig. KI ist stark bei Varianten und Wiederkehrendem. Die meisten Aufgaben sind Zusammenarbeit, mit dem Menschen als Prüfinstanz.</p></div>`;
  });
  $('#vc-roles-reset').addEventListener('click', () => { cl.reset(); $('#vc-roles-fb').innerHTML = ''; });
}

/* ================================================================
   Kapitel 03: Double Diamond und Methodenwahl
   ================================================================ */
function initDiamond() {
  const P = [
    ['Discover: Entdecken', 'Nutzungskontext erforschen: Interviews, Beobachtung, Desk Research.', 'Interviewnotizen strukturieren und zusammenfassen, Fragen für Leitfäden vorschlagen, Themen in Daten finden.', 'KI ersetzt keine Begegnung mit Menschen. Zusammenfassungen können Aussagen glätten oder erfinden. Keine Personendaten in Werkzeuge geben.', 'Kein Code. Höchstens Papier.'],
    ['Define: Definieren', 'Erkenntnisse verdichten, Problem und Zielgruppe festlegen, Hypothesen formulieren.', 'Varianten von Problemformulierungen, User Stories aus Notizen entwerfen, Lücken in Anforderungen finden.', 'Die Entscheidung, welches Problem gelöst wird, bleibt menschlich. KI neigt zu generischen Formulierungen.', 'Skizzen und Flussdiagramme.'],
    ['Develop: Entwickeln', 'Lösungen erkunden, Varianten entwerfen und prototypisch testen.', 'Hier glänzt Vibe Coding: schnelle Varianten, funktionale Prototypen, Verhalten früh erleben. Design-to-Code-Werkzeuge für Entwürfe.', 'Zu frühe Detailtreue verdeckt Strukturfragen. Generische Gestaltung ohne Designsystem. Prototypen bleiben Wegwerfware.', 'Klickprototyp und explorative Code-Prototypen.'],
    ['Deliver: Liefern', 'Lösung ausarbeiten, testen, übergeben oder umsetzen.', 'Kontrollierte KI-gestützte Implementierung mit Spezifikation, Designsystem, Plan, Tests und Versionierung.', 'Prototyp ist nicht Produkt: Sicherheit, Wartbarkeit, Datenschutz und Barrierefreiheit müssen geprüft werden.', 'Funktionsfähiger Prototyp bis Produkt, je nach Projekt.']
  ];
  const svg = $('#vc-dd-svg'), panel = $('#vc-dd-panel');
  const sel = (i) => {
    for (const g of $$('.ph', svg)) { const on = +g.dataset.ph === i; g.classList.toggle('on', on); g.setAttribute('aria-pressed', String(on)); }
    const [t, d, ki, lim, fid] = P[i];
    panel.innerHTML = `<h3>${t}</h3><p>${d}</p><dl><dt>KI-Methoden und Aufgaben</dt><dd>${ki}</dd><dt>Grenzen</dt><dd>${lim}</dd><dt>Passende Fidelity</dt><dd>${fid}</dd></dl>`;
  };
  svg.addEventListener('click', (e) => { const g = e.target.closest('.ph'); if (g) sel(+g.dataset.ph); });
  svg.addEventListener('keydown', (e) => { const g = e.target.closest('.ph'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sel(+g.dataset.ph); } });
  sel(2);
}

function initMethod() {
  const cats = ['Papier-Wireframe', 'Figma-Klickprototyp', 'Funktionaler Code-Prototyp'];
  const items = [
    { t: 'Das Team weiß noch nicht, ob Liste oder Karte die bessere Startansicht ist, und hat einen Nachmittag.', a: 0, e: 'Strukturfrage, viele Varianten, wenig Zeit: Papier ist am schnellsten und lädt nicht zu Detailkritik ein.' },
    { t: 'Die Hochschulkommunikation soll drei Farbvarianten der Startseite vergleichen.', a: 1, e: 'Visuelle Varianten vergleicht man am besten im Gestaltungswerkzeug.' },
    { t: 'Sie wollen prüfen, ob Menschen den Countdown und das Stornieren verstehen, inklusive Neuladen der Seite.', a: 2, e: 'Zeitabhängiges Verhalten und Persistenz lassen sich nur mit echtem Code erleben.' },
    { t: 'Eine blinde Testperson soll die Reservierung mit VoiceOver ausprobieren.', a: 2, e: 'Screenreader-Tests brauchen echtes, semantisches HTML. Klickprototypen sind dafür kaum zugänglich.' }
  ];
  choiceList($('#vc-method-list'), items, cats, { instant: true });
}

/* ================================================================
   Kapitel 04: Tool-Finder (regelbasiert)
   ================================================================ */
function initFinder() {
  const K = ['Design-to-Code', 'Browserbasierter App-Builder', 'Coding Agent', 'KI-gestützte Entwicklungsumgebung', 'Chatbasierte Codegenerierung'];
  const EX = ['z. B. Figma Make', 'z. B. Lovable, Bolt, v0', 'z. B. Claude Code, Codex', 'z. B. Cursor, VS Code mit Copilot', 'z. B. ChatGPT, Claude'];
  const Q = [
    ['goal', 'Ziel des Projekts', [['explore', 'Idee erlebbar machen, Code wird weggeworfen', [3, 2, 0, 0, 2]], ['test', 'Funktionalen Prototyp mit Nutzenden testen', [1, 3, 2, 1, 0]], ['keep', 'Weiterentwickeln oder übergeben', [0, 1, 3, 3, 0]], ['learn', 'Einzelne Technik verstehen und lernen', [0, 0, 1, 1, 3]]]],
    ['start', 'Ausgangsmaterial', [['figma', 'Entwürfe liegen in Figma', [3, 1, 1, 0, 0]], ['text', 'Text oder Spezifikation', [1, 2, 2, 1, 1]], ['code', 'Bestehender Code', [0, 1, 3, 3, 0]]]],
    ['skill', 'Technisches Vorwissen im Team', [['low', 'Kaum Vorwissen', [3, 3, 0, 0, 2]], ['mid', 'Grundlagen HTML, CSS, JS', [2, 2, 2, 2, 2]], ['high', 'Erfahrung mit Code und Terminal', [1, 1, 3, 3, 1]]]],
    ['data', 'Daten und Backend', [['none', 'Nur Frontend, fiktive Daten', [2, 1, 2, 2, 2]], ['local', 'Speichern im Browser', [1, 2, 3, 3, 1]], ['shared', 'Geteilte Daten mehrerer Personen', [0, 3, 2, 2, 0]]]],
    ['ctrl', 'Wichtig ist vor allem', [['visual', 'Visuelle Kontrolle', [3, 2, 1, 1, 0]], ['tech', 'Technische Kontrolle über jede Datei', [0, 0, 3, 3, 1]], ['indep', 'Unabhängigkeit von einer Plattform', [0, 0, 3, 3, 2]], ['speed', 'Schnell zu einem Ergebnis', [3, 3, 1, 1, 2]]]]
  ];
  const WHY = [
    'Nah an Figma-Entwürfen, schnelle Vorschau, geringe Einstiegshürde. Weniger geeignet, wenn der Code langfristig weiterentwickelt werden soll.',
    'Vollständige Web-App mit Vorschau und oft mit Datenbank und Hosting aus einer Hand. Achten Sie auf Export und Plattformabhängigkeit.',
    'Arbeitet in Ihrem Projektordner, lokal ausführbar, mit voller technischer Kontrolle und Versionierung. Höhere Einstiegshürde.',
    'Ideal, wenn Sie Änderungen direkt im Code sehen und gezielt annehmen wollen. Setzt etwas Vertrautheit mit Code voraus.',
    'Niedrigste Hürde, gut zum Lernen und für kleine Einzelstücke. Ohne Projektkontext für größere Anwendungen ungeeignet.'
  ];
  const form = $('#vc-finder-form');
  form.innerHTML = Q.map(([k, t, os]) => `<fieldset><legend>${t}</legend>${os.map(([v, l], i) => `<label><input type="radio" name="vcf-${k}" value="${v}" ${i === 0 ? 'checked' : ''}> ${l}</label>`).join('')}</fieldset>`).join('');
  const render = () => {
    const s = [0, 0, 0, 0, 0];
    for (const [k, , os] of Q) { const v = form.querySelector(`input[name="vcf-${k}"]:checked`).value; const o = os.find((x) => x[0] === v); o[2].forEach((w, i) => { s[i] += w; }); }
    const max = 15, order = s.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
    $('#vc-finder-out').innerHTML = order.map(([v, i], n) => `<li class="${n === 0 ? 'top' : ''}"><b><span>${n + 1}. ${K[i]}</span><span class="mono small">${Math.round((v / max) * 100)} %</span></b><span class="small muted">${EX[i]}</span>${n < 2 ? `<p>${WHY[i]}</p>` : ''}</li>`).join('');
  };
  form.addEventListener('change', render);
  render();
}

/* ================================================================
   Kapitel 05 und Labor 2: Schichten-Inspektor
   ================================================================ */
function inspector(root, opts = {}) {
  const S = { sem: true, css: true, js: true, accent: '#5B2E90', pad: 16, src: 'html', reserved: false };
  root.innerHTML = `<div class="vc-insp"><div>
      <div class="vc-toggles" role="group" aria-label="Schichten ein- und ausschalten">
        <label><input type="checkbox" data-l="sem" checked> Semantisches HTML</label>
        <label><input type="checkbox" data-l="css" checked> CSS</label>
        <label><input type="checkbox" data-l="js" checked> JavaScript</label></div>
      <div class="vc-toggles"><label>Akzentfarbe <input type="color" value="#5B2E90" data-l="accent" aria-label="Akzentfarbe der Karte"></label>
        <label style="flex:1;min-width:200px">Innenabstand <input type="range" min="4" max="32" step="4" value="16" data-l="pad" aria-label="Innenabstand der Karte in Pixel" style="flex:1"><output class="mono small">16 px</output></label></div>
      <div class="vc-insp-stage" data-stage></div>
      <p class="small" data-note aria-live="polite"></p></div>
    <div><div class="vc-seg" role="group" aria-label="Quelltext anzeigen"><button type="button" aria-pressed="true" data-src="html">HTML</button><button type="button" aria-pressed="false" data-src="css">CSS</button><button type="button" aria-pressed="false" data-src="js">JavaScript</button></div><pre class="vc-pre" data-code aria-label="Quelltext der Karte" tabindex="0"></pre></div></div>`;
  const stage = $('[data-stage]', root), code = $('[data-code]', root), note = $('[data-note]', root);
  const emit = (ev) => { if (opts.on) opts.on(ev, S); };
  const html = () => S.sem
    ? `<article class="card">\n  <h4>Mensa</h4>\n  <p>120 m entfernt</p>\n  <span class="badge">4 Räder frei</span>\n  <button type="button" class="btn">${S.reserved ? 'Reserviert' : 'Reservieren'}</button>\n  <p class="out" role="status"></p>\n</article>`
    : `<div class="card">\n  <div class="title">Mensa</div>\n  <div>120 m entfernt</div>\n  <div class="badge">4 Räder frei</div>\n  <div class="btn" onclick="…">${S.reserved ? 'Reserviert' : 'Reservieren'}</div>\n  <div class="out"></div>\n</div>`;
  const css = () => S.css ? `.card {\n  padding: ${S.pad}px;\n  border-radius: 14px;\n  background: #fff;\n  box-shadow: 0 2px 10px rgb(0 0 0 / .08);\n}\n.badge { background: #DCFCE7; color: #14532D; }\n.btn {\n  background: ${S.accent};\n  color: #fff;\n  min-height: 44px;\n  border-radius: 10px;\n}\n.btn:focus-visible { outline: 3px solid #F59E0B; }` : '/* CSS ist ausgeschaltet.\n   Der Browser zeigt nur seine Standarddarstellung. */';
  const js = () => S.js ? `const btn = document.querySelector('.btn');\nbtn.addEventListener('click', () => {\n  btn.textContent = 'Reserviert';\n  out.textContent =\n    'E-Bike 12 ist 15 Minuten für Sie reserviert.';\n});` : '// JavaScript ist ausgeschaltet.\n// Niemand reagiert auf das Klicken.';
  const render = () => {
    const btn = S.sem ? `<button type="button" class="ti-btn">${S.reserved ? 'Reserviert' : 'Reservieren'}</button>` : `<div class="ti-btn">${S.reserved ? 'Reserviert' : 'Reservieren'}</div>`;
    stage.innerHTML = S.sem
      ? `<article class="ti-card${S.css ? ' styled' : ''}" style="--ti-accent:${S.accent};${S.css ? `padding:${S.pad}px` : ''}"><h4>Mensa</h4><p>120 m entfernt</p><span class="ti-badge">4 Räder frei</span>${btn}<p class="ti-out" role="status">${S.reserved ? 'E-Bike 12 ist 15 Minuten für Sie reserviert.' : ''}</p></article>`
      : `<div class="ti-card${S.css ? ' styled' : ''}" style="--ti-accent:${S.accent};${S.css ? `padding:${S.pad}px` : ''}"><div style="font-weight:${S.css ? 700 : 400};font-size:${S.css ? '18px' : 'inherit'}">Mensa</div><div>120 m entfernt</div><div class="ti-badge">4 Räder frei</div>${btn}<div class="ti-out">${S.reserved ? 'E-Bike 12 ist 15 Minuten für Sie reserviert.' : ''}</div></div>`;
    if (!S.css) for (const el of $$('.ti-btn', stage)) el.style.cssText = '';
    code.textContent = S.src === 'html' ? html() : S.src === 'css' ? css() : js();
    const n = [];
    if (!S.sem) n.push('Ohne semantisches HTML ist „Reservieren“ ein div: nicht per Tab erreichbar und für Screenreader keine Schaltfläche.');
    if (!S.css) n.push('Ohne CSS bleibt nur die Struktur: Inhalt und Reihenfolge sind noch da, Gestaltung und Hierarchie fehlen.');
    if (!S.js) n.push('Ohne JavaScript sieht alles gleich aus, aber Klicken bewirkt nichts.');
    note.textContent = n.length ? n.join(' ') : 'Alle drei Schichten aktiv. Probieren Sie „Reservieren“ auch mit der Tastatur (Tab, dann Enter).';
  };
  root.addEventListener('change', (e) => {
    const l = e.target.dataset.l; if (!l) return;
    if (['sem', 'css', 'js'].includes(l)) { S[l] = e.target.checked; emit('toggle-' + l); }
    render();
  });
  root.addEventListener('input', (e) => {
    const l = e.target.dataset.l;
    if (l === 'accent') { S.accent = e.target.value; emit('accent'); render(); }
    if (l === 'pad') { S.pad = +e.target.value; e.target.nextElementSibling.textContent = S.pad + ' px'; emit('pad'); render(); }
  });
  root.addEventListener('click', (e) => {
    const s = e.target.closest('[data-src]');
    if (s) { S.src = s.dataset.src; pressGroup(s.parentNode, s); emit('src-' + S.src); render(); return; }
    const b = e.target.closest('.ti-btn');
    if (b) {
      if (!S.js) { emit('click-dead'); note.textContent = 'Geklickt, aber nichts passiert: Ohne JavaScript gibt es keine Reaktion auf das Ereignis.'; return; }
      if (!S.sem && e.detail === 0) return;
      S.reserved = !S.reserved; emit('click-ok'); render();
      if (S.sem) { const nb = $('.ti-btn', stage); if (nb) nb.focus(); }
    }
  });
  render();
  return { state: S, render };
}
VC.inspector = inspector;

/* ================================================================
   Kapitel 05: Architekturdiagramm
   ================================================================ */
function initArch() {
  const N = {
    fe: ['Frontend', 'Läuft im Browser: Struktur (HTML), Gestaltung (CSS), Verhalten (JavaScript). Hier entscheidet sich fast alles, was Nutzende erleben.', 'Gestaltungsbezug: Layout, Zustände, Feedback, Barrierefreiheit.'],
    api: ['API und Backend', 'Das Backend prüft Regeln und Rechte, etwa „ein Rad kann nur einmal reserviert werden“. Die API ist die Schnittstelle, über die das Frontend fragt und Antworten bekommt.', 'Gestaltungsbezug: Ladezeiten, Fehlerfälle, gleichzeitige Nutzung brauchen Zustände wie Loading und Error.'],
    db: ['Datenbank', 'Speichert Daten dauerhaft und für alle Nutzenden gemeinsam, z. B. welche Räder frei sind.', 'Gestaltungsbezug: Datenmodell bestimmt, was angezeigt und gefiltert werden kann.'],
    ls: ['Local Storage', 'Speicher im Browser, nur auf diesem Gerät. Übersteht Neuladen, ist aber für andere unsichtbar und für sensible Daten ungeeignet.', 'Gestaltungsbezug: Für Einzelnutzer-Prototypen reicht er, um Persistenz zu testen.'],
    host: ['Hosting', 'Ein Server liefert die Dateien aus, z. B. GitHub Pages. Statische Seiten brauchen kein Backend.', 'Gestaltungsbezug: Mit einer URL lässt sich ein Prototyp auf echten Geräten testen.']
  };
  let mode = 'full', sel = 'fe';
  const svg = $('#vc-arch-svg'), panel = $('#vc-arch-panel');
  const render = () => {
    const proto = mode === 'proto';
    for (const g of $$('.node', svg)) { const k = g.dataset.n, off = proto && (k === 'api' || k === 'db'); g.classList.toggle('on', k === sel); g.classList.toggle('off', off); g.setAttribute('aria-pressed', String(k === sel)); g.setAttribute('aria-label', N[k][0] + (off ? ' (im Prototyp nicht nötig)' : '')); }
    for (const f of $$('.flow', svg)) f.classList.toggle('off', proto ? f.dataset.f !== 'ls' : f.dataset.f === 'ls');
    const [t, d, g] = N[sel];
    panel.innerHTML = `<h3>${t}</h3><p>${d}</p><p class="small muted">${g}</p>` + (proto ? `<div class="feedback info"><p><strong>Prototyp ohne Backend</strong></p><p>Campus Bike speichert die Reservierung im Local Storage. Das genügt, solange eine Person allein testet. Sobald zwei Personen dasselbe Rad sehen sollen, braucht es Backend und Datenbank.</p></div>` : '');
  };
  svg.addEventListener('click', (e) => { const g = e.target.closest('.node'); if (g) { sel = g.dataset.n; render(); } });
  svg.addEventListener('keydown', (e) => { const g = e.target.closest('.node'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sel = g.dataset.n; render(); } });
  $('#vc-arch-mode').addEventListener('click', (e) => { const b = e.target.closest('[data-arch]'); if (!b) return; mode = b.dataset.arch; pressGroup($('#vc-arch-mode'), b); if (mode === 'proto' && (sel === 'api' || sel === 'db')) sel = 'ls'; render(); });
  render();
}

/* ================================================================
   Kapitel 06: Anforderungen unzureichend oder präzise
   ================================================================ */
function initReqs() {
  const R = [
    ['Ziel', 'Eine coole App für Fahrräder.', 'Erfindet Funktionen (Routen, Social Feed), wählt beliebige Gestaltung.', 'Studierende finden in unter 60 Sekunden ein freies Rad in ihrer Nähe und reservieren es für 15 Minuten.', 'Baut genau diesen Ablauf und lässt Unnötiges weg.'],
    ['Liste', 'Stationen anzeigen.', 'Reihenfolge zufällig, Verfügbarkeit fehlt oder nur als Farbe.', 'Stationen nach Entfernung sortiert, je Station Name, Entfernung und Anzahl freier Räder als Zahl und Text.', 'Sortiert, zeigt die drei Informationen, Verfügbarkeit zugänglich.'],
    ['Reservierung', 'Man kann reservieren.', 'Mehrfachreservierung möglich, keine Dauer, keine Bestätigung.', 'Eine Reservierung gleichzeitig, 15 Minuten, Bestätigung mit Countdown, bleibt nach Neuladen erhalten (Local Storage).', 'Setzt Regel, Dauer, Feedback und Persistenz um.'],
    ['Fehler', 'Fehler abfangen.', 'Generische Meldung „Ein Fehler ist aufgetreten“ oder technischer Code.', 'Ist das Rad inzwischen vergeben: Meldung „Das Rad wurde gerade reserviert. Bitte wählen Sie ein anderes Rad.“ Auswahl bleibt sichtbar.', 'Verständliche Meldung mit nächstem Schritt.'],
    ['Qualität', 'Schnell und barrierefrei.', 'Ignoriert die Angabe oder setzt nur alt-Texte.', 'WCAG 2.2 AA, Bedienung per Tastatur, Fokus sichtbar, Zielgrößen ab 44 px, Liste in unter 1 s sichtbar.', 'Prüfbare Kriterien, die sich testen lassen.'],
    ['Umfang', '(fehlt)', 'Fügt Login, Bezahlung und Benachrichtigungen hinzu.', 'Nicht im Umfang: Login, Bezahlung, echte Karte, Push-Benachrichtigungen.', 'Bleibt im vereinbarten Rahmen.']
  ];
  const tb = $('#vc-reqs-table tbody');
  const render = (good) => { tb.innerHTML = R.map((r) => `<tr><td>${r[0]}</td><td>${esc(good ? r[3] : r[1])}</td><td>${esc(good ? r[4] : r[2])}</td></tr>`).join(''); for (const tr of $$('tr', tb)) ['Bereich', 'Anforderung', 'Was die KI daraus macht'].forEach((h, i) => { tr.children[i].dataset.label = h; }); };
  $('#vc-reqs').addEventListener('click', (e) => { const b = e.target.closest('[data-req]'); if (!b) return; pressGroup(b.parentNode, b); render(b.dataset.req === 'good'); });
  render(false);
}

/* ================================================================
   Kapitel 07: Prompt-Labor (Simulation)
   ================================================================ */
const SIM = {
  a: `<div class="sim-a"><small>9:41</small><h4>🚲 Find Your Ride!</h4><div class="card"><b>Mensa Station ✨</b><br><small>Bikes available</small></div><div class="card"><b>Library Hub 🔥</b><br><small>Bikes available</small></div><div class="card"><b>Sports Center 💪</b><br><small>Bikes available</small></div><span class="cta">Book Now 🚀</span></div>`,
  b: `<div class="sim-b"><h4>Campus Bike</h4><div class="chips"><span>Alle</span><span>E-Bike</span><span>Stadtrad</span></div><div class="row"><span>Mensa</span><span class="pill">4</span></div><div class="row"><span>Bibliothek</span><span class="pill">3</span></div><div class="row"><span>Sportzentrum</span><span class="pill">0</span></div><div class="row"><span>Gebäude E</span><span class="pill">1</span></div></div>`,
  c: `<div class="sim-c"><h4>Stationen</h4><div class="chips"><span class="on">Alle</span><span>E-Bike</span><span>Stadtrad</span></div><div class="row"><span><b>Mensa</b><small>120 m entfernt</small></span><span class="av">4 frei</span></div><div class="row"><span><b>Bibliothek</b><small>300 m entfernt</small></span><span class="av">3 frei</span></div><div class="row"><span><b>Gebäude E</b><small>450 m entfernt</small></span><span class="av">1 frei</span></div><div class="row"><span><b>Sportzentrum</b><small>650 m entfernt</small></span><span class="av none">keine frei</span></div><div class="off">Ohne Verbindung: Verfügbarkeit kann veraltet sein.</div></div>`
};
VC.SIM = SIM;
function initPromptLab() {
  const V = [
    ['1 · Vager Prompt', 'Mach mir eine App, mit der Studierende Fahrräder auf dem Campus reservieren können. Modern und cool.', SIM.a,
      [['bad', 'Generische Gestaltung (Verlauf, Emojis), kein Bezug zum Designsystem'], ['bad', 'Englische Platzhalter, keine Entfernung, keine Anzahl'], ['bad', 'Kontrast weißer Text auf Verlauf zu gering'], ['bad', 'Keine Zustände, Funktion unklar']]],
    ['2 · Strukturierter Prompt', 'Erstelle eine mobile Web-App „Campus Bike“.\nZiel: freie Räder finden und reservieren.\nScreens: Stationsliste, Station, Bestätigung.\nFunktionen: Filter nach Radtyp, Reservierung 15 Min., Stornieren.\nSprache: Deutsch.', SIM.b,
      [['ok', 'Struktur und Funktionen wie gefordert'], ['mid', 'Verfügbarkeit nur als Zahl ohne Einheit, Sortierung unklar'], ['mid', 'Neutrale, austauschbare Gestaltung'], ['bad', 'Leere und Fehlerzustände fehlen']]],
    ['3 · Projektkontext', 'Kontext: AGENTS.md, docs/spezifikation.md (Stories, Akzeptanzkriterien), tokens.css, Wireframes.\nAuftrag: Setze Schritt 1 des Plans um: Stationsliste.\n– Sortierung nach Entfernung\n– Verfügbarkeit als Zahl und Text, nie nur Farbe\n– Filterchips, Offline-Banner\n– Nur Tokens aus tokens.css\nPrüfe danach gegen Kriterien 1–3 und nenne Testschritte.', SIM.c,
      [['ok', 'Tokens und Typoskala aus dem Designsystem'], ['ok', 'Sortiert, Entfernung und Verfügbarkeit verständlich'], ['ok', 'Leerer Zustand und Offline-Hinweis vorhanden'], ['ok', 'Prüfbar gegen Akzeptanzkriterien']]]
  ];
  const root = $('#vc-pl');
  const render = (which) => {
    root.style.gridTemplateColumns = which === 'all' ? '' : '1fr';
    root.innerHTML = V.map((v, i) => (which === 'all' || +which === i) ? `<div class="vc-pl-col"><h3>${v[0]}</h3><div class="vc-pl-prompt" aria-label="Prompt">${esc(v[1])}</div><figure style="margin:0"><div class="vc-pl-shot" ${which === 'all' ? '' : 'style="max-width:360px"'} role="img" aria-label="Simuliertes Ergebnis von Variante ${i + 1}">${v[2]}</div></figure><ul class="vc-pl-eval">${v[3].map(([c, t]) => `<li class="${c}" data-s="${c === 'ok' ? '✓' : c === 'bad' ? '✗' : '~'}">${t}</li>`).join('')}</ul></div>` : '').join('');
    for (const s of $$('.vc-pl-shot [class^="sim-"] *', root)) s.setAttribute('aria-hidden', 'true');
  };
  $('#vc-promptlab').addEventListener('click', (e) => { const b = e.target.closest('[data-pl]'); if (!b) return; pressGroup(b.parentNode, b); render(b.dataset.pl); });
  render('all');
}

/* ================================================================
   Kapitel 08 und Labor 5: Design-Token-Editor
   ================================================================ */
const TOK_DEFAULT = { primary: '#5B2E90', secondary: '#0F766E', bg: '#F7F6FA', font: 15, scale: 1.2, radius: 12, space: 12, button: 'filled', border: 1, shadow: 'soft' };
function hexLum(h) { const c = h.replace('#', ''); const v = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
function contrast(a, b) { const x = hexLum(a), y = hexLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
VC.contrast = contrast;
const SH = { none: 'none', soft: '0 1px 3px rgba(17,24,39,.08)', strong: '0 8px 24px rgba(17,24,39,.18)' };
function tokenCss(T) { return `:root {\n  /* Campus Bike · Design Tokens (exportiert aus Lernmodul 14) */\n  --color-action-primary: ${T.primary};\n  --color-action-secondary: ${T.secondary};\n  --color-background: ${T.bg};\n  --color-surface: #FFFFFF;\n  --color-text: #1F2937;\n  --color-text-muted: #5B6270;\n  --font-family: "IBM Plex Sans", sans-serif;\n  --font-size-body: ${T.font}px;\n  --font-scale: ${T.scale};\n  --font-size-title: ${Math.round(T.font * T.scale * T.scale)}px;\n  --font-size-small: ${Math.round(T.font / T.scale)}px;\n  --radius-m: ${T.radius}px;\n  --space-1: ${T.space / 2}px;\n  --space-2: ${T.space}px;\n  --space-3: ${T.space * 1.5}px;\n  --space-4: ${T.space * 2}px;\n  --border-width: ${T.border}px;\n  --shadow-card: ${SH[T.shadow]};\n  --button-style: ${T.button};\n}`; }
function tokenJson(T) { return JSON.stringify({
    color: { action: { primary: { $type: 'color', $value: T.primary }, secondary: { $type: 'color', $value: T.secondary } }, background: { $type: 'color', $value: T.bg }, surface: { $type: 'color', $value: '#FFFFFF' }, text: { default: { $type: 'color', $value: '#1F2937' }, muted: { $type: 'color', $value: '#5B6270' } } },
    font: { family: { $type: 'fontFamily', $value: ['IBM Plex Sans', 'sans-serif'] }, size: { body: { $type: 'dimension', $value: { value: T.font, unit: 'px' } }, title: { $type: 'dimension', $value: { value: Math.round(T.font * T.scale * T.scale), unit: 'px' } }, small: { $type: 'dimension', $value: { value: Math.round(T.font / T.scale), unit: 'px' } } }, scale: { $type: 'number', $value: T.scale } },
    radius: { m: { $type: 'dimension', $value: { value: T.radius, unit: 'px' } } },
    space: { 1: { $type: 'dimension', $value: { value: T.space / 2, unit: 'px' } }, 2: { $type: 'dimension', $value: { value: T.space, unit: 'px' } }, 3: { $type: 'dimension', $value: { value: T.space * 1.5, unit: 'px' } }, 4: { $type: 'dimension', $value: { value: T.space * 2, unit: 'px' } } },
    border: { width: { $type: 'dimension', $value: { value: T.border, unit: 'px' } } },
    shadow: { card: { $type: 'string', $value: SH[T.shadow] }, $description: 'Vereinfachte Angabe als Text' },
    button: { style: { $type: 'string', $value: T.button } },
    $description: 'Campus Bike Design Tokens im Format der W3C Design Tokens Community Group (2025.10), vereinfacht'
  }, null, 2); }
VC.tokenExport = (T) => ({ css: tokenCss(Object.assign({}, TOK_DEFAULT, T)), json: tokenJson(Object.assign({}, TOK_DEFAULT, T)) });
function tokenEditor(root, opts = {}) {
  const key = opts.key || 'tokens';
  let T = Object.assign({}, TOK_DEFAULT, store.get(key, {}));
  root.innerHTML = `<div class="vc-tok">
    <form class="vc-tok-ctl" onsubmit="return false" aria-label="Design Tokens bearbeiten">
      <h3>Farbe</h3>
      <div class="vc-tok-row"><label for="${key}-primary">Primärfarbe <span class="small muted">color.action.primary</span></label><input type="color" id="${key}-primary" data-t="primary"></div>
      <div class="vc-tok-row"><label for="${key}-secondary">Sekundärfarbe <span class="small muted">color.action.secondary</span></label><input type="color" id="${key}-secondary" data-t="secondary"></div>
      <div class="vc-tok-row"><label for="${key}-bg">Hintergrund <span class="small muted">color.background</span></label><input type="color" id="${key}-bg" data-t="bg"></div>
      <h3>Typografie</h3>
      <div class="vc-tok-row"><label for="${key}-font">Schriftgröße Text</label><output data-o="font"></output><input type="range" id="${key}-font" min="12" max="20" step="1" data-t="font"></div>
      <div class="vc-tok-row"><label for="${key}-scale">Typografische Skala</label><output data-o="scale"></output><input type="range" id="${key}-scale" min="1.067" max="1.618" step="0.001" data-t="scale" list="${key}-scales"><datalist id="${key}-scales"><option value="1.125"></option><option value="1.2"></option><option value="1.25"></option><option value="1.333"></option><option value="1.5"></option></datalist></div>
      <h3>Form und Raum</h3>
      <div class="vc-tok-row"><label for="${key}-radius">Eckenradius</label><output data-o="radius"></output><input type="range" id="${key}-radius" min="0" max="28" step="2" data-t="radius"></div>
      <div class="vc-tok-row"><label for="${key}-space">Spacing-Basis</label><output data-o="space"></output><input type="range" id="${key}-space" min="6" max="24" step="1" data-t="space"></div>
      <div class="vc-tok-row"><label for="${key}-border">Rahmenstärke</label><output data-o="border"></output><input type="range" id="${key}-border" min="0" max="3" step="1" data-t="border"></div>
      <div class="vc-tok-row"><label for="${key}-button">Button-Gestaltung</label><select id="${key}-button" data-t="button"><option value="filled">Gefüllt</option><option value="outline">Kontur</option><option value="pill">Pille, gefüllt</option></select></div>
      <div class="vc-tok-row"><label for="${key}-shadow">Schatten</label><select id="${key}-shadow" data-t="shadow"><option value="none">Keiner</option><option value="soft">Weich</option><option value="strong">Stark</option></select></div>
      <div class="vc-contrast" data-contrast aria-live="polite"></div>
      <div class="vc-btnrow"><button type="button" class="btn btn-sm" data-x="css">CSS exportieren</button><button type="button" class="btn btn-sm" data-x="json">JSON exportieren</button><button type="button" class="btn btn-sm" data-x="copy">CSS kopieren</button><button type="button" class="btn btn-sm" data-x="reset">Zurücksetzen</button></div>
    </form>
    <div class="vc-tok-prev">
      <div class="vc-tok-screens"><div data-s="list"></div><div data-s="station"></div></div>
      <div class="cb-host vc-tok-comp" data-comp style="display:block;padding:16px;border-radius:12px;border:1px solid var(--line)"></div>
      <details><summary class="small" style="cursor:pointer;font-weight:600">Token-Code ansehen</summary><pre class="vc-pre" data-code></pre></details>
    </div></div>`;
  const screens = [window.CB.mount($('[data-s="list"]', root), { mode: 'static', screen: 'list', storeKey: key + '-cb' }), window.CB.mount($('[data-s="station"]', root), { mode: 'static', screen: 'station', storeKey: key + '-cb' })];
  screens[1].set({ bike: 'mensa-12' });
  $('[data-comp]', root).innerHTML = `<p style="margin:0 0 10px;font:600 13px var(--f-body);color:var(--muted)">Komponenten</p><div style="background:var(--cb-bg);padding:var(--cb-space);border-radius:var(--cb-radius);font-family:'IBM Plex Sans',sans-serif;font-size:var(--cb-font);color:var(--cb-text);display:grid;gap:10px">
    <h4 class="vc-tok-h" style="margin:0">Überschrift</h4><p style="margin:0">Fließtext in der Basisgröße. <span style="color:var(--cb-muted)">Sekundärtext</span></p>
    <div class="cb-chips" aria-hidden="true"><span class="cb-chip" aria-pressed="true">Alle</span><span class="cb-chip">E-Bike</span><span class="cb-chip">Stadtrad</span></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><span class="cb-btn cb-primary" style="margin:0">Primär</span><span class="cb-btn cb-secondary" style="margin:0">Sekundär</span></div>
    <span class="cb-card" style="cursor:default"><span class="cb-card-main"><b>Stationskarte</b><small>120 m entfernt</small></span><span class="cb-avail ok">4 frei</span></span>
    <div class="cb-banner cb-banner-off" style="margin:0">Hinweisbanner</div></div>`;
  const hosts = [...$$('.cb-host', root)];
  const checks = () => {
    const c1 = contrast(T.primary, '#FFFFFF'), c2 = contrast(T.secondary, '#FFFFFF'), c3 = contrast('#1F2937', T.bg);
    return [
      ['Primärfarbe mit weißer Schrift ≥ 4,5 : 1', c1 >= 4.5, c1],
      ['Sekundärfarbe mit weißer Schrift ≥ 4,5 : 1', c2 >= 4.5, c2],
      ['Text auf Hintergrund ≥ 4,5 : 1', c3 >= 4.5, c3],
      ['Textgröße mindestens 15 px', T.font >= 15],
      ['Typografische Skala zwischen 1,125 und 1,5', T.scale >= 1.125 && T.scale <= 1.5],
      ['Spacing-Basis im 4-px-Raster', T.space % 4 === 0]
    ];
  };
  const fmt = (n) => n.toFixed(2).replace('.', ',');
  const cssOut = () => tokenCss(T);
  const jsonOut = () => tokenJson(T);
  const apply = (save = true) => {
    for (const h of hosts) {
      const s = h.style;
      s.setProperty('--cb-primary', T.primary); s.setProperty('--cb-secondary', T.secondary); s.setProperty('--cb-bg', T.bg);
      s.setProperty('--cb-font', T.font + 'px'); s.setProperty('--cb-radius', T.radius + 'px'); s.setProperty('--cb-space', T.space + 'px');
      s.setProperty('--cb-border', T.border + 'px'); s.setProperty('--cb-shadow', SH[T.shadow]); s.setProperty('--cb-h', Math.round(T.font * T.scale * T.scale) + 'px');
      h.dataset.btn = T.button;
    }
    for (const el of $$('[data-t]', root)) el.value = T[el.dataset.t];
    $('[data-o="font"]', root).textContent = T.font + ' px'; $('[data-o="scale"]', root).textContent = String(T.scale).replace('.', ',');
    $('[data-o="radius"]', root).textContent = T.radius + ' px'; $('[data-o="space"]', root).textContent = T.space + ' px'; $('[data-o="border"]', root).textContent = T.border + ' px';
    const cs = checks();
    $('[data-contrast]', root).innerHTML = cs.slice(0, 3).map(([l, ok, v]) => `<div><b class="${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✗'}</b> ${l.split(' ≥')[0]}: ${fmt(v)} : 1</div>`).join('');
    $('[data-code]', root).textContent = cssOut();
    if (save) store.set(key, T);
    if (opts.onChange) opts.onChange(T, cs);
  };
  root.addEventListener('input', (e) => { const k = e.target.dataset.t; if (!k) return; T[k] = e.target.type === 'range' ? +e.target.value : e.target.value; apply(); });
  root.addEventListener('change', (e) => { const k = e.target.dataset.t; if (!k) return; T[k] = e.target.type === 'range' ? +e.target.value : e.target.value; apply(); });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    if (b.dataset.x === 'css') download('campus-bike-tokens.css', cssOut(), 'text/css');
    if (b.dataset.x === 'json') download('campus-bike-tokens.json', jsonOut(), 'application/json');
    if (b.dataset.x === 'copy') copy(cssOut());
    if (b.dataset.x === 'reset') { T = Object.assign({}, TOK_DEFAULT); apply(); toast('Tokens zurückgesetzt'); }
  });
  apply(false);
  return { get: () => T, refresh: () => apply(false), checks, cssOut, jsonOut, isDefault: () => Object.keys(TOK_DEFAULT).every((k) => TOK_DEFAULT[k] === T[k]) };
}
VC.tokenEditor = tokenEditor;
VC.TOK_DEFAULT = TOK_DEFAULT;

/* ================================================================
   Kapitel 09: Reservierungskomponente in zehn Zuständen
   ================================================================ */
const RC_STATES = {
  default: ['Default', 'Ausgangszustand mit gewähltem Rad. Die primäre Aktion ist klar erkennbar.', 'Ohne klaren Default wissen Menschen nicht, was sie tun können.'],
  hover: ['Hover', 'Der Mauszeiger liegt über dem Button: leicht dunkler. Auf Touch-Geräten gibt es diesen Zustand nicht.', 'Wichtige Informationen dürfen nie nur im Hover erscheinen.'],
  focus: ['Focus', 'Per Tastatur ausgewählt: deutlicher Fokusrahmen (3 px, Kontrast ≥ 3 : 1).', 'Fehlt der Fokus, verlieren Tastatur- und Screenreader-Nutzende die Orientierung (WCAG 2.4.7).'],
  active: ['Active', 'Während des Drückens: dunkler und minimal kleiner. Spürbare Bestätigung der Eingabe.', 'Ohne Rückmeldung tippen Menschen mehrfach.'],
  disabled: ['Disabled', 'Noch kein Rad gewählt. Der Button ist inaktiv, ein Hinweis erklärt warum.', 'Deaktivierte Buttons ohne Erklärung frustrieren. Alternative: aktiv lassen und beim Tippen den Hinweis zeigen.'],
  loading: ['Loading', 'Anfrage läuft: Spinner, Text „Wird reserviert …“, Button gegen doppeltes Auslösen gesperrt.', 'Ohne Ladezustand entstehen Doppelreservierungen und Unsicherheit.'],
  empty: ['Empty', 'An der Station ist kein Rad frei. Erklärung und Alternative statt leerer Fläche.', 'Leere Flächen wirken wie Fehler. Ein guter Leerzustand bietet den nächsten Schritt an.'],
  error: ['Error', 'Das Rad wurde gerade vergeben. Ursache in Alltagssprache, nächster Schritt, Auswahl bleibt erhalten.', 'Technische Codes oder „Fehler aufgetreten“ helfen niemandem (WCAG 3.3.1, 3.3.3).'],
  success: ['Success', 'Reservierung bestätigt, mit Rad, Station und Countdown. Für Screenreader als Statusmeldung angesagt.', 'Ohne Bestätigung wissen Menschen nicht, ob es geklappt hat.'],
  offline: ['Offline', 'Keine Verbindung: Hinweis, Reservieren gesperrt, gespeicherte Informationen bleiben sichtbar.', 'Ohne Offline-Zustand hängt die App im Laden oder zeigt veraltete Daten als aktuell.']
};
VC.RC_STATES = RC_STATES;
function reservationCard(s) {
  const sel = `<div class="rc-sel" aria-hidden="true"><span class="${s === 'disabled' ? '' : 'on'}">E-Bike 12</span><span>E-Bike 14</span></div>`;
  const btn = (label, extra = '', inner = '') => `<button type="button" class="rc-btn" ${extra}>${inner}${label}</button>`;
  let body = '';
  switch (s) {
    case 'empty': return `<div class="rc" data-s="empty"><h4>Station Sportzentrum</h4><p class="sub">650 m entfernt</p><div class="rc-empty"><b>Gerade keine Räder frei</b><p class="sub">Nächste Station mit freien Rädern: Mensa, 120 m vom Sportzentrum.</p>${btn('Mensa öffnen')}</div></div>`;
    case 'success': return `<div class="rc" data-s="success"><h4>Reserviert</h4><div class="rc-msg ok" role="status">✓ E-Bike 12 an der Mensa ist für Sie reserviert.</div><p style="font:700 34px 'IBM Plex Mono',monospace;color:#5B2E90;margin:12px 0 2px;text-align:center">14:59</p><p class="sub" style="text-align:center">bleibt das Rad für Sie frei</p>${btn('Reservierung stornieren', 'style="background:#fff;color:#5B2E90;border-color:#5B2E90"')}</div>`;
    case 'disabled': body = btn('Reservieren', 'aria-disabled="true" aria-describedby="rc-h"') + `<div class="rc-msg info" id="rc-h">Wählen Sie zuerst ein Rad aus.</div>`; break;
    case 'loading': body = btn('Wird reserviert …', 'aria-disabled="true" aria-busy="true"', '<span class="rc-spin" aria-hidden="true"></span>'); break;
    case 'error': body = `<div class="rc-msg err" role="alert">Das Rad wurde gerade von jemand anderem reserviert. Bitte wählen Sie ein anderes Rad.</div>` + btn('Reservieren'); break;
    case 'offline': body = `<div class="rc-msg off" role="status">Keine Verbindung. Reservieren ist erst wieder online möglich.</div>` + btn('Reservieren', 'aria-disabled="true"'); break;
    default: body = btn('Reservieren');
  }
  return `<div class="rc" data-s="${s}"><h4>Station Mensa</h4><p class="sub">120 m entfernt · 4 Räder frei</p>${sel}${body}</div>`;
}
VC.reservationCard = reservationCard;
function initStateLab() {
  const seg = $('#vc-sl-seg'), stage = $('#vc-sl-stage'), txt = $('#vc-sl-text');
  seg.innerHTML = Object.entries(RC_STATES).map(([k, v], i) => `<button type="button" aria-pressed="${i === 0}" data-st="${k}">${v[0]}</button>`).join('');
  const show = (k) => {
    stage.innerHTML = reservationCard(k);
    const [t, d, u] = RC_STATES[k];
    txt.innerHTML = `<h3>${t}</h3><p>${d}</p><dl><dt>Auswirkung auf die Benutzbarkeit</dt><dd>${u}</dd></dl>${k === 'hover' || k === 'focus' || k === 'active' ? '<p class="small muted">Dieser Zustand wird hier dauerhaft gezeigt. Probieren Sie ihn auch echt: mit der Maus über den Button fahren oder mit Tab hinspringen.</p>' : ''}`;
  };
  seg.addEventListener('click', (e) => { const b = e.target.closest('[data-st]'); if (!b) return; pressGroup(seg, b); show(b.dataset.st); });
  stage.addEventListener('click', (e) => { if (e.target.closest('.rc-btn')) e.preventDefault(); });
  show('default');
}

/* ================================================================
   Kapitel 09 und Labor 6: Zustandsmaschine der Reservierung
   ================================================================ */
const SM = {
  states: { idle: ['Kein Rad gewählt', 'disabled'], ready: ['Rad gewählt', 'default'], loading: ['Wird reserviert', 'loading'], error: ['Fehler', 'error'], reserved: ['Reserviert', 'success'], offline: ['Offline', 'offline'] },
  pos: { idle: [20, 150], ready: [215, 150], loading: [410, 150], error: [410, 270], reserved: [620, 150], offline: [215, 270] },
  ev: { select: 'Rad wählen', reserve: 'Reservieren', ok: 'erfolgreich', fail: 'vergeben', cancel: 'Stornieren', expire: 'Zeit abgelaufen', lost: 'Verbindung weg', back: 'Verbindung zurück' },
  tr: [['idle', 'select', 'ready'], ['ready', 'reserve', 'loading'], ['loading', 'ok', 'reserved'], ['loading', 'fail', 'error'], ['error', 'select', 'ready'], ['reserved', 'cancel', 'idle'], ['reserved', 'expire', 'idle'], ['ready', 'lost', 'offline'], ['loading', 'lost', 'offline'], ['offline', 'back', 'ready']],
  paths: [['M140 172 H213', 177, 164, 'middle'], ['M335 172 H408', 372, 164, 'middle'], ['M530 172 H618', 574, 160, 'middle'], ['M470 194 V268', 478, 238, 'start'],
    ['M410 300 C372 300 342 240 318 196', 372, 318, 'middle'], ['M690 150 C690 70 70 70 70 148', 380, 84, 'middle'], ['M710 150 C710 8 50 8 50 148', 380, 40, 'middle'],
    ['M255 194 V268', 249, 238, 'end'], ['M425 194 L335 270', 392, 214, 'start'], ['M295 268 V196', 301, 256, 'start']]
};
VC.SM = SM;
function stateMachine(fig, stageEl, evEl, logEl) {
  let cur = 'idle';
  const W = 120, H = 44;
  const cx = (s) => SM.pos[s][0] + W / 2, cy = (s) => SM.pos[s][1] + H / 2;
  fig.innerHTML = `<svg viewBox="0 0 760 330" role="group" aria-label="Zustandsdiagramm der Reservierung"><defs><marker id="vc-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--control-border)"/></marker></defs>
    ${SM.tr.map((t, i) => { const [d, lx, ly, an] = SM.paths[i]; return `<path class="tr" data-i="${i}" d="${d}"/><text class="lbl" x="${lx}" y="${ly}" text-anchor="${an}">${SM.ev[t[1]]}</text>`; }).join('')}
    ${Object.entries(SM.states).map(([k, [l]]) => `<g class="st" data-s="${k}"><rect x="${SM.pos[k][0]}" y="${SM.pos[k][1]}" width="${W}" height="${H}" rx="10"/><text x="${cx(k)}" y="${cy(k) + 4}" text-anchor="middle" class="vc-svg-t" style="font-size:12px">${l}</text></g>`).join('')}</svg>
    <figcaption>Zustände als Kästen, Ereignisse an den Pfeilen. Der aktuelle Zustand ist gefüllt, mögliche Übergänge sind hervorgehoben.</figcaption>`;
  const render = (lastI) => {
    for (const g of $$('.st', fig)) g.classList.toggle('on', g.dataset.s === cur);
    for (const p of $$('.tr', fig)) p.classList.toggle('on', SM.tr[+p.dataset.i][0] === cur);
    stageEl.innerHTML = reservationCard(SM.states[cur][1]);
    const possible = SM.tr.filter((t) => t[0] === cur).map((t) => t[1]);
    evEl.innerHTML = Object.entries(SM.ev).map(([k, l]) => `<button type="button" class="vc-choice" data-ev="${k}" ${possible.includes(k) ? '' : 'disabled aria-disabled="true"'}>${l}</button>`).join('') + '<button type="button" class="btn btn-sm" data-ev="reset">Zurücksetzen</button>';
  };
  evEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ev]'); if (!b || b.disabled) return;
    if (b.dataset.ev === 'reset') { cur = 'idle'; logEl.innerHTML = ''; render(); return; }
    const t = SM.tr.find((x) => x[0] === cur && x[1] === b.dataset.ev); if (!t) return;
    const li = document.createElement('li'); li.textContent = `${SM.states[cur][0]} –${SM.ev[t[1]]}→ ${SM.states[t[2]][0]}`; logEl.prepend(li);
    cur = t[2]; render();
    const nb = evEl.querySelector('button:not([disabled])'); if (nb) nb.focus();
  });
  render();
}
VC.stateMachine = stateMachine;

/* ================================================================
   Kapitel 10: Versionsverlauf (Simulation)
   ================================================================ */
function initGit() {
  const root = $('#vc-git');
  const START = [['a1f3', 'Stationsliste mit fiktiven Daten', false], ['b7c2', 'Detailansicht und Zurück', false], ['c9d0', 'Reservieren mit Countdown', false]];
  let log = START.map((x) => x.slice()), head = 2, step = 0;
  const NEXT = [['d4e8', 'Filter nach Radtyp (Filter zeigt falsche Räder)', true], ['e2a6', 'Kartenansicht', false]];
  const render = (msg) => {
    root.innerHTML = `<div class="vc-git"><ol aria-label="Versionsverlauf, neuester Stand unten">${log.map(([h, m, broken], i) => `<li class="${i === head ? 'head' : ''} ${broken ? 'broken' : ''} ${i > head ? 'gone' : ''}"><span class="dot" aria-hidden="true"></span><span>${esc(m)}${broken ? ' <span class="vc-tag bad">Fehler</span>' : ''}${i === head ? ' <span class="vc-tag">aktueller Stand</span>' : ''}${i > head ? ' <span class="visually-hidden">(verworfen)</span>' : ''}</span><span class="mono">${h}</span></li>`).join('')}</ol>
      <div class="vc-btnrow">${step < NEXT.length ? `<button type="button" class="btn btn-sm btn-primary" data-g="commit">Nächsten Schritt umsetzen und committen</button>` : ''}<button type="button" class="btn btn-sm" data-g="back" ${head < 1 ? 'disabled' : ''}>Rollback auf vorherigen Stand</button><button type="button" class="btn btn-sm" data-g="reset">Zurücksetzen</button></div>
      <div aria-live="polite">${msg ? `<div class="feedback info"><p>${msg}</p></div>` : ''}</div></div>`;
  };
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    if (b.dataset.g === 'commit') {
      log = log.slice(0, head + 1); log.push(NEXT[step].slice()); head = log.length - 1; step++;
      render(log[head][2] ? '<strong>Neuer Commit mit Fehler.</strong> Der Filter zeigt falsche Räder. Weil der vorherige Stand funktionierte, wissen Sie: Der Fehler liegt in diesem Schritt. Sie können ihn gezielt korrigieren oder per Rollback zurück.' : 'Neuer Commit. Nach dem Test ist dieser Stand ein sicherer Checkpoint.');
    } else if (b.dataset.g === 'back') {
      head = Math.max(0, head - 1); render(`Rollback: Der Stand „${esc(log[head][1])}“ ist wieder aktiv. Spätere Commits bleiben in Git erhalten und lassen sich vergleichen, hier ausgegraut.`);
    } else { log = START.map((x) => x.slice()); head = 2; step = 0; render(); }
  });
  render();
}

/* ================================================================
   Kapitel 12: Readiness-Check
   ================================================================ */
function initReady() {
  const C = [
    ['flow', 'Der Hauptablauf funktioniert ohne Fehler', true],
    ['ds', 'Die Gestaltung folgt einem Designsystem', true],
    ['spec', 'Es gibt eine Spezifikation mit Akzeptanzkriterien', true],
    ['tested', 'Funktionstests gegen alle Kriterien sind bestanden', true],
    ['a11y', 'Ein Accessibility-Audit wurde durchgeführt', false],
    ['users', 'Usability-Test mit Nutzenden durchgeführt', false],
    ['readable', 'Der Code ist gelesen, strukturiert und dokumentiert', false],
    ['git', 'Versionierung mit nachvollziehbarer Historie', true],
    ['security', 'Sicherheitsprüfung durch Fachleute', false],
    ['privacy', 'Datenschutzkonzept für echte Personendaten', false],
    ['backend', 'Backend für geteilte, echte Daten', false],
    ['ops', 'Betrieb, Wartung und Verantwortliche geklärt', false]
  ];
  const U = [
    ['Interne Designexploration', [], 'Für Exploration genügt fast alles, was Ideen sichtbar macht. Wichtig ist nur, dass das Team weiß, dass es Wegwerfware ist.'],
    ['Präsentation', ['flow', 'ds'], 'Ein stabiler Hauptablauf und eine konsistente Gestaltung genügen. Sagen Sie dazu, dass es ein Prototyp ist.'],
    ['Funktionaler Prototyp', ['flow', 'spec', 'tested'], 'Akzeptanzkriterien und bestandene Tests machen den Prototyp verlässlich für die Arbeit im Team.'],
    ['Usability-Test', ['flow', 'tested', 'a11y'], 'Für Tests mit Menschen sollte der Ablauf stabil sein und grundlegend barrierefrei, damit nicht Fehler statt Gestaltung getestet werden.'],
    ['Weiterentwicklung durch Entwickler', ['spec', 'tested', 'readable', 'git', 'ds'], 'Für eine Übergabe zählen Lesbarkeit, Dokumentation, Historie und klare Anforderungen mehr als der äußere Eindruck.'],
    ['Produktiver Einsatz', ['flow', 'spec', 'tested', 'a11y', 'users', 'readable', 'git', 'security', 'privacy', 'backend', 'ops'], 'Für den echten Betrieb mit Personendaten braucht es alle Punkte, insbesondere Sicherheit, Datenschutz, Backend und Verantwortliche. Ein funktionierender Prototyp allein reicht nie.']
  ];
  const root = $('#vc-ready');
  root.innerHTML = `<div class="vc-checks" role="group" aria-label="Eigenschaften der Anwendung">${C.map(([k, l, d]) => `<label><input type="checkbox" data-c="${k}" ${d ? 'checked' : ''}> <span>${l}</span></label>`).join('')}</div>
    <p class="small muted" style="margin-top:10px">Voreingestellt ist der Stand des Campus-Bike-Prototyps nach Kapitel 10. Ändern Sie die Häkchen und beobachten Sie die Einstufung.</p>
    <h4 style="margin:18px 0 10px">Eignung</h4><div class="vc-ready" data-out aria-live="polite"></div>`;
  const render = () => {
    const on = new Set($$('[data-c]', root).filter((i) => i.checked).map((i) => i.dataset.c));
    $('[data-out]', root).innerHTML = U.map(([t, need, why]) => {
      const miss = need.filter((n) => !on.has(n)), ok = !miss.length, part = !ok && miss.length <= Math.ceil(need.length / 3);
      return `<div><b>${t}</b><span class="vc-tag ${ok ? 'ok' : part ? 'warn' : 'bad'}">${ok ? 'geeignet' : part ? 'mit Einschränkung' : 'nicht geeignet'}</span><p>${why}${miss.length ? ` <br><span class="muted">Fehlt: ${miss.map((m) => C.find((c) => c[0] === m)[1]).join(' · ')}</span>` : ''}</p></div>`;
    }).join('');
  };
  root.addEventListener('change', render);
  render();
}

VC.inits.push(initMatrix, initFidelity, initRoles, initDiamond, initMethod, initFinder, () => inspector($('#vc-insp-root')), initArch, initReqs, initPromptLab,
  () => tokenEditor($('#vc-tokens'), { key: 'tokens' }), initStateLab, () => stateMachine($('#vc-sm-fig'), $('#vc-sm-stage'), $('#vc-sm-events'), $('#vc-sm-log')), initGit, initReady);
})();
