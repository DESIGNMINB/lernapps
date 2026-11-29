/* Own schematic drawings as SVG. Colours via CSS classes so that dark mode applies. */
const defs = '<defs><marker id="fu-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sc-d-ink"/></marker></defs>';
const t = (x, y, s, cls = 'sc-d-text', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;

const ring1 = ['less writing time', 'new volumes of data', 'AI errors'];
const ring2 = [['more time for attention', 'or staff cuts'], ['data protection risks', 'new business models'], ['liability issues', 'mistrust among carers']];

export const diagramme = {
  wheel: {
    caption: 'Futures wheel after Jerome C. Glenn: in the middle the change, in the first ring direct consequences, in the second ring their consequences.',
    alt: 'Circular diagram with the change “AI documents care” in the middle, three direct consequences in the first ring and two consequences of each in the outer ring.',
    svg: (() => {
      /* Widths calculated from the text length so that no text overflows */
      const cx = 390, cy = 200, w2 = (q) => q.length * 7.4 + 26, w1 = (q) => q.length * 8.2 + 30;
      let s = `<svg viewBox="0 0 780 400" role="img">${defs}`;
      ring1.forEach((r, i) => {
        const a = -Math.PI / 2 + i * 2 * Math.PI / 3, x1 = cx + Math.cos(a) * 120, y1 = cy + Math.sin(a) * 100;
        s += `<line class="sc-d-line" x1="${cx}" y1="${cy}" x2="${x1}" y2="${y1}"/>`;
        ring2[i].forEach((q, j) => {
          const b = a + (j ? 0.42 : -0.42), x2 = cx + Math.cos(b) * 255, y2 = cy + Math.sin(b) * 168;
          s += `<line class="sc-d-line" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><rect class="sc-d-soft" x="${x2 - w2(q) / 2}" y="${y2 - 15}" width="${w2(q)}" height="30" rx="15"/>${t(x2, y2 + 4, q, 'sc-d-small')}`;
        });
        s += `<rect class="sc-d-mid" x="${x1 - w1(r) / 2}" y="${y1 - 16}" width="${w1(r)}" height="32" rx="16"/>${t(x1, y1 + 5, r)}`;
      });
      const c = 'AI documents care';
      return s + `<ellipse class="sc-d-accent" cx="${cx}" cy="${cy}" rx="${c.length * 4.6 + 26}" ry="30"/>${t(cx, cy + 5, c, 'sc-d-text sc-d-on')}</svg>`;
    })()
  },
  achsen: {
    caption: 'Scenario axes: two uncertain drivers result in four futures. Example: who owns health data, and how highly automated is care?',
    alt: 'Cross of two axes. Horizontally “data held by corporations” to “data held by people”, vertically “little automation” to “much automation”. The four fields contain the scenarios care platform, digital cooperative, manual work under control and neighbourhood care.',
    svg: `<svg viewBox="0 0 640 380" role="img">${defs}
      <line class="sc-d-arrow" x1="70" y1="190" x2="570" y2="190" marker-end="url(#fu-ah)" marker-start="url(#fu-ah)"/>
      <line class="sc-d-arrow" x1="320" y1="350" x2="320" y2="30" marker-end="url(#fu-ah)" marker-start="url(#fu-ah)"/>
      ${t(70, 214, 'data held by corporations', 'sc-d-small', 'start')}${t(570, 214, 'data held by people', 'sc-d-small', 'end')}
      ${t(332, 26, 'much automation', 'sc-d-small', 'start')}${t(332, 370, 'little automation', 'sc-d-small', 'start')}
      <rect class="sc-d-soft" x="110" y="60" width="180" height="90" rx="10"/>${t(200, 100, 'Care platform')}${t(200, 122, 'robots, subscription, data trade', 'sc-d-small')}
      <rect class="sc-d-mid" x="350" y="60" width="180" height="90" rx="10"/>${t(440, 100, 'Digital cooperative')}${t(440, 122, 'technology in common ownership', 'sc-d-small')}
      <rect class="sc-d-soft" x="110" y="230" width="180" height="90" rx="10"/>${t(200, 270, 'Manual work, monitored')}${t(200, 292, 'little technology, much measuring', 'sc-d-small')}
      <rect class="sc-d-soft" x="350" y="230" width="180" height="90" rx="10"/>${t(440, 270, 'Neighbourhood care')}${t(440, 292, 'people helping people', 'sc-d-small')}
    </svg>`
  },
  horizonte: {
    caption: 'Three horizons: H1 loses significance, H3 grows from today’s approaches, H2 is the transition in between.',
    alt: 'Diagram with a time axis to the right and significance upwards. Curve H1 falls from top left to bottom right, curve H3 rises from bottom left to top right, curve H2 arches upwards in the middle.',
    svg: `<svg viewBox="0 0 640 320" role="img">${defs}
      <line class="sc-d-arrow" x1="60" y1="280" x2="600" y2="280" marker-end="url(#fu-ah)"/><line class="sc-d-arrow" x1="60" y1="280" x2="60" y2="30" marker-end="url(#fu-ah)"/>
      ${t(600, 304, 'Time', 'sc-d-small', 'end')}${t(70, 30, 'Significance', 'sc-d-small', 'start')}
      <path class="fu-h1" d="M60 60 C 250 60, 380 240, 590 260"/>
      <path class="fu-h3" d="M60 262 C 270 250, 400 70, 590 55"/>
      <path class="fu-h2" d="M120 268 C 260 120, 400 120, 540 268"/>
      ${t(120, 52, 'H1: today’s dominant system', 'sc-d-text', 'start')}${t(585, 46, 'H3: desired future', 'sc-d-text', 'end')}${t(330, 140, 'H2: transition', 'sc-d-text')}
    </svg>`
  }
};
