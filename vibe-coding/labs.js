/* Lernmodul 14 · Laborübungen 1–7 sowie Debugging- und Audit-Komponente (auch in Kapitel 10 und 11)
   Labor 8 (Project Lab) steht in tools.js. Jeder Laborstand liegt unter vc1:labs. */
(() => {
'use strict';
const VC = window.VC;
const { $, $$, esc, store, toast, download, copy, pressGroup, markDone } = VC;
const labGet = (id, d) => (store.get('labs', {})[id] || d);
const labSet = (id, v) => { const all = store.get('labs', {}); all[id] = v; store.set('labs', all); };
const labDel = (id) => { const all = store.get('labs', {}); delete all[id]; store.set('labs', all); };
const resetBtn = (id, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Labor zurücksetzen'; b.addEventListener('click', () => { if (!confirm('Labor zurücksetzen? Ihre Eingaben in diesem Labor werden gelöscht.')) return; labDel(id); fn(); toast('Labor zurückgesetzt'); }); return b; };
const fbBox = (ok, title, html) => `<div class="feedback ${ok ? 'ok' : 'info'}" role="status"><p><strong>${title}</strong></p>${html}</div>`;
const part = (t) => `<h3 class="vc-h3" style="margin-top:8px">${t}</h3>`;

/* ================================================================
   Labor 1 · Workflow Lab
   ================================================================ */
function labWorkflow() {
  const root = $('#lab-workflow-root');
  const F = ['Papier oder Skizze', 'Figma-Klickprototyp', 'Funktionaler Code-Prototyp', 'Produktivcode'];
  const W = ['ohne KI-Werkzeug', 'Design-to-Code', 'App-Builder', 'Coding Agent', 'KI-Entwicklungsumgebung', 'Chat'];
  const V = ['explorativ', 'kontrolliert'];
  const S = [
    { t: 'Workshop, zwei Stunden: Das Team will drei grundverschiedene Ideen für ein Mensa-Feedback vergleichen. Unklar ist noch, welche Struktur überhaupt trägt.', f: [0], w: [0], v: [0], e: 'Strukturfrage, viele Varianten, wenig Zeit: Papier ist am schnellsten. KI würde hier eher Detailtreue erzeugen, die vom Wesentlichen ablenkt.' },
    { t: 'Die Onboarding-Entwürfe liegen fertig in Figma. Nächste Woche sollen Testpersonen die Übergänge erleben. Der Code wird danach nicht weiterverwendet.', f: [1, 2], w: [1], v: [0], e: 'Nah am vorhandenen Entwurf, schnell, Wegwerfcode: Design-to-Code passt. Klick- oder Code-Prototyp sind beide vertretbar.' },
    { t: 'Campus Bike soll mit Countdown, Stornieren und gespeicherter Reservierung mit fünf Studierenden getestet und danach weiterentwickelt werden. Das Team hat Grundkenntnisse in HTML, CSS und JS.', f: [2], w: [3, 4], v: [1], e: 'Echtes Verhalten und Weiterentwicklung: funktionaler Prototyp in einem eigenen Projektordner, kontrolliert mit Spezifikation, Tests und Versionierung.' },
    { t: 'Eine Gründungsidee für eine Tauschbörse im Wohnheim braucht in einer Woche eine Demo mit geteilten Daten mehrerer Personen. Niemand im Team programmiert.', f: [2], w: [2], v: [0], e: 'Geteilte Daten ohne Vorwissen: Ein App-Builder bringt Datenbank und Hosting mit. Explorativ, weil es um eine Demo geht. Nur fiktive Daten verwenden.' },
    { t: 'In der produktiven Hochschul-App ist ein Formular per Tastatur nicht bedienbar. Der Code liegt in einem Repository, das ein Entwicklungsteam betreut.', f: [3], w: [3, 4], v: [1], e: 'Produktivcode mit Verantwortung: gezielte Änderung im Repository, kontrolliert, mit Review durch das Entwicklungsteam.' },
    { t: 'Sie möchten verstehen, wie ein responsives CSS-Grid funktioniert, um mit dem Entwicklungsteam besser sprechen zu können.', f: [2], w: [5, 4], v: [0], e: 'Lernen an kleinen Beispielen: Chat oder Editor mit KI-Erklärungen, explorativ und mit eigenem Ausprobieren im Browser.' }
  ];
  const render = () => {
    const st = labGet('lab-workflow', {});
    root.innerHTML = part('Sechs Situationen') + `<div class="vc-items">${S.map((s, i) => `<div class="vc-item" data-i="${i}"><p>${i + 1}. ${esc(s.t)}</p>
      <div class="vc-cols3">${[['f', 'Fidelity', F], ['w', 'Werkzeugkategorie', W], ['v', 'Vorgehen', V]].map(([k, l, o]) => `<label class="field" style="margin:0"><span class="lbl">${l}</span><select data-k="${k}"><option value="">Bitte wählen</option>${o.map((x, n) => `<option value="${n}" ${String(st[i + k]) === String(n) ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`).join('')}</div>
      <div class="row-btns" style="margin-top:14px"><button type="button" class="btn btn-primary" data-check>Auswahl prüfen</button></div><div data-out></div>`;
    root.querySelector('.row-btns').append(resetBtn('lab-workflow', render));
  };
  root.addEventListener('change', (e) => { const s = e.target.closest('select[data-k]'); if (!s) return; const st = labGet('lab-workflow', {}); st[s.closest('.vc-item').dataset.i + s.dataset.k] = s.value; labSet('lab-workflow', st); });
  root.addEventListener('click', (e) => {
    if (!e.target.closest('[data-check]')) return;
    let n = 0, open = 0;
    for (const it of $$('.vc-item', root)) {
      const s = S[+it.dataset.i]; let ok = 0;
      const parts = ['f', 'w', 'v'].map((k) => { const v = it.querySelector(`[data-k="${k}"]`).value; if (v === '') { open++; return ''; } const r = s[k].includes(+v); if (r) ok++; return r ? '' : k; });
      n += ok;
      it.classList.toggle('is-right', ok === 3); it.classList.toggle('is-wrong', ok < 3);
      const lab = { f: 'Fidelity', w: 'Werkzeug', v: 'Vorgehen' };
      it.querySelector('.fb').innerHTML = `<b>${ok} von 3 passend${parts.filter(Boolean).length ? ` (prüfen: ${parts.filter(Boolean).map((k) => lab[k]).join(', ')})` : ''}.</b> ${esc(s.e)}`;
    }
    const pass = n >= 14 && !open;
    $('[data-out]', root).innerHTML = fbBox(pass, `${n} von 18 Entscheidungen passend${open ? `, ${open} offen` : ''}.`, `<p>${pass ? 'Bestanden. Sie wählen Methoden nach Testfrage, Reifegrad und Rahmenbedingungen.' : 'Für das Bestehen braucht es mindestens 14 passende Entscheidungen. Lesen Sie die Erläuterungen und passen Sie Ihre Wahl an.'}</p><p><b>Auswertung:</b> Die Fidelity folgt der Frage, die Werkzeugkategorie dem Ausgangsmaterial und der Weiterverwendung, das Vorgehen dem Reifegrad. Kontrolliert wird es, sobald Code weiterverwendet oder produktiv eingesetzt wird.</p>`);
    if (pass) markDone('lab-workflow');
  });
  render();
}

/* ================================================================
   Labor 2 · Technical Lab
   ================================================================ */
function labTechnik() {
  const root = $('#lab-technik-root');
  const TASKS = [
    ['css', 'Schalten Sie CSS aus. Was bleibt von der Karte, was verschwindet?', 'Struktur und Inhalt bleiben, Gestaltung und Hierarchie verschwinden. CSS ist nur die Darstellungsschicht.'],
    ['accent', 'Ändern Sie die Akzentfarbe. Welche Datei müsste eine KI dafür ändern?', 'Nur das CSS. Eine gezielte Anweisung lautet: „Ändere in styles.css nur den Wert von --color-action-primary.“'],
    ['dead', 'Schalten Sie JavaScript aus und klicken Sie auf „Reservieren“.', 'Nichts passiert: Ohne JavaScript reagiert niemand auf das Klick-Ereignis. Ein typischer Fehlerbericht wäre: „Nach Klick keine Reaktion, Konsole prüfen.“'],
    ['semsrc', 'Schalten Sie semantisches HTML aus und sehen Sie sich den HTML-Quelltext an. Welches Element ist der Button jetzt?', 'Ein div. Es sieht gleich aus, ist aber per Tastatur nicht erreichbar und für Screenreader keine Schaltfläche. Das passiert in KI-Code häufig.'],
    ['pad', 'Verändern Sie den Innenabstand. Welche Gestaltungsentscheidung steckt dahinter?', 'Spacing ist ein Token. Im Designsystem sollte der Wert aus einer Skala stammen, z. B. 12 oder 16 px, nicht beliebig sein.']
  ];
  const OBS = [
    ['Der Screenreader liest „Reservieren“ nicht als Schaltfläche vor.', 0, 'Semantik ist Aufgabe von HTML: <button> statt <div>.'],
    ['Die Karte hat auf dem Smartphone zu wenig Innenabstand.', 1, 'Abstände legt CSS fest, idealerweise über Spacing-Tokens.'],
    ['Nach dem Tippen auf „Reservieren“ erscheint keine Bestätigung.', 2, 'Die Reaktion auf ein Ereignis programmiert JavaScript.'],
    ['Die Reihenfolge der Inhalte ist für Screenreader unlogisch.', 0, 'Die Lesereihenfolge folgt der Struktur im HTML.'],
    ['Der Fokusrahmen ist unsichtbar.', 1, 'Der sichtbare Fokus wird per CSS gestaltet, etwa mit :focus-visible.'],
    ['Die Reservierung ist nach dem Neuladen verschwunden.', 2, 'Speichern im Local Storage erledigt JavaScript.'],
    ['Die Überschrift „Mensa“ ist ein div statt einer Überschrift.', 0, 'Überschriftenebenen sind Struktur, also HTML.'],
    ['Weißer Text auf hellem Violett ist schwer lesbar.', 1, 'Farben und damit Kontraste legt CSS fest, idealerweise über geprüfte Tokens.']
  ];
  const render = () => {
    const st = labGet('lab-technik', { tasks: [], obs: {} });
    root.innerHTML = part('Teil A · Untersuchungsaufträge') + `<ol class="vc-lab-steps" data-tasks>${TASKS.map(([k, t, ex]) => `<li data-k="${k}" class="${st.tasks.includes(k) ? 'ok' : ''}"><div><p>${t}</p>${st.tasks.includes(k) ? `<p class="small muted" style="margin-top:4px">${esc(ex)}</p>` : ''}</div><span class="small muted">${st.tasks.includes(k) ? 'erledigt' : 'offen'}</span></li>`).join('')}</ol><div data-insp></div>`
      + part('Teil B · Welche Schicht ist zuständig?') + `<div class="vc-items" data-obs></div><div class="row-btns" style="margin-top:14px"><button type="button" class="btn btn-primary" data-check>Zuordnung prüfen</button></div><div data-out></div>`;
    root.querySelector('.row-btns').append(resetBtn('lab-technik', render));
    const done = new Set(st.tasks);
    const hit = (k) => { if (done.has(k)) return; done.add(k); st.tasks = [...done]; labSet('lab-technik', st); const li = $(`[data-tasks] li[data-k="${k}"]`, root); li.classList.add('ok'); li.lastElementChild.textContent = 'erledigt'; const t = TASKS.find((x) => x[0] === k); li.firstElementChild.insertAdjacentHTML('beforeend', `<p class="small muted" style="margin-top:4px">${esc(t[2])}</p>`); toast('Auftrag erledigt'); };
    VC.inspector($('[data-insp]', root), { on: (ev, S) => {
      if (ev === 'toggle-css' && !S.css) hit('css');
      if (ev === 'accent') hit('accent');
      if (ev === 'click-dead') hit('dead');
      if ((ev === 'src-html' && !S.sem) || (ev === 'toggle-sem' && !S.sem && S.src === 'html')) hit('semsrc');
      if (ev === 'pad') hit('pad');
    } });
    const cl = VC.choiceList($('[data-obs]', root), OBS.map(([t, a, e]) => ({ t, a, e })), ['HTML', 'CSS', 'JavaScript']);
    $('[data-check]', root).addEventListener('click', () => {
      const r = cl.check(); const tasks = done.size;
      const pass = tasks === TASKS.length && r.n >= 6 && r.answered === OBS.length;
      $('[data-out]', root).innerHTML = fbBox(pass, `${r.n} von ${OBS.length} Zuordnungen richtig, ${tasks} von ${TASKS.length} Aufträgen erledigt.`, `<p>${pass ? 'Bestanden. Sie können Probleme der richtigen Schicht zuordnen und damit präzise Korrekturanweisungen schreiben.' : 'Für das Bestehen braucht es alle fünf Aufträge und mindestens 6 richtige Zuordnungen.'}</p><p><b>Auswertung:</b> HTML trägt Bedeutung und Reihenfolge, CSS Darstellung und Zustände wie Fokus, JavaScript Verhalten und Speicherung. Wer die Schicht benennt, grenzt die Änderung für die KI ein.</p>`);
      st.obsScore = r.n; labSet('lab-technik', st);
      if (pass) markDone('lab-technik');
    });
  };
  render();
}

/* ================================================================
   Labor 3 · Specification Lab
   ================================================================ */
function labSpec() {
  const root = $('#lab-spec-root');
  const IDEA = 'App-Idee „Mensa-Vorbestellung“: Studierende bestellen ihr Mittagessen vor und holen es ohne Warteschlange an einer Ausgabestelle ab. Prototyp ohne Bezahlung, mit fiktiven Gerichten.';
  const REQ = [
    ['Die App soll benutzerfreundlich sein.', 0, '„Benutzerfreundlich“ ist nicht prüfbar. Besser: „5 von 6 Testpersonen bestellen ohne Hilfe in unter 90 Sekunden.“'],
    ['Die Speiseliste zeigt für jedes Gericht Name, Preis, Allergene und ob es vegetarisch ist.', 1, 'Funktional und prüfbar: Jede der vier Angaben lässt sich beobachten.'],
    ['Bestellungen sind bis 10:30 Uhr am selben Tag möglich, danach ist der Button deaktiviert und erklärt warum.', 1, 'Funktional, mit klarer Regel, Zustand und Erklärung.'],
    ['Die Startseite lädt schnell.', 0, '„Schnell“ ohne Messgröße. Besser: „Die Speiseliste ist nach höchstens 1 Sekunde sichtbar.“'],
    ['Alle Bedienelemente sind per Tastatur erreichbar und haben einen sichtbaren Fokus.', 2, 'Nichtfunktional (Barrierefreiheit) und prüfbar per Tastaturtest.'],
    ['Die App hat ein modernes Design.', 0, 'Geschmacksurteil ohne Kriterium. Besser: Verweis auf Designsystem und Tokens.'],
    ['Textkontraste erfüllen WCAG 2.2 AA (mindestens 4,5 : 1).', 2, 'Nichtfunktional, messbar mit einem Kontrastprüfer.'],
    ['Nach dem Absenden erscheint eine Abholnummer und die Bestellung bleibt nach Neuladen sichtbar.', 1, 'Funktional, beobachtbar, inklusive Persistenz.']
  ];
  const VAGUE = ['schnell', 'einfach', 'intuitiv', 'schön', 'modern', 'benutzerfreundlich', 'gut', 'cool', 'optimal', 'irgendwie', 'ansprechend', 'nutzerfreundlich', 'übersichtlich', 'etc', 'usw'];
  const F = [['role', 'Als …', 'z. B. Studentin mit 30 Minuten Mittagspause'], ['want', 'möchte ich …', 'z. B. mein Essen vorbestellen'], ['why', 'damit …', 'z. B. ich nicht in der Schlange warte'], ['g1', 'Kriterium 1 · Gegeben', ''], ['w1', 'Wenn', ''], ['t1', 'Dann', ''], ['g2', 'Kriterium 2 · Gegeben', ''], ['w2', 'Wenn', ''], ['t2', 'Dann', '']];
  const EX = { role: 'Studentin mit 30 Minuten Mittagspause', want: 'mein Mittagessen bis 10:30 Uhr vorbestellen', why: 'ich es ohne Warteschlange abholen kann', g1: 'ein Gericht im Warenkorb vor 10:30 Uhr', w1: 'ich auf „Bestellen“ tippe', t1: 'erscheint eine Abholnummer und die Bestellung steht unter „Meine Bestellungen“', g2: 'es ist 10:31 Uhr', w2: 'ich die Speiseliste öffne', t2: 'ist „Bestellen“ deaktiviert und ein Hinweis nennt die Bestellfrist 10:30 Uhr' };
  const checkField = (k, v) => {
    const t = (v || '').trim(), low = t.toLowerCase(); const issues = [];
    if (t.length < (k === 'role' ? 6 : 10)) issues.push('zu knapp');
    const vg = VAGUE.filter((w) => new RegExp('(^|[^a-zäöüß])' + w + '([^a-zäöüß]|$)').test(low)); if (vg.length) issues.push('vage: ' + vg.join(', '));
    if (/^t\d/.test(k) && !/(erscheint|zeigt|ist|wird|steht|sieht|bleibt|öffnet|enthält|meldet|deaktiviert|angezeigt)/.test(low)) issues.push('kein beobachtbares Ergebnis erkennbar');
    if (k === 'role' && /^(user|nutzer|benutzer|man)$/.test(low)) issues.push('Rolle zu allgemein');
    return issues;
  };
  const md = (st) => `# User Story: Mensa-Vorbestellung\n\nAls ${st.role || '[Rolle]'} möchte ich ${st.want || '[Ziel]'}, damit ${st.why || '[Nutzen]'}.\n\n## Akzeptanzkriterien\n\n1. **Gegeben** ${st.g1 || '…'}\n   **Wenn** ${st.w1 || '…'}\n   **Dann** ${st.t1 || '…'}\n\n2. **Gegeben** ${st.g2 || '…'}\n   **Wenn** ${st.w2 || '…'}\n   **Dann** ${st.t2 || '…'}\n`;
  const render = () => {
    const st = labGet('lab-spec', {});
    root.innerHTML = `<div class="vc-qctx">${esc(IDEA)}</div>` + part('Teil A · Anforderungen bewerten') + '<div data-req></div><div class="row-btns" style="margin-top:12px"><button type="button" class="btn btn-primary" data-a>Bewertung prüfen</button></div><div data-outa></div>'
      + part('Teil B · User Story und Akzeptanzkriterien') + `<div class="vc-cols"><form class="vc-bld-form" onsubmit="return false">${F.map(([k, l, ph]) => `<div class="vc-fld"><label for="ls-${k}">${l}</label><input type="text" id="ls-${k}" data-f="${k}" value="${esc(st[k] || '')}" ${ph ? `placeholder="${esc(ph)}"` : ''}><p class="help" data-h="${k}" aria-live="polite"></p></div>`).join('')}</form>
        <div><p class="small muted" style="margin:0 0 6px">Vorschau (Markdown)</p><pre class="vc-pre" data-md></pre><div class="vc-btnrow"><button type="button" class="btn btn-sm" data-ex>Beispiel zeigen</button><button type="button" class="btn btn-sm" data-copy>Kopieren</button><button type="button" class="btn btn-sm" data-dl>Als Markdown herunterladen</button></div></div></div>
        <div class="row-btns" style="margin-top:12px"><button type="button" class="btn btn-primary" data-b>Story prüfen</button></div><div data-outb></div>`;
    root.querySelectorAll('.row-btns')[1].append(resetBtn('lab-spec', render));
    const cl = VC.choiceList($('[data-req]', root), REQ.map(([t, a, e]) => ({ t, a, e })), ['vage, nicht prüfbar', 'funktional und prüfbar', 'nichtfunktional und prüfbar']);
    const upd = () => { const s = labGet('lab-spec', {}); $('[data-md]', root).textContent = md(s); };
    upd();
    $('[data-a]', root).addEventListener('click', () => { const r = cl.check(); const s = labGet('lab-spec', {}); s.a = r.n; labSet('lab-spec', s); $('[data-outa]', root).innerHTML = fbBox(r.n >= 6, `${r.n} von 8 richtig.`, '<p>Prüfbar ist eine Anforderung, wenn eine zweite Person ohne Rückfrage entscheiden kann, ob sie erfüllt ist.</p>'); });
    root.addEventListener('input', (e) => { const k = e.target.dataset.f; if (!k) return; const s = labGet('lab-spec', {}); s[k] = e.target.value; labSet('lab-spec', s); upd(); });
    $('[data-ex]', root).addEventListener('click', () => { const s = Object.assign(labGet('lab-spec', {}), EX); labSet('lab-spec', s); for (const [k] of F) $(`[data-f="${k}"]`, root).value = s[k]; upd(); toast('Beispiel eingesetzt'); });
    $('[data-copy]', root).addEventListener('click', () => copy(md(labGet('lab-spec', {}))));
    $('[data-dl]', root).addEventListener('click', () => download('user-story-mensa.md', md(labGet('lab-spec', {}))));
    $('[data-b]', root).addEventListener('click', () => {
      const s = labGet('lab-spec', {}); let bad = 0;
      for (const [k] of F) { const is = checkField(k, s[k]); if (is.length) bad++; $(`[data-h="${k}"]`, root).innerHTML = is.length ? `<span style="color:var(--bad)">✗ ${esc(is.join(' · '))}</span>` : '<span style="color:var(--ok)">✓ in Ordnung</span>'; }
      const passA = (s.a || 0) >= 6, passB = bad === 0;
      $('[data-outb]', root).innerHTML = fbBox(passA && passB, passB ? 'Story und Kriterien sind vollständig und prüfbar formuliert.' : `${bad} Felder brauchen Überarbeitung.`, `<p>Die Prüfung ist regelbasiert: Sie erkennt Länge, vage Wörter und beobachtbare Ergebnisse, nicht die inhaltliche Qualität. Lassen Sie Ihre Story zusätzlich von einer anderen Person lesen.</p>${!passA ? '<p>Teil A ist noch nicht bestanden (mindestens 6 von 8).</p>' : ''}`);
      if (passA && passB) markDone('lab-spec');
    });
  };
  render();
}

/* ================================================================
   Labor 4 · Prompt & Context Lab (Simulation)
   ================================================================ */
function labPrompt() {
  const root = $('#lab-prompt-root');
  const B = [
    ['intent', 'Ziel und Design Intent', 'Ziel: Studierende erkennen im Gehen in Sekunden, wo ein Rad frei ist. Verfügbarkeit ist die wichtigste Information.'],
    ['audience', 'Zielgruppe und Nutzungskontext', 'Nutzung unterwegs, Smartphone in einer Hand, draußen bei Sonnenlicht.'],
    ['ds', 'Designsystem (Tokens)', 'Verwende ausschließlich die Tokens aus tokens.css (Farben, Typoskala, Spacing, Radius).'],
    ['wf', 'Wireframe als Referenz', 'Wireframe im Anhang: Übernimm Struktur und Reihenfolge, nicht die Graustufen.'],
    ['states', 'Zustände und Randfälle', 'Zustände: Laden (Skelett), keine Treffer (Erklärung + Filter zurücksetzen), offline (Banner).'],
    ['limits', 'Einschränkungen', 'Nur HTML, CSS, JavaScript. Keine Bibliotheken. Ändere nur die Stationsliste, keine anderen Screens.'],
    ['ac', 'Akzeptanzkriterien', 'Kriterien: sortiert nach Entfernung; Verfügbarkeit als Zahl und Text; per Tastatur bedienbar; Kontrast AA.'],
    ['plan', 'Plan vor Umsetzung', 'Erstelle zuerst einen Plan und warte auf meine Freigabe. Nenne danach Testschritte.'],
    ['x-transcripts', 'Alle Interviewtranskripte (40 Seiten)', '[40 Seiten Interviewtranskripte …]', 1],
    ['x-chat', 'Gesamter Chatverlauf der letzten Woche', '[Chatverlauf von 6 Sitzungen …]', 1],
    ['x-adj', '„Mach es richtig schön und modern“', 'Mach es richtig schön und modern!', 1]
  ];
  const Q = [
    ['Gestaltung folgt dem Designsystem', ['ds']], ['Verfügbarkeit ist sofort verständlich', ['intent', 'ac']], ['Leere und Offline-Zustände vorhanden', ['states']],
    ['Umfang bleibt im Auftrag', ['limits']], ['Ergebnis ist gegen Kriterien prüfbar', ['ac']], ['Vorgehen ist kontrolliert', ['plan']]
  ];
  const FIX = [
    { t: 'Nach dem Stornieren zeigt die Liste das Rad weiterhin als reserviert.', o: [['Stornieren funktioniert nicht, bitte reparieren.', 0], ['Schritte: E-Bike 12 an der Mensa reservieren, stornieren, zurück zur Liste. Erwartet: Mensa zeigt wieder 4 frei. Tatsächlich: 3 frei. Ändere nur die Stornierungslogik und prüfe danach Reservieren und Neuladen.', 1], ['Schreibe die Reservierungsfunktion komplett neu.', 0], ['Mach die Stornierung besser.', 0]] },
    { t: 'Der Button „Reservieren“ ist nur 32 px hoch und auf dem Smartphone schwer zu treffen.', o: [['Mach den Button größer und schöner.', 0], ['Überarbeite das ganze Design für Mobilgeräte.', 0], ['Setze die Mindesthöhe des Buttons „Reservieren“ im Screen Station auf 48 px mit den vorhandenen Spacing-Tokens. Ändere nichts anderes.', 1], ['Der Button ist zu klein.', 0]] },
    { t: 'Die KI hat beim letzten Schritt ungefragt einen Login eingebaut.', o: [['Entferne den Login wieder. Laut Spezifikation ist Login nicht im Umfang. Stelle den Stand vor dem letzten Schritt her und bestätige, welche Dateien betroffen sind.', 1], ['Login ist doof, weg damit.', 0], ['Lass den Login, aber mach ihn optional.', 0], ['Generiere die App ohne Login neu.', 0]] }
  ];
  const render = () => {
    const st = labGet('lab-prompt', { on: [], fix: {} });
    root.innerHTML = part('Teil A · Kontext aufbauen') + `<p class="small"><span class="vc-sim">Simulation</span> Das Ergebnis rechts ist didaktisch konstruiert. Es zeigt regelbasiert, welche Qualitäten typischerweise fehlen, wenn ein Kontextbaustein fehlt.</p>
      <div class="vc-two"><div><div class="vc-checks" role="group" aria-label="Kontextbausteine">${B.map(([k, l, , x]) => `<label><input type="checkbox" data-b="${k}" ${st.on.includes(k) ? 'checked' : ''}> <span>${l}${x ? ' <span class="vc-tag warn">Ballast?</span>' : ''}</span></label>`).join('')}</div>
        <p class="small muted" style="margin:12px 0 4px">Zusammengesetzter Auftrag</p><pre class="vc-pre" data-prompt style="max-height:260px"></pre></div>
        <div><div class="vc-pl-shot" data-shot role="img" style="max-width:340px"></div><ul class="vc-pl-eval" data-eval style="margin-top:12px"></ul><div data-focus aria-live="polite"></div></div></div>`
      + part('Teil B · Die wirksamste Korrekturanweisung') + `<div class="vc-items">${FIX.map((f, i) => `<div class="vc-item" data-i="${i}"><p>${i + 1}. ${esc(f.t)}</p><div class="options">${f.o.map(([t], n) => `<button type="button" class="opt" data-n="${n}" aria-pressed="${st.fix[i] === n}"><span class="k">${String.fromCharCode(65 + n)}</span><span>${esc(t)}</span></button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`).join('')}</div>
      <div class="row-btns" style="margin-top:14px"><button type="button" class="btn btn-primary" data-check>Labor auswerten</button></div><div data-out></div>`;
    root.querySelector('.row-btns').append(resetBtn('lab-prompt', render));
    upd();
  };
  const upd = () => {
    const st = labGet('lab-prompt', { on: [], fix: {} }), on = new Set(st.on);
    $('[data-prompt]', root).textContent = 'Baue die Stationsliste für die App Campus Bike.\n' + B.filter((b) => on.has(b[0])).map((b) => b[2]).join('\n');
    const q = Q.map(([l, need]) => [l, need.every((n) => on.has(n))]);
    const n = q.filter((x) => x[1]).length, ballast = B.filter((b) => b[3] && on.has(b[0])).length;
    const sim = n >= 5 && ballast === 0 ? VC.SIM.c : n >= 3 ? VC.SIM.b : VC.SIM.a;
    $('[data-shot]', root).innerHTML = sim; $('[data-shot]', root).setAttribute('aria-label', `Simuliertes Ergebnis: ${n} von 6 Qualitätskriterien erfüllt`);
    for (const el of $$('[data-shot] *', root)) el.setAttribute('aria-hidden', 'true');
    $('[data-eval]', root).innerHTML = q.map(([l, ok]) => `<li class="${ok ? 'ok' : 'bad'}" data-s="${ok ? '✓' : '✗'}">${l}</li>`).join('');
    $('[data-focus]', root).innerHTML = ballast ? `<div class="feedback info"><p><strong>${ballast} Baustein${ballast > 1 ? 'e' : ''} ohne Nutzen für diese Aufgabe.</strong></p><p>Irrelevanter Kontext verdrängt Wichtiges und verwässert die Aufmerksamkeit des Modells. Lange Transkripte gehören in eine Zusammenfassung, Adjektive ohne Kriterien in die Tonne.</p></div>` : '';
  };
  root.addEventListener('change', (e) => { const b = e.target.dataset.b; if (!b) return; const st = labGet('lab-prompt', { on: [], fix: {} }); st.on = $$('[data-b]', root).filter((i) => i.checked).map((i) => i.dataset.b); labSet('lab-prompt', st); upd(); });
  root.addEventListener('click', (e) => {
    const o = e.target.closest('.opt[data-n]');
    if (o) { const it = o.closest('.vc-item'), i = +it.dataset.i; const st = labGet('lab-prompt', { on: [], fix: {} }); st.fix[i] = +o.dataset.n; labSet('lab-prompt', st); pressGroup(it, o); return; }
    if (!e.target.closest('[data-check]')) return;
    const st = labGet('lab-prompt', { on: [], fix: {} }), on = new Set(st.on);
    const q = Q.filter(([, need]) => need.every((n) => on.has(n))).length, ballast = B.filter((b) => b[3] && on.has(b[0])).length;
    let f = 0;
    FIX.forEach((fx, i) => { const it = $(`.vc-item[data-i="${i}"]`, root), sel = st.fix[i], ok = sel !== undefined && fx.o[sel][1] === 1; if (ok) f++; it.classList.toggle('is-right', ok); it.classList.toggle('is-wrong', !ok); it.querySelector('.fb').innerHTML = ok ? '<b>Richtig.</b> Ort, Ist, Soll, Abgrenzung und Prüfauftrag sind enthalten.' : '<b>Noch nicht.</b> Wirksame Korrekturen nennen Reproduktion oder Ort, das erwartete Ergebnis, eine Abgrenzung und was danach geprüft wird.'; });
    const pass = q === 6 && f >= 2;
    $('[data-out]', root).innerHTML = fbBox(pass, `${q} von 6 Qualitätskriterien erfüllt, ${ballast} Ballast-Bausteine, ${f} von 3 Korrekturen richtig.`, `<p>${pass ? 'Bestanden.' : 'Für das Bestehen braucht es alle sechs Kriterien und mindestens zwei richtige Korrekturen.'}${pass && ballast ? ' Tipp: Entfernen Sie noch den Ballast. Weniger, aber relevanter Kontext ist besser.' : ''}</p><p><b>Auswertung:</b> Nicht die Länge macht einen Auftrag gut, sondern die richtigen Bausteine. Ziel, Designsystem, Zustände, Grenzen, Kriterien und Plan decken je eine typische Schwäche ab.</p>`);
    if (pass) markDone('lab-prompt');
  });
  render();
}

/* ================================================================
   Labor 5 · Design System Lab
   ================================================================ */
function labTokens() {
  const root = $('#lab-tokens-root');
  const render = () => {
    root.innerHTML = part('Tokens bearbeiten') + '<div data-ed></div>' + part('Prüfungen') + '<ul class="checklist" data-checks aria-live="polite"></ul><div class="row-btns" style="margin-top:14px"><button type="button" class="btn btn-primary" data-check>Labor auswerten</button></div><div data-out></div>';
    let ed = null;
    ed = VC.tokenEditor($('[data-ed]', root), { key: 'tokens-lab', onChange: (T, cs) => {
      const all = [...cs, ['Mindestens ein Token gegenüber dem Ausgangswert verändert', !ed || !ed.isDefault()]];
      $('[data-checks]', root).innerHTML = all.map(([l, ok, v]) => `<li><span class="st ${ok ? 'ok' : 'warn'}" aria-hidden="true">${ok ? '✓' : '!'}</span><span>${l}${v ? ` <span class="mono small">(${v.toFixed(2).replace('.', ',')} : 1)</span>` : ''} <span class="visually-hidden">${ok ? 'erfüllt' : 'nicht erfüllt'}</span></span></li>`).join('');
    } });
    ed.refresh(); // Prüfliste mit Editor-Referenz neu zeichnen
    root.querySelector('.row-btns').append(resetBtn('lab-tokens', () => { store.del('tokens-lab'); render(); }));
    $('[data-check]', root).addEventListener('click', () => {
      const cs = ed.checks(), ok = cs.every((c) => c[1]) && !ed.isDefault();
      $('[data-out]', root).innerHTML = fbBox(ok, ok ? 'Alle Prüfungen erfüllt.' : `${cs.filter((c) => c[1]).length} von 6 Prüfungen erfüllt${ed.isDefault() ? ', noch keine eigene Gestaltung' : ''}.`, `<p>${ok ? 'Bestanden. Exportieren Sie Ihre Tokens als CSS und JSON: Sie werden im Project Lab automatisch übernommen.' : 'Passen Sie die markierten Tokens an. Kontraste prüft der Editor live.'}</p><p><b>Auswertung:</b> Tokens sind Entscheidungen mit Regeln. Kontrast, Lesbarkeit und eine konsistente Skala lassen sich prüfen, bevor eine KI eine Zeile Code schreibt. Das ist der Kern visueller Kontrolle.</p>`);
      if (ok) markDone('lab-tokens');
    });
  };
  render();
}

/* ================================================================
   Labor 6 · Interaction Lab
   ================================================================ */
function labStates() {
  const root = $('#lab-states-root');
  const SM = VC.SM, ST = Object.keys(SM.states);
  const ROWS = [[0, 'idle', 'select'], [1, 'ready', 'reserve'], [2, 'loading', 'ok'], [3, 'loading', 'fail'], [4, 'error', 'select'], [5, 'reserved', 'cancel'], [6, 'reserved', 'expire'], [8, 'loading', 'lost']];
  const CASES = [
    ['empty', 'Station ohne freie Räder öffnen', 'Die App erklärt den Leerzustand und bietet die nächste Station mit Rädern an.'],
    ['conflict', 'Konflikt: Rad wird gerade von jemand anderem reserviert', 'Verständliche Fehlermeldung, Auswahl wird zurückgesetzt, ein anderes Rad kann gewählt werden.'],
    ['offline', 'Ohne Verbindung eine Station öffnen', 'Offline-Banner, Reservieren gesperrt mit Hinweis, Liste bleibt sichtbar.'],
    ['persist', 'Reservieren und danach die Seite neu laden', 'Die Reservierung bleibt mit korrektem Restcountdown erhalten (Local Storage).'],
    ['second', 'Mit aktiver Reservierung ein zweites Rad reservieren wollen', 'Der Button ist gesperrt, ein Hinweis erklärt: ein Rad gleichzeitig.']
  ];
  const render = () => {
    const st = labGet('lab-states', { t: {}, cases: [] });
    root.innerHTML = part('Teil A · Übergangstabelle') + `<p class="small">Welcher Zustand folgt? Die Zustände: ${ST.map((s) => `<b>${SM.states[s][0]}</b>`).join(', ')}.</p>
      <div class="table-wrap"><table><thead><tr><th>Ausgangszustand</th><th>Ereignis</th><th>Folgezustand</th></tr></thead><tbody>${ROWS.map(([ti, from, ev], i) => `<tr data-i="${i}"><td>${SM.states[from][0]}</td><td>${SM.ev[ev]}</td><td><select data-row="${i}" aria-label="Folgezustand nach ${SM.ev[ev]} aus ${SM.states[from][0]}"><option value="">Bitte wählen</option>${ST.map((s) => `<option value="${s}" ${st.t[i] === s ? 'selected' : ''}>${SM.states[s][0]}</option>`).join('')}</select> <span data-r></span></td></tr>`).join('')}</tbody></table></div>
      <button type="button" class="btn btn-primary" data-a>Tabelle prüfen</button><div data-outa></div>`
      + part('Teil B · Edge Cases in der App testen') + `<div class="vc-two"><div><div data-app></div><div class="cb-ctl"><label><input type="checkbox" data-c="off"> Offline</label><label><input type="checkbox" data-c="err"> Konflikt simulieren</label><button type="button" class="btn btn-sm" data-c="reload">Neu laden (simuliert)</button><button type="button" class="btn btn-sm" data-c="reset">App zurücksetzen</button></div></div>
        <div><ol class="vc-lab-steps" data-cases>${CASES.map(([k, t]) => `<li data-k="${k}" class="${st.cases.includes(k) ? 'ok' : ''}"><div><p>${t}</p><p class="small muted" data-x>${st.cases.includes(k) ? esc(CASES.find((c) => c[0] === k)[2]) : ''}</p></div><span class="small muted">${st.cases.includes(k) ? 'getestet' : 'offen'}</span></li>`).join('')}</ol>
        <label class="vc-fld" style="margin-top:10px"><span style="font-weight:700;font-size:14px">Ihre Beobachtungen (optional)</span><textarea rows="4" data-notes placeholder="Was ist Ihnen beim Testen aufgefallen? Welche Randfälle fehlen noch?">${esc(st.notes || '')}</textarea></label></div></div>
      <div class="row-btns" style="margin-top:14px"><button type="button" class="btn btn-primary" data-check>Labor auswerten</button></div><div data-out></div>`;
    root.querySelector('.row-btns').append(resetBtn('lab-states', () => { app.reset(); render(); }));
    const app = window.CB.mount($('[data-app]', root), { mode: 'app', storeKey: 'cb-lab6' });
    let reservedOnce = app.state.res.length > 0;
    const hit = (k) => { const s = labGet('lab-states', { t: {}, cases: [] }); if (s.cases.includes(k)) return; s.cases.push(k); labSet('lab-states', s); const li = $(`[data-cases] li[data-k="${k}"]`, root); li.classList.add('ok'); li.lastElementChild.textContent = 'getestet'; li.querySelector('[data-x]').textContent = CASES.find((c) => c[0] === k)[2]; toast('Edge Case getestet'); };
    app.on((ev, d, S) => {
      if (ev === 'render' && S.screen === 'station' && app.count(S.station) === 0) hit('empty');
      if (ev === 'reserve-error') hit('conflict');
      if (ev === 'render' && S.screen === 'station' && !S.online) hit('offline');
      if (ev === 'reserved') reservedOnce = true;
      if (ev === 'reload' && S.res.length && reservedOnce) hit('persist');
      if (ev === 'render' && S.screen === 'station' && S.res.length && app.count(S.station) > 0) hit('second');
    });
    root.addEventListener('change', (e) => {
      const c = e.target.dataset.c;
      if (c === 'off') app.setOnline(!e.target.checked);
      if (c === 'err') app.setServerError(e.target.checked);
      const r = e.target.dataset.row; if (r !== undefined) { const s = labGet('lab-states', { t: {}, cases: [] }); s.t[r] = e.target.value; labSet('lab-states', s); }
    });
    root.addEventListener('input', (e) => { if (e.target.dataset.notes !== undefined) { const s = labGet('lab-states', { t: {}, cases: [] }); s.notes = e.target.value; labSet('lab-states', s); } });
    root.addEventListener('click', (e) => {
      const c = e.target.closest('button[data-c]');
      if (c && c.dataset.c === 'reload') { app.reload(); toast('Neu geladen'); }
      if (c && c.dataset.c === 'reset') { app.reset(); }
    });
    const evalA = () => { let n = 0; ROWS.forEach(([ti], i) => { const sel = $(`[data-row="${i}"]`, root).value, ok = sel === SM.tr[ti][2]; if (ok) n++; $(`tr[data-i="${i}"] [data-r]`, root).innerHTML = sel ? (ok ? '<span class="vc-tag ok">✓ richtig</span>' : `<span class="vc-tag bad">✗ richtig wäre: ${SM.states[SM.tr[ti][2]][0]}</span>`) : ''; }); return n; };
    $('[data-a]', root).addEventListener('click', () => { const n = evalA(); $('[data-outa]', root).innerHTML = fbBox(n >= 6, `${n} von 8 Übergängen richtig.`, '<p>Besonders wichtig sind die Fehlerwege: Aus „Fehler“ führt eine neue Auswahl zurück, und ein Verbindungsverlust während des Ladens darf nicht in einem endlosen Ladezustand enden.</p>'); });
    $('[data-check]', root).addEventListener('click', () => {
      const n = evalA(), s = labGet('lab-states', { t: {}, cases: [] }), c = s.cases.length, pass = n >= 6 && c === CASES.length;
      $('[data-out]', root).innerHTML = fbBox(pass, `${n} von 8 Übergängen, ${c} von 5 Edge Cases.`, `<p>${pass ? 'Bestanden.' : 'Für das Bestehen braucht es mindestens 6 richtige Übergänge und alle fünf Edge Cases.'}</p><p><b>Auswertung:</b> Jeder Edge Case entspricht einem Übergang im Zustandsmodell. Was im Modell fehlt, fehlt meist auch in der Spezifikation und damit im KI-generierten Code.</p>`);
      if (pass) markDone('lab-states');
    });
  };
  render();
}

/* ================================================================
   Debugging-Komponente (Kapitel 10 und Labor 7)
   ================================================================ */
const BUGS = {
  filter: { t: 'Filter zeigt falsche Räder', report: 'Nachricht einer Testperson: „Der Filter spinnt irgendwie.“', flag: 'bugFilter', hint: 'Aktivieren Sie den Filter „E-Bike“ und öffnen Sie die Station Mensa.',
    exp: ['Bei aktivem Filter „E-Bike“ zeigt die Station nur E-Bikes.', 'Der Filter sollte schneller reagieren.', 'Die Station sollte gar nicht angezeigt werden.'], regr: 'flawNoEmpty' },
  cancel: { t: 'Stornieren gibt das Rad nicht frei', report: 'Nachricht einer Testperson: „Nach dem Stornieren stimmt was mit der Anzahl nicht.“', flag: 'bugCancel', hint: 'Reservieren Sie ein Rad an der Mensa, stornieren Sie und sehen Sie in der Liste auf die Anzahl.',
    exp: ['Nach dem Stornieren zeigt die Station wieder dieselbe Anzahl freier Räder wie vorher.', 'Nach dem Stornieren soll die App neu starten.', 'Stornieren soll ohne Rückfrage passieren.'], regr: 'bugDouble' },
  persist: { t: 'Reservierung verschwindet nach Neuladen', report: 'Nachricht einer Testperson: „Meine Reservierung war plötzlich weg.“', flag: 'bugPersist', hint: 'Reservieren Sie ein Rad und klicken Sie dann auf „Neu laden (simuliert)“.',
    exp: ['Nach dem Neuladen ist die Reservierung mit Restcountdown weiterhin sichtbar.', 'Nach dem Neuladen soll eine neue Reservierung starten.', 'Die Seite sollte nie neu geladen werden.'], regr: 'bugDouble' }
};
const PROMPT_PARTS = [
  ['steps', 'Schritte zur Reproduktion', 1], ['expected', 'Erwartetes Verhalten', 1], ['actual', 'Tatsächliches Verhalten', 1], ['console', 'Konsole und Umgebung (Browser, Breite)', 0],
  ['scope', 'Abgrenzung: „Ändere nur die betroffene Logik“', 2], ['verify', 'Prüfauftrag: danach Regressionstests', 1], ['x-rewrite', '„Schreib die App am besten neu“', -1], ['x-pretty', '„Und mach es gleich noch schöner“', -1]
];
const TESTS = [['T1', 'Filter zeigt nur den gewählten Radtyp', 'bugFilter'], ['T2', 'Stornieren gibt das Rad frei', 'bugCancel'], ['T3', 'Reservierung übersteht Neuladen', 'bugPersist'], ['T4', 'Nur eine Reservierung gleichzeitig', 'bugDouble'], ['T5', 'Leerzustand bei Filter ohne Treffer', 'flawNoEmpty']];
function debugLab(root, bugIds, opts = {}) {
  const key = opts.key || 'debug-' + bugIds.join('-');
  const flags = {}; for (const b of bugIds) flags[BUGS[b].flag] = true;
  let st = Object.assign({ cur: bugIds[0], step: {}, solved: [] }, opts.persist ? labGet(key, {}) : {});
  for (const b of st.solved) flags[BUGS[b].flag] = false;
  root.innerHTML = `<div class="vc-two"><div><div data-app></div><div class="cb-ctl"><button type="button" class="btn btn-sm" data-c="reload">Neu laden (simuliert)</button><button type="button" class="btn btn-sm" data-c="reset">App zurücksetzen</button></div></div><div data-panel></div></div>`;
  const app = window.CB.mount($('[data-app]', root), { mode: 'app', flags, storeKey: 'cb-' + key });
  let reservedSince = false, cancelledCount = null;
  const save = () => { if (opts.persist) labSet(key, st); };
  const S = () => { st.step[st.cur] = st.step[st.cur] || { n: 0, exp: null, parts: [] }; return st.step[st.cur]; };
  const wrongVisible = (S2) => S2.screen === 'station' && S2.filter.type !== 'alle' && app.data.find((s) => s.id === S2.station).bikes.some((x) => x.free && x.type !== S2.filter.type && app.el.querySelector(`input[value="${x.id}"]`));
  const reproduced = (b, ev, S2) => {
    if (b === 'filter') return ev === 'render' && wrongVisible(S2);
    if (b === 'cancel') return ev === 'render' && S2.screen === 'list' && cancelledCount !== null && app.count('mensa') < cancelledCount && !S2.res.length;
    if (b === 'persist') return ev === 'reload' && reservedSince && !S2.res.length;
    return false;
  };
  const fixedOk = (b, ev, S2) => {
    if (b === 'filter') return ev === 'render' && S2.screen === 'station' && S2.filter.type !== 'alle' && !!app.el.querySelector('.cb-bike') && !wrongVisible(S2);
    if (b === 'cancel') return ev === 'render' && S2.screen === 'list' && cancelledCount !== null && app.count('mensa') >= cancelledCount && !S2.res.length;
    if (b === 'persist') return ev === 'reload' && reservedSince && S2.res.length > 0;
    return false;
  };
  app.on((ev, d, S2) => {
    if (ev === 'reserved') { reservedSince = true; }
    if (ev === 'reserve-start' && d && d.startsWith('mensa')) cancelledCount = app.count('mensa');
    const s = S();
    if (s.n === 0 && reproduced(st.cur, ev, S2)) { s.n = 1; save(); render(); toast('Fehler reproduziert'); }
    if (s.n === 4 && fixedOk(st.cur, ev, S2)) { s.n = 5; save(); render(); toast('Korrektur bestätigt'); }
  });
  root.addEventListener('click', (e) => {
    const c = e.target.closest('button[data-c]');
    if (c && c.dataset.c === 'reload') app.reload();
    if (c && c.dataset.c === 'reset') { app.reset(); reservedSince = false; cancelledCount = null; }
  });
  const promptText = (b, parts) => {
    const B = BUGS[b], p = new Set(parts), L = [];
    if (p.has('steps')) L.push('Schritte: ' + B.hint);
    if (p.has('expected')) L.push('Erwartet: ' + B.exp[0]);
    if (p.has('actual')) L.push('Tatsächlich: ' + (b === 'filter' ? 'Es werden auch Stadträder angezeigt.' : b === 'cancel' ? 'Die Anzahl freier Räder bleibt um eins zu niedrig.' : 'Die Reservierung ist verschwunden.'));
    if (p.has('console')) L.push('Konsole: keine Fehlermeldung. Chrome, 390 px Breite.');
    if (p.has('scope')) L.push(b === 'filter' ? 'Ändere nur die Filterlogik in der Stationsansicht.' : b === 'cancel' ? 'Ändere nur die Stornierungslogik.' : 'Ändere nur das Speichern und Laden der Reservierung.');
    if (p.has('verify')) L.push('Prüfe danach: Reservieren, Stornieren, Neuladen, Filter, Leerzustand.');
    if (p.has('x-rewrite')) L.push('Schreib die App am besten neu.');
    if (p.has('x-pretty')) L.push('Und mach es gleich noch schöner.');
    return L.join('\n') || '(noch leer)';
  };
  const runTests = () => TESTS.map(([id, l, f]) => [id, l, !app.flags[f]]);
  function render() {
    const B = BUGS[st.cur], s = S();
    const panel = $('[data-panel]', root);
    const tabs = bugIds.length > 1 ? `<div class="vc-seg" role="group" aria-label="Fehler wählen" style="margin-bottom:12px">${bugIds.map((b) => `<button type="button" data-bug="${b}" aria-pressed="${b === st.cur}">${st.solved.includes(b) ? '✓ ' : ''}${BUGS[b].t}</button>`).join('')}</div>` : '';
    const step = (n, title, body) => `<li class="${s.n > n ? 'ok' : ''}" ${s.n === n ? 'aria-current="step"' : ''}><div><p><b>${title}</b></p>${s.n >= n ? body : ''}</div><span class="small muted">${s.n > n ? 'erledigt' : s.n === n ? 'jetzt' : ''}</span></li>`;
    const sc = s.parts.reduce((a, k) => a + Math.max(0, PROMPT_PARTS.find((p) => p[0] === k)[2]), 0), hasX = s.parts.some((k) => k.startsWith('x-')), hasScope = s.parts.includes('scope');
    panel.innerHTML = tabs + `<div class="vc-qctx">${esc(B.report)}</div><ol class="vc-lab-steps">
      ${step(0, '1 · Fehler identifizieren und reproduzieren', `<p class="small">Spielen Sie in der App nach, was die Testperson beschreibt. Tipp: ${esc(B.hint)} Die App erkennt automatisch, wenn der Fehler auftritt.</p>`)}
      ${step(1, '2 · Erwartetes Verhalten beschreiben', `<div class="options">${B.exp.map((x, i) => `<button type="button" class="opt" data-exp="${i}" aria-pressed="${s.exp === i}"><span class="k">${String.fromCharCode(65 + i)}</span><span>${esc(x)}</span></button>`).join('')}</div>${s.exp !== null && s.exp !== 0 ? '<p class="small" style="color:var(--bad)">Das beschreibt kein beobachtbares, erwartetes Verhalten. Versuchen Sie es noch einmal.</p>' : ''}`)}
      ${step(2, '3 · Korrekturanweisung formulieren', `<div class="vc-checks">${PROMPT_PARTS.map(([k, l]) => `<label><input type="checkbox" data-part="${k}" ${s.parts.includes(k) ? 'checked' : ''}> <span>${l}</span></label>`).join('')}</div><pre class="vc-pre" style="margin-top:8px">${esc(promptText(st.cur, s.parts))}</pre><div class="vc-score"><span>Präzision</span><div class="vc-meter"><span style="width:${Math.min(100, sc * 14)}%"></span></div><span class="mono small">${Math.min(7, sc)} / 7</span></div>${s.n === 2 ? `<button type="button" class="btn btn-primary btn-sm" data-apply>Korrektur anwenden lassen (simuliert)</button>` : ''}`)}
      ${step(3, '4 · Korrektur wird umgesetzt', `<p class="small"><span class="vc-sim">Simulation</span> ${s.regr ? 'Die KI hat die Korrektur umgesetzt und dabei mehr verändert als nötig.' : 'Die KI hat die Korrektur gezielt umgesetzt.'}</p>`)}
      ${step(4, '5 · Korrigierte Variante testen', `<p class="small">Wiederholen Sie die Schritte aus Schritt 1 in der App. ${esc(B.hint)}</p>`)}
      ${step(5, '6 · Regressionstest: Funktioniert alles andere noch?', `<button type="button" class="btn btn-sm btn-primary" data-tests>Tests ausführen (simuliert)</button><div data-tr aria-live="polite"></div>`)}
    </ol>`;
    void hasX; void hasScope;
  }
  root.addEventListener('click', (e) => {
    const bb = e.target.closest('[data-bug]');
    if (bb) { st.cur = bb.dataset.bug; save(); render(); return; }
    const ex = e.target.closest('[data-exp]');
    if (ex) { const s = S(); s.exp = +ex.dataset.exp; if (s.exp === 0 && s.n === 1) s.n = 2; save(); render(); return; }
    if (e.target.closest('[data-apply]')) {
      const s = S(), sc = s.parts.reduce((a, k) => a + Math.max(0, PROMPT_PARTS.find((p) => p[0] === k)[2]), 0);
      if (sc < 4) { toast('Die Anweisung ist noch zu ungenau. Ergänzen Sie mindestens Schritte, Erwartung und Abgrenzung.'); return; }
      const B = BUGS[st.cur];
      s.regr = !s.parts.includes('scope') || s.parts.some((k) => k.startsWith('x-'));
      const patch = { [B.flag]: false }; if (s.regr) patch[B.regr] = true;
      app.setFlags(patch); app.reset(); reservedSince = false; cancelledCount = null;
      s.n = 4; save(); render(); toast('Korrektur angewendet (simuliert)'); return;
    }
    if (e.target.closest('[data-tests]')) {
      const s = S(), res = runTests(), fail = res.filter((r) => !r[2]);
      const relevant = res.filter((r) => !bugIds.some((b) => BUGS[b].flag === TESTS.find((t) => t[0] === r[0])[2] && !st.solved.includes(b) && b !== st.cur));
      const failRel = relevant.filter((r) => !r[2]);
      $('[data-tr]', root).innerHTML = `<ul class="checklist" style="margin-top:10px">${res.map(([id, l, ok]) => `<li><span class="st ${ok ? 'ok' : 'warn'}" aria-hidden="true">${ok ? '✓' : '!'}</span><span>${id} ${l}: ${ok ? 'bestanden' : '<b>nicht bestanden</b>'}</span></li>`).join('')}</ul>` +
        (failRel.length ? `<div class="feedback bad" role="status"><p><strong>Regression gefunden.</strong></p><p>Die Korrektur hat etwas beschädigt, das vorher funktionierte. Ursache: Die Anweisung hatte ${s.parts.includes('scope') ? 'unnötige Zusatzwünsche' : 'keine Abgrenzung'}. Machen Sie einen Rollback und formulieren Sie präziser.</p><button type="button" class="btn btn-sm" data-rollback>Rollback und neu formulieren</button></div>`
          : `<div class="feedback ok" role="status"><p><strong>Fehler behoben, keine Regression.</strong></p><p>${fail.length ? 'Die übrigen roten Tests betreffen Fehler, die Sie noch nicht bearbeitet haben.' : 'Alle Tests sind grün.'}</p></div>`);
      if (!failRel.length && !st.solved.includes(st.cur)) { st.solved.push(st.cur); s.n = 6; save(); if (opts.onSolved) opts.onSolved(st.solved); }
      return;
    }
    if (e.target.closest('[data-rollback]')) {
      const s = S(), B = BUGS[st.cur];
      app.setFlags({ [B.flag]: true, [B.regr]: false }); app.reset(); reservedSince = false; cancelledCount = null;
      s.n = 2; s.regr = false; s.parts = s.parts.filter((k) => !k.startsWith('x-')); save(); render(); toast('Rollback auf den Stand vor der Korrektur');
    }
  });
  root.addEventListener('change', (e) => {
    const p = e.target.dataset.part; if (!p) return;
    const s = S(); s.parts = $$('[data-part]', root).filter((i) => i.checked).map((i) => i.dataset.part); save();
    const pre = e.target.closest('.vc-lab-steps li').querySelector('pre'); pre.textContent = promptText(st.cur, s.parts);
    const sc = s.parts.reduce((a, k) => a + Math.max(0, PROMPT_PARTS.find((x) => x[0] === k)[2]), 0);
    const m = e.target.closest('li').querySelector('.vc-meter span'); m.style.width = Math.min(100, sc * 14) + '%'; m.parentNode.nextElementSibling.textContent = Math.min(7, sc) + ' / 7';
  });
  render();
  return { get solved() { return st.solved; }, reset() { st = { cur: bugIds[0], step: {}, solved: [] }; for (const b of bugIds) app.flags[BUGS[b].flag] = true; for (const k of ['flawNoEmpty', 'bugDouble']) app.flags[k] = false; save(); app.reset(); render(); } };
}
VC.debugLab = debugLab;

/* ================================================================
   UX-Audit-Komponente (Kapitel 11 und Labor 7)
   ================================================================ */
const CATS = ['Kein Problem', 'Funktion', 'Usability', 'Barrierefreiheit'];
const AUDIT = [
  ['search', 'Suchfeld „Station suchen“', '.cb-search', 3, 'Nur ein Platzhalter, kein Label. Screenreader und Menschen mit Gedächtnisbelastung verlieren die Beschriftung beim Tippen (WCAG 1.3.1, 3.3.2).'],
  ['avail', 'Verfügbarkeitsanzeige in der Stationsliste', '.cb-card', 3, 'Verfügbarkeit nur als farbiger Punkt. Für Menschen mit Farbsehschwäche und Screenreader unsichtbar (WCAG 1.4.1). Korrektur: Zahl und Text.'],
  ['contrast', 'Entfernungsangaben in Grau', '.cb-card-main small', 3, 'Kontrast ca. 2 : 1, gefordert sind 4,5 : 1 (WCAG 1.4.3). Draußen bei Sonne kaum lesbar.'],
  ['empty', 'Filter „Lastenrad“ mit „nur verfügbar“', '.cb-body', 2, 'Statt eines Leerzustands erscheint eine leere Fläche. Menschen halten das für einen Fehler.'],
  ['button', 'Button „Reservieren“ in der Stationsansicht', '[data-reserve]', 3, 'Ein div statt eines button: per Tastatur nicht erreichbar, für Screenreader keine Schaltfläche (WCAG 2.1.1, 4.1.2).'],
  ['feedback', 'Rückmeldung nach dem Reservieren', '[data-reserve]', 2, 'Kein Ladezustand und keine Erfolgsmeldung: Der Systemstatus bleibt unsichtbar (Heuristik 1). Menschen tippen mehrfach.'],
  ['error', 'Meldung bei einem Konflikt', '.cb-foot', 2, '„ERR_409 CONFLICT“ ist für Menschen unverständlich. Gefordert: Ursache in Alltagssprache und nächster Schritt (Heuristik 9).'],
  ['cancel', 'Anzahl freier Räder nach dem Stornieren', '.cb-card', 1, 'Nach dem Stornieren bleibt die Anzahl zu niedrig: Das Rad wird logisch nicht freigegeben. Ein Funktionsfehler.'],
  ['double', 'Mehrfaches Tippen auf „Reservieren“', '[data-reserve]', 1, 'Schnelles Mehrfachtippen erzeugt mehrere Reservierungen. Die Regel „ein Rad gleichzeitig“ wird verletzt.'],
  ['back', 'Zurück-Button in der Kopfzeile', '.cb-icon-btn', 0, 'In Ordnung: echte Schaltfläche, 44 × 44 px, mit Beschriftung „Zurück“ für Screenreader.']
];
const AUDIT_FLAGS = { flawNoLabel: true, flawColorOnly: true, flawContrast: true, flawNoEmpty: true, flawDivButton: true, flawNoFeedback: true, flawJargon: true, bugCancel: true, bugDouble: true };
function auditLab(root, opts = {}) {
  const score = opts.mode === 'score';
  const key = 'audit-' + (opts.mode || 'explore');
  let st = score ? labGet(key, {}) : {};
  root.innerHTML = `<div class="vc-two"><div><div class="vc-seg" role="group" aria-label="Variante" data-var><button type="button" aria-pressed="true" data-v="bad">Fehlerhafte Variante</button><button type="button" aria-pressed="false" data-v="good">Korrigierte Variante</button><button type="button" aria-pressed="false" data-v="both">Vorher und nachher</button></div>
      <div data-apps style="display:grid;gap:12px;margin-top:12px"></div><div class="cb-ctl"><label><input type="checkbox" data-c="err"> Konflikt simulieren</label><button type="button" class="btn btn-sm" data-c="reset">Apps zurücksetzen</button></div></div>
    <div><p class="small">${score ? 'Untersuchen Sie die fehlerhafte Variante und ordnen Sie jeden Prüfpunkt einer Kategorie zu. Mit „Zeigen“ markieren Sie die Stelle in der App, soweit sie gerade sichtbar ist.' : 'Untersuchen Sie die fehlerhafte Variante. Mit „Zeigen“ markieren Sie die Stelle in der App, mit „Erläuterung“ sehen Sie die fachliche Einordnung. Vergleichen Sie dann mit der korrigierten Variante.'}</p>
      <div class="vc-audit-list">${AUDIT.map(([k, t, sel], i) => `<div data-k="${k}"><p><b>${i + 1}.</b> ${esc(t)}</p><span class="vc-btnrow" style="margin:0"><button type="button" class="btn btn-sm" data-show="${i}">Zeigen</button>${score ? `<select data-cat="${k}" aria-label="Kategorie für ${esc(t)}"><option value="">Kategorie</option>${CATS.map((c, n) => `<option value="${n}" ${String(st[k]) === String(n) ? 'selected' : ''}>${c}</option>`).join('')}</select>` : `<button type="button" class="btn btn-sm" data-reveal="${i}" aria-expanded="false">Erläuterung</button>`}</span><div class="fb" aria-live="polite"></div></div>`).join('')}</div>
      ${score ? '<div class="row-btns" style="margin-top:12px"><button type="button" class="btn btn-primary" data-eval>Audit auswerten</button></div><div data-out></div>' : ''}</div></div>`;
  let mode = 'bad', bad, good;
  const mountApps = () => {
    const host = $('[data-apps]', root);
    host.style.gridTemplateColumns = mode === 'both' ? 'repeat(auto-fit, minmax(260px, 1fr))' : '';
    host.innerHTML = (mode !== 'good' ? '<div><p class="small" style="margin:0 0 6px;font-weight:600">Fehlerhaft</p><div data-bad></div></div>' : '') + (mode !== 'bad' ? '<div><p class="small" style="margin:0 0 6px;font-weight:600">Korrigiert</p><div data-good></div></div>' : '');
    bad = mode !== 'good' ? window.CB.mount($('[data-bad]', host), { mode: 'app', flags: AUDIT_FLAGS, storeKey: 'cb-audit-bad' }) : null;
    good = mode !== 'bad' ? window.CB.mount($('[data-good]', host), { mode: 'app', storeKey: 'cb-audit-good' }) : null;
    const err = $('[data-c="err"]', root).checked; if (bad) bad.setServerError(err); if (good) good.setServerError(err);
  };
  root.addEventListener('click', (e) => {
    const v = e.target.closest('[data-v]');
    if (v) { mode = v.dataset.v; pressGroup($('[data-var]', root), v); mountApps(); return; }
    const sh = e.target.closest('[data-show]');
    if (sh) {
      const [, , sel] = AUDIT[+sh.dataset.show]; const appEl = bad ? bad.el : good.el;
      for (const x of $$('.cb-hl', root)) x.classList.remove('cb-hl');
      const el = appEl.querySelector(sel);
      if (el) { el.classList.add('cb-hl'); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); setTimeout(() => el.classList.remove('cb-hl'), 2600); }
      else toast('Diese Stelle ist im aktuellen Screen nicht sichtbar. Navigieren Sie in der App dorthin.');
      return;
    }
    const rv = e.target.closest('[data-reveal]');
    if (rv) { const i = +rv.dataset.reveal, box = rv.closest('[data-k]').querySelector('.fb'), open = rv.getAttribute('aria-expanded') === 'true'; rv.setAttribute('aria-expanded', String(!open)); box.innerHTML = open ? '' : `<b>${CATS[AUDIT[i][3]]}.</b> ${esc(AUDIT[i][4])}`; return; }
    const c = e.target.closest('button[data-c="reset"]');
    if (c) { if (bad) bad.reset(); if (good) good.reset(); return; }
    if (e.target.closest('[data-eval]')) {
      let n = 0, open = 0;
      AUDIT.forEach(([k, , , cat, ex]) => { const sel = $(`[data-cat="${k}"]`, root).value, row = $(`[data-k="${k}"]`, root); if (sel === '') { open++; row.classList.remove('is-right', 'is-wrong'); row.querySelector('.fb').innerHTML = ''; return; } const ok = +sel === cat; if (ok) n++; row.classList.toggle('is-right', ok); row.classList.toggle('is-wrong', !ok); row.querySelector('.fb').innerHTML = `<b>${ok ? 'Richtig' : 'Richtig wäre: ' + CATS[cat]}.</b> ${esc(ex)}`; });
      const pass = n >= 8 && !open;
      $('[data-out]', root).innerHTML = fbBox(pass, `${n} von 10 Prüfpunkten richtig eingeordnet${open ? `, ${open} offen` : ''}.`, `<p><b>Auswertung:</b> Vier Mängel betreffen die Barrierefreiheit, drei die Usability, zwei die Funktion, ein Prüfpunkt ist in Ordnung. Viele Mängel lassen sich mit einem automatischen Test nicht finden, etwa fehlende Rückmeldung oder unverständliche Fehlermeldungen.</p>`);
      if (opts.onEval) opts.onEval(pass, n);
    }
  });
  root.addEventListener('change', (e) => {
    if (e.target.dataset.c === 'err') { if (bad) bad.setServerError(e.target.checked); if (good) good.setServerError(e.target.checked); }
    const k = e.target.dataset.cat; if (k) { st[k] = e.target.value; labSet(key, st); }
  });
  mountApps();
}
VC.auditLab = auditLab;

/* ================================================================
   Labor 7 · Debugging & UX Audit Lab
   ================================================================ */
function labAudit() {
  const root = $('#lab-audit-root');
  const render = () => {
    root.innerHTML = part('Teil A · Drei Fehler beheben') + '<div data-dbg></div>' + part('Teil B · UX-Audit') + '<div data-aud></div><div data-out></div><div class="row-btns" style="margin-top:14px"></div>';
    let auditPass = !!labGet('lab-audit', {}).audit;
    const check = () => {
      const solved = dbg.solved.length;
      $('[data-out]', root).innerHTML = solved === 3 && auditPass ? fbBox(true, 'Labor bestanden.', '<p>Alle drei Fehler sind ohne Regression behoben und das Audit ist sicher eingeordnet.</p>') : `<p class="small muted">Stand: ${solved} von 3 Fehlern behoben, Audit ${auditPass ? 'bestanden' : 'noch offen'}.</p>`;
      if (solved === 3 && auditPass) markDone('lab-audit');
    };
    const dbg = debugLab($('[data-dbg]', root), ['filter', 'cancel', 'persist'], { key: 'debug-lab7', persist: true, onSolved: check });
    auditLab($('[data-aud]', root), { mode: 'score', onEval: (pass) => { auditPass = pass; const s = labGet('lab-audit', {}); s.audit = pass; labSet('lab-audit', s); check(); } });
    root.querySelector('.row-btns').append(resetBtn('lab-audit', () => { labDel('debug-lab7'); labDel('audit-score'); store.del('cb-debug-lab7'); render(); }));
    check();
  };
  render();
}

VC.inits.push(labWorkflow, labTechnik, labSpec, labPrompt, labTokens, labStates, labAudit,
  () => debugLab($('#vc-debug'), ['filter'], { key: 'debug-ch10' }), () => auditLab($('#vc-audit'), { mode: 'explore' }));
})();
