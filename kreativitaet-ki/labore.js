/* Kreativität & KI · Lernmodul 02 – Labor- und Quiz-Komponenten (DE und EN)
   choiceLab: Zuordnungsaufgaben mit Buttons, Erklärung je Antwort, Bestehensgrenze
   writeLab:  Schreib- und Experimentlabore mit Vollständigkeitsprüfung
   quizView:  Wissenstest mit gemischten Antworten, Erklärungen, Themenauswertung, Wiederholung */
const en = document.documentElement.lang === 'en';
const T = en ? {
  check: 'Check answers', reset: 'Reset lab', open: (n) => `${n} still unanswered.`, right: 'Correct.', wrong: (c) => `Better: ${c}.`,
  result: (n, m) => `${n} of ${m} correct.`, pass: 'Passed. The lab has been marked as complete.', fail: (p) => `You need at least ${p} correct answers to pass. Read the explanations and adjust your choices.`,
  evaluate: 'Evaluate', missing: 'Still missing', ok: 'complete', lines: (n) => `at least ${n} entries, one per line`, chars: (n) => `at least ${n} characters`,
  donePass: 'All parts are complete. The lab has been marked as complete.', group: (t) => `Choose for: ${t}`,
  q: (i, n) => `Question ${i} of ${n}`, next: 'Next question', toResult: 'Show result', yours: 'Your result', topics: 'Results by topic',
  topic: 'Topic', share: 'Correct', rec: 'Recommendation', revisit: 'review chapter', safe: 'secure', retry: 'Retake the quiz', retryWrong: 'Retry incorrect questions only',
  great: 'Very good. You can distinguish creative contributions of people and AI and judge research findings.', okish: 'Solid. Review the topics below 70 percent.', low: 'Work through the recommended chapters and try again.'
} : {
  check: 'Antworten prüfen', reset: 'Labor zurücksetzen', open: (n) => `Noch ${n} ohne Antwort.`, right: 'Richtig.', wrong: (c) => `Besser: ${c}.`,
  result: (n, m) => `${n} von ${m} richtig.`, pass: 'Bestanden. Das Labor ist als erledigt markiert.', fail: (p) => `Zum Bestehen brauchen Sie mindestens ${p} richtige Antworten. Lesen Sie die Erklärungen und passen Sie Ihre Wahl an.`,
  evaluate: 'Auswerten', missing: 'Es fehlt noch', ok: 'vollständig', lines: (n) => `mindestens ${n} Einträge, einer pro Zeile`, chars: (n) => `mindestens ${n} Zeichen`,
  donePass: 'Alle Teile sind vollständig. Das Labor ist als erledigt markiert.', group: (t) => `Auswahl für: ${t}`,
  q: (i, n) => `Frage ${i} von ${n}`, next: 'Nächste Frage', toResult: 'Zur Auswertung', yours: 'Ihr Ergebnis', topics: 'Auswertung nach Themen',
  topic: 'Thema', share: 'Richtig', rec: 'Empfehlung', revisit: 'Kapitel wiederholen', safe: 'sicher', retry: 'Test wiederholen', retryWrong: 'Nur falsch beantwortete Fragen wiederholen',
  great: 'Sehr gut. Sie können kreative Beiträge von Menschen und KI unterscheiden und Forschungsbefunde einordnen.', okish: 'Solide Grundlage. Wiederholen Sie die Themen unter 70 Prozent.', low: 'Arbeiten Sie die empfohlenen Kapitel durch und versuchen Sie es dann erneut.'
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export function choiceLab(root, lab, { state, save, onPass, id }) {
  const key = `lab-${id}`;
  const sel = state[key] || {};
  root.innerHTML = `${lab.intro ? `<p>${lab.intro}</p>` : ''}${lab.table || ''}
    <ol class="kk-items">${lab.items.map((it, i) => `<li class="kk-item" data-i="${i}"><p>${it.t}</p>
      <div class="kk-choices" role="group" aria-label="${esc(T.group(it.t.replace(/<[^>]+>/g, '')))}">${lab.cats.map((c, k) => `<button type="button" class="kk-choice" data-k="${k}" aria-pressed="${sel[i] === k}">${c}</button>`).join('')}</div>
      <p class="kk-fb" aria-live="polite"></p></li>`).join('')}</ol>
    <div class="kk-row"><button type="button" class="btn btn-primary" data-check>${T.check}</button><button type="button" class="btn" data-reset>${T.reset}</button></div>
    <div class="kk-result" role="status"></div>`;
  root.onclick = (e) => {
    const b = e.target.closest('.kk-choice');
    if (b) {
      const li = b.closest('.kk-item'), i = +li.dataset.i;
      sel[i] = +b.dataset.k; state[key] = sel; save();
      li.querySelectorAll('.kk-choice').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      return;
    }
    if (e.target.closest('[data-reset]')) { delete state[key]; save(); choiceLab(root, lab, { state, save, onPass, id }); return; }
    if (!e.target.closest('[data-check]')) return;
    let n = 0, open = 0;
    lab.items.forEach((it, i) => {
      const li = root.querySelector(`.kk-item[data-i="${i}"]`), fb = li.querySelector('.kk-fb');
      if (sel[i] === undefined) { open++; li.classList.remove('is-right', 'is-wrong'); fb.textContent = ''; return; }
      const ok = sel[i] === it.a; if (ok) n++;
      li.classList.toggle('is-right', ok); li.classList.toggle('is-wrong', !ok);
      fb.innerHTML = `<strong>${ok ? T.right : T.wrong(lab.cats[it.a])}</strong> ${it.e}`;
    });
    const pass = !open && n >= lab.pass;
    root.querySelector('.kk-result').innerHTML = `<div class="kk-feedback ${pass ? 'ok' : 'info'}"><p><strong>${T.result(n, lab.items.length)}</strong>${open ? ' ' + T.open(open) : ''}</p><p>${pass ? T.pass : T.fail(lab.pass)}</p>${lab.eval ? `<p>${lab.eval}</p>` : ''}</div>`;
    if (pass) onPass();
  };
}

export function writeLab(root, req, { state, onPass, extra }) {
  root.innerHTML = `<div class="kk-row"><button type="button" class="btn btn-primary" data-eval>${T.evaluate}</button></div><div class="kk-result" role="status"></div>`;
  root.querySelector('[data-eval]').onclick = () => {
    const rows = req.map(([noteId, label, kind, n]) => {
      const v = (state[noteId] || '').trim();
      const ok = kind === 'lines' ? v.split('\n').filter((l) => l.trim()).length >= n : v.length >= n;
      return [label, ok, kind === 'lines' ? T.lines(n) : T.chars(n)];
    });
    const pass = rows.every((r) => r[1]);
    root.querySelector('.kk-result').innerHTML = `<div class="kk-feedback ${pass ? 'ok' : 'info'}"><ul class="kk-checklist">${rows.map(([l, ok, need]) => `<li class="${ok ? 'ok' : 'open'}"><span aria-hidden="true">${ok ? '✓' : '○'}</span> ${l}: ${ok ? T.ok : `${T.missing} (${need})`}</li>`).join('')}</ul>${extra ? extra(state) : ''}${pass ? `<p><strong>${T.donePass}</strong></p>` : ''}</div>`;
    if (pass) onPass();
  };
}

export function quizView(root, quiz, topics, { state, save, chapterTitle }) {
  let order = quiz.map((_, i) => i), i = 0, res = {};
  const finish = () => {
    const by = {};
    quiz.forEach((q, k) => { by[q.topic] = by[q.topic] || { s: 0, n: 0 }; by[q.topic].n++; if (res[k]) by[q.topic].s++; });
    const score = Object.values(res).filter(Boolean).length, pct = Math.round((score / quiz.length) * 100);
    state['quiz-last'] = { score, max: quiz.length, date: new Date().toISOString().slice(0, 10) }; save();
    const wrong = quiz.map((_, k) => k).filter((k) => !res[k]);
    root.innerHTML = `<div class="kk-quiz-result"><p class="label">${T.yours}</p><p class="big" tabindex="-1">${score}<small> / ${quiz.length}</small></p><p>${pct >= 80 ? T.great : pct >= 55 ? T.okish : T.low}</p></div>
      <h2>${T.topics}</h2><div class="kk-table"><table><thead><tr><th>${T.topic}</th><th>${T.share}</th><th>${T.rec}</th></tr></thead><tbody>${Object.entries(by).map(([t, v]) => { const p = Math.round((v.s / v.n) * 100), ch = topics[t]; return `<tr><td>${t}</td><td><meter min="0" max="100" value="${p}" aria-label="${p} %"></meter> ${v.s}/${v.n}</td><td>${p < 70 ? `<a href="#${ch}">${chapterTitle(ch)} · ${T.revisit}</a>` : T.safe}</td></tr>`; }).join('')}</tbody></table></div>
      <div class="kk-row"><button type="button" class="btn btn-primary" data-r>${T.retry}</button><button type="button" class="btn" data-w ${wrong.length ? '' : 'disabled'}>${T.retryWrong}</button></div>`;
    root.querySelector('.big').focus();
    root.querySelector('[data-r]').onclick = () => { order = quiz.map((_, k) => k); i = 0; res = {}; render(true); };
    root.querySelector('[data-w]').onclick = () => { order = wrong; i = 0; wrong.forEach((k) => delete res[k]); render(true); };
  };
  const render = (focus) => {
    if (i >= order.length) { finish(); return; }
    const k = order[i], q = quiz[k];
    root.innerHTML = `<p class="kk-count">${T.q(i + 1, order.length)} · ${q.topic}</p><h2 tabindex="-1" class="kk-q">${q.q}</h2>
      <div class="kk-options">${shuffle(q.opts.map((_, n) => n)).map((n, p) => `<button type="button" class="kk-opt" data-n="${n}"><span class="k" aria-hidden="true">${'ABCD'[p]}</span><span>${q.opts[n]}</span></button>`).join('')}</div><div class="kk-qfb" aria-live="polite"></div>`;
    if (focus) root.querySelector('.kk-q').focus();
    root.querySelectorAll('.kk-opt').forEach((b) => { b.onclick = () => {
      const ok = +b.dataset.n === q.a; res[k] = ok;
      root.querySelectorAll('.kk-opt').forEach((x) => { x.disabled = true; if (+x.dataset.n === q.a) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      root.querySelector('.kk-qfb').innerHTML = `<div class="kk-feedback ${ok ? 'ok' : 'bad'}"><p><strong>${ok ? T.right : T.wrong(q.opts[q.a])}</strong></p><p>${q.e}</p></div><button type="button" class="btn btn-primary" data-next>${i + 1 < order.length ? T.next : T.toResult}</button>`;
      const nx = root.querySelector('[data-next]'); nx.focus(); nx.onclick = () => { i++; render(true); };
    }; });
  };
  render();
}
