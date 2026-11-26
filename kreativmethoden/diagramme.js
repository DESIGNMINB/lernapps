/* Eigene Schemazeichnungen als SVG. Farben über CSS-Klassen, damit der Dunkelmodus greift. */
const defs = '<defs><marker id="km-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sc-d-ink"/></marker></defs>';
const t = (x, y, s, cls = 'sc-d-text', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;

export const diagramme = {
  wallas: {
    caption: 'Die vier Phasen nach Graham Wallas (1926). Die Inkubation läuft unbewusst ab. Zeigt die Überprüfung, dass die Idee nicht trägt, beginnt man erneut.',
    alt: 'Vier Kästen von links nach rechts mit Pfeilen verbunden: Vorbereitung, Inkubation, Erleuchtung, Überprüfung. Die Inkubation ist gestrichelt umrandet und mit „unbewusst“ beschriftet. Ein Bogen führt von der Überprüfung zurück zur Vorbereitung.',
    svg: (() => {
      const names = [['Vorbereitung', 'bewusst arbeiten'], ['Inkubation', 'unbewusst'], ['Erleuchtung', 'Aha-Moment'], ['Überprüfung', 'ausarbeiten, prüfen']];
      let s = `<svg viewBox="0 0 760 220" role="img">${defs}`;
      names.forEach(([n, sub], i) => {
        const x = 20 + i * 185;
        s += `<rect class="${i === 1 ? 'sc-d-frame' : i === 2 ? 'sc-d-accent' : 'sc-d-soft'}" x="${x}" y="70" width="160" height="70" rx="12"/>`
          + t(x + 80, 102, n, i === 2 ? 'sc-d-text sc-d-on' : 'sc-d-text') + t(x + 80, 124, sub, i === 2 ? 'sc-d-small sc-d-on' : 'sc-d-small');
        if (i < 3) s += `<line class="sc-d-arrow" x1="${x + 162}" y1="105" x2="${x + 182}" y2="105" marker-end="url(#km-ah)"/>`;
      });
      return s + `<path class="sc-d-line" d="M685 142 C 685 205, 100 205, 100 146" marker-end="url(#km-ah)"/>${t(392, 206, 'Idee trägt nicht: zurück zur Vorbereitung', 'sc-d-small')}`
        + `${t(392, 40, 'Zeit', 'sc-d-small')}<line class="sc-d-line" x1="20" y1="50" x2="740" y2="50" marker-end="url(#km-ah)"/></svg>`;
    })()
  },
  vierp: {
    caption: 'Das 4-P-Modell nach Mel Rhodes (1961): Kreativität entsteht im Zusammenspiel von Person, Prozess, Umfeld und Produkt.',
    alt: 'In der Mitte ein Kreis „Kreativität“, darum vier Kästen: oben Person, rechts Prozess, unten Produkt, links Umfeld (Press). Linien verbinden jeden Kasten mit der Mitte.',
    svg: (() => {
      const cx = 320, cy = 160;
      const box = (x, y, n, sub) => `<line class="sc-d-line" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/><rect class="sc-d-soft" x="${x - 85}" y="${y - 30}" width="170" height="60" rx="12"/>${t(x, y - 3, n)}${t(x, y + 17, sub, 'sc-d-small')}`;
      return `<svg viewBox="0 0 640 320" role="img">
        ${box(cx, 45, 'Person', 'Wissen, Haltung')}${box(540, cy, 'Prozess', 'Phasen, Methoden')}
        ${box(cx, 275, 'Produkt', 'originell und wirksam')}${box(100, cy, 'Umfeld (Press)', 'Zeit, Team, Raum')}
        <circle class="sc-d-accent" cx="${cx}" cy="${cy}" r="52"/>${t(cx, cy + 5, 'Kreativität', 'sc-d-text sc-d-on')}</svg>`;
    })()
  }
};
