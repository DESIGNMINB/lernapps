/* Own schematic drawings as SVG. Colours via CSS classes so that dark mode applies. */
const defs = '<defs><marker id="ed-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sc-d-ink"/></marker></defs>';
const t = (x, y, s, cls = 'sc-d-text', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;

/* Russell (1980): eight core terms on the circle, 0° = pleasant */
const russell = [[0, 'Pleasure'], [45, 'Excitement'], [90, 'Arousal'], [135, 'Distress'], [180, 'Misery'], [225, 'Depression'], [270, 'Sleepiness'], [315, 'Contentment']];

export const diagramme = {
  circumplex: {
    caption: 'Circumplex model after Russell (1980), simplified: feelings lie on a circle of valence (horizontal) and arousal (vertical).',
    alt: 'Circle with a horizontal axis from unpleasant to pleasant and a vertical axis from calm to activated. On the circle, clockwise from the right: pleasure, contentment bottom right, sleepiness bottom, depression bottom left, misery left, distress top left, arousal top, excitement top right.',
    svg: (() => {
      const cx = 320, cy = 230, r = 150;
      let s = `<svg viewBox="0 0 640 470" role="img">${defs}
        <circle class="sc-d-soft" cx="${cx}" cy="${cy}" r="${r}"/>
        <line class="sc-d-arrow" x1="${cx - r - 40}" y1="${cy}" x2="${cx + r + 40}" y2="${cy}" marker-end="url(#ed-ah)" marker-start="url(#ed-ah)"/>
        <line class="sc-d-arrow" x1="${cx}" y1="${cy + r + 40}" x2="${cx}" y2="${cy - r - 40}" marker-end="url(#ed-ah)" marker-start="url(#ed-ah)"/>
        ${t(cx + r + 44, cy + 24, 'pleasant', 'sc-d-small', 'end')}${t(cx - r - 44, cy + 24, 'unpleasant', 'sc-d-small', 'start')}
        ${t(cx + 10, 22, 'activated', 'sc-d-small', 'start')}${t(cx + 10, 458, 'calm', 'sc-d-small', 'start')}
        ${t(cx + r + 50, cy - 8, 'Valence', 'sc-d-small', 'start')}${t(cx - 10, 22, 'Arousal', 'sc-d-small', 'end')}`;
      russell.forEach(([deg, w]) => {
        const a = (deg * Math.PI) / 180, x = cx + Math.cos(a) * r, y = cy - Math.sin(a) * r;
        const vert = deg === 90 || deg === 270, hor = deg === 0 || deg === 180;
        if (hor) { s += `<circle class="sc-d-accent" cx="${x}" cy="${y}" r="6"/>${t(x, y - 16, w, 'sc-d-text', 'middle')}`; return; }
        const lx = vert ? x + 14 : cx + Math.cos(a) * (r + 14), ly = vert ? y + 5 : cy - Math.sin(a) * (r + 14) + (Math.sin(a) > 0.5 ? -6 : Math.sin(a) < -0.5 ? 18 : 5);
        s += `<circle class="sc-d-accent" cx="${x}" cy="${y}" r="6"/>${t(lx, ly, w, 'sc-d-text', vert || Math.cos(a) > 0 ? 'start' : 'end')}`;
      });
      return s + '</svg>';
    })()
  },
  ebenen: {
    caption: 'Three levels after Norman (2004): from the fast, unconscious visceral level to the conscious, reflective level.',
    alt: 'Three stacked bands. At the bottom “Visceral: first impression”, in the middle “Behavioural: use”, at the top “Reflective: meaning”. An arrow on the left points from unconscious and fast to conscious and slow.',
    svg: `<svg viewBox="0 0 640 300" role="img">${defs}
      <line class="sc-d-arrow" x1="60" y1="270" x2="60" y2="30" marker-end="url(#ed-ah)"/>
      ${t(76, 284, 'fast, unconscious', 'sc-d-small', 'start')}${t(76, 24, 'slow, conscious', 'sc-d-small', 'start')}
      <rect class="sc-d-mid" x="100" y="196" width="500" height="66" rx="12"/>${t(350, 226, 'Visceral: first impression', 'sc-d-text')}${t(350, 248, 'Form, colour, sound, material', 'sc-d-midtext')}
      <rect class="sc-d-soft" x="100" y="118" width="500" height="66" rx="12"/>${t(350, 148, 'Behavioural: use', 'sc-d-text')}${t(350, 170, 'Function, understandability, control, feedback', 'sc-d-small')}
      <rect class="sc-d-accent" x="100" y="40" width="500" height="66" rx="12"/>${t(350, 70, 'Reflective: meaning', 'sc-d-text sc-d-on')}${t(350, 92, 'Self-image, memory, story', 'sc-d-small sc-d-on')}
    </svg>`
  },
  fusion: {
    caption: 'Late multimodal fusion: each channel estimates on its own, the estimates are combined with weights. The result is an estimate with uncertainty.',
    alt: 'Flow chart. On the left three boxes: face with action units, text with sentiment, heart with pulse and HRV. Arrows lead to an individual estimate each, then to a box “Weighted fusion” and finally to “Index with uncertainty”. Below the note: signals are measured, not feelings.',
    svg: (() => {
      const rows = [['Face', 'Action units'], ['Text', 'Sentiment'], ['Heart', 'Pulse, HRV']];
      let s = `<svg viewBox="0 0 760 330" role="img">${defs}`;
      rows.forEach(([a, b], i) => {
        const y = 40 + i * 90;
        s += `<rect class="sc-d-soft" x="20" y="${y}" width="150" height="58" rx="10"/>${t(95, y + 26, a)}${t(95, y + 46, b, 'sc-d-small')}
          <line class="sc-d-arrow" x1="172" y1="${y + 29}" x2="226" y2="${y + 29}" marker-end="url(#ed-ah)"/>
          <rect class="sc-d-mid" x="230" y="${y + 6}" width="150" height="46" rx="10"/>${t(305, y + 35, 'Single estimate', 'sc-d-midtext')}
          <line class="sc-d-arrow" x1="382" y1="${y + 29}" x2="436" y2="${165 + (i - 1) * 14}" marker-end="url(#ed-ah)"/>`;
      });
      return s + `<rect class="sc-d-mid" x="440" y="132" width="140" height="66" rx="10"/>${t(510, 160, 'Weighted')}${t(510, 180, 'fusion')}
        <line class="sc-d-arrow" x1="582" y1="165" x2="606" y2="165" marker-end="url(#ed-ah)"/>
        <rect class="sc-d-accent" x="610" y="128" width="136" height="74" rx="10"/>${t(678, 158, 'Index', 'sc-d-text sc-d-on')}${t(678, 180, '± uncertainty', 'sc-d-small sc-d-on')}
        ${t(380, 318, 'Signals are measured, not feelings.', 'sc-d-small')}</svg>`;
    })()
  }
};
