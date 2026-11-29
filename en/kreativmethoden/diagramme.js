/* Own schematic drawings as SVG. Colours via CSS classes so that dark mode applies. */
const defs = '<defs><marker id="km-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sc-d-ink"/></marker></defs>';
const t = (x, y, s, cls = 'sc-d-text', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;

export const diagramme = {
  wallas: {
    caption: 'The four stages according to Graham Wallas (1926). Incubation runs unconsciously. If verification shows that the idea does not hold up, you start again.',
    alt: 'Four boxes from left to right connected by arrows: preparation, incubation, illumination, verification. Incubation has a dashed outline and is labelled “unconscious”. An arc leads from verification back to preparation.',
    svg: (() => {
      const names = [['Preparation', 'conscious work'], ['Incubation', 'unconscious'], ['Illumination', 'aha moment'], ['Verification', 'elaborate, check']];
      let s = `<svg viewBox="0 0 760 220" role="img">${defs}`;
      names.forEach(([n, sub], i) => {
        const x = 20 + i * 185;
        s += `<rect class="${i === 1 ? 'sc-d-frame' : i === 2 ? 'sc-d-accent' : 'sc-d-soft'}" x="${x}" y="70" width="160" height="70" rx="12"/>`
          + t(x + 80, 102, n, i === 2 ? 'sc-d-text sc-d-on' : 'sc-d-text') + t(x + 80, 124, sub, i === 2 ? 'sc-d-small sc-d-on' : 'sc-d-small');
        if (i < 3) s += `<line class="sc-d-arrow" x1="${x + 162}" y1="105" x2="${x + 182}" y2="105" marker-end="url(#km-ah)"/>`;
      });
      return s + `<path class="sc-d-line" d="M685 142 C 685 205, 100 205, 100 146" marker-end="url(#km-ah)"/>${t(392, 206, 'Idea does not hold up: back to preparation', 'sc-d-small')}`
        + `${t(392, 40, 'Time', 'sc-d-small')}<line class="sc-d-line" x1="20" y1="50" x2="740" y2="50" marker-end="url(#km-ah)"/></svg>`;
    })()
  },
  vierp: {
    caption: 'The 4 P model according to Mel Rhodes (1961): creativity arises from the interplay of person, process, press (environment) and product.',
    alt: 'In the middle a circle “creativity”, around it four boxes: person at the top, process on the right, product at the bottom, press (environment) on the left. Lines connect each box with the middle.',
    svg: (() => {
      const cx = 320, cy = 160;
      const box = (x, y, n, sub) => `<line class="sc-d-line" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/><rect class="sc-d-soft" x="${x - 85}" y="${y - 30}" width="170" height="60" rx="12"/>${t(x, y - 3, n)}${t(x, y + 17, sub, 'sc-d-small')}`;
      return `<svg viewBox="0 0 640 320" role="img">
        ${box(cx, 45, 'Person', 'knowledge, attitude')}${box(540, cy, 'Process', 'stages, methods')}
        ${box(cx, 275, 'Product', 'original and effective')}${box(100, cy, 'Press', 'time, team, space')}
        <circle class="sc-d-accent" cx="${cx}" cy="${cy}" r="52"/>${t(cx, cy + 5, 'Creativity', 'sc-d-text sc-d-on')}</svg>`;
    })()
  }
};
