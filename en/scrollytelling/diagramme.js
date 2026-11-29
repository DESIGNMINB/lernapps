/* Own schematic drawings as SVG. Colours via CSS classes (sc-d-*) so that dark mode applies. */
const phone = (x, y, w = 92, h = 168) => `<rect class="sc-d-line" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>`;
const arrow = (x1, y1, x2, y2) => `<line class="sc-d-arrow" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#sc-ah)"/>`;
const defs = '<defs><marker id="sc-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sc-d-ink"/></marker></defs>';
const label = (x, y, t, cls = 'sc-d-text') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;

export const diagramme = {
  muster: {
    caption: 'The five basic patterns of scrollytelling, schematically on a smartphone. The arrows show the movement when scrolling.',
    alt: 'Five smartphone sketches side by side: a fixed graphic with text cards passing by, a card fading in, three layers moving at different speeds, a filling progress bar and a strip running sideways.',
    svg: `<svg viewBox="0 0 640 250" role="img">${defs}
      ${phone(14, 20)}<rect class="sc-d-accent" x="24" y="32" width="72" height="56" rx="6"/><rect class="sc-d-soft" x="30" y="100" width="60" height="26" rx="4"/><rect class="sc-d-soft" x="30" y="134" width="60" height="26" rx="4"/>${arrow(104, 150, 104, 104)}${label(60, 212, 'Sticky graphic')}
      ${phone(140, 20)}<rect class="sc-d-soft" x="152" y="40" width="68" height="34" rx="4"/><rect class="sc-d-accent sc-d-fade" x="152" y="96" width="68" height="40" rx="4"/>${arrow(186, 160, 186, 142)}${label(186, 212, 'Fade in')}
      ${phone(266, 20)}<rect class="sc-d-soft" x="276" y="36" width="72" height="28" rx="4"/><rect class="sc-d-mid" x="276" y="80" width="72" height="32" rx="4"/><rect class="sc-d-accent" x="276" y="128" width="72" height="40" rx="4"/>${arrow(356, 56, 356, 46)}${arrow(356, 104, 356, 84)}${arrow(356, 166, 356, 132)}${label(312, 212, 'Parallax')}
      ${phone(392, 20)}<rect class="sc-d-soft" x="404" y="96" width="68" height="12" rx="6"/><rect class="sc-d-accent" x="404" y="96" width="40" height="12" rx="6"/><circle class="sc-d-accent" cx="438" cy="60" r="18"/>${arrow(444, 130, 466, 130)}${label(438, 212, 'Scrubbing')}
      ${phone(518, 20)}<rect class="sc-d-soft" x="508" y="86" width="40" height="40" rx="4"/><rect class="sc-d-accent" x="552" y="86" width="40" height="40" rx="4"/><rect class="sc-d-soft" x="596" y="86" width="40" height="40" rx="4"/>${arrow(600, 150, 560, 150)}${label(564, 212, 'Horizontal, jump')}
    </svg>`
  },
  storyboard: {
    caption: 'A scroll storyboard as a strip: each step has text, image and a behaviour when scrolling. Resting points are part of it.',
    alt: 'Five boxes in a row, connected by arrows, labelled opening, path, turning point, climax and resting point; below each a short label for the pattern.',
    svg: `<svg viewBox="0 0 640 200" role="img">${defs}
      ${['Opening|Parallax', 'Path|Sticky', 'Turning point|Fade in', 'Climax|Counter', 'Resting point|no motion'].map((t, i) => {
        const [a, b] = t.split('|'); const x = 10 + i * 128;
        return `<rect class="${i === 3 ? 'sc-d-accent' : 'sc-d-soft'}" x="${x}" y="30" width="104" height="90" rx="8"/>${label(x + 52, 70, a, i === 3 ? 'sc-d-text sc-d-on' : 'sc-d-text')}${label(x + 52, 92, `Step ${i + 1}`, i === 3 ? 'sc-d-small sc-d-on' : 'sc-d-small')}${label(x + 52, 150, b, 'sc-d-small')}${i < 4 ? arrow(x + 106, 75, x + 126, 75) : ''}`;
      }).join('')}
    </svg>`
  },
  position: {
    caption: 'Scroll behavior in Figma Design: the device frame is as tall as the screen, the page inside it is longer. Fixed always stays in place, Sticky only from the top edge.',
    alt: 'On the left a long page strip, part of which is marked as the screen. On the right three labels: navigation with Fixed at the top edge, a heading with Sticky that stays at the edge, and normal content with Scroll with parent.',
    svg: `<svg viewBox="0 0 640 300" role="img">${defs}
      <rect class="sc-d-soft" x="40" y="10" width="150" height="280" rx="8"/>
      <rect class="sc-d-frame" x="30" y="70" width="170" height="150" rx="14"/>
      <rect class="sc-d-accent" x="40" y="76" width="150" height="16" rx="3"/>
      <rect class="sc-d-mid" x="40" y="96" width="150" height="20" rx="3"/>
      <rect class="sc-d-line" x="52" y="130" width="126" height="18" rx="3"/><rect class="sc-d-line" x="52" y="156" width="100" height="18" rx="3"/><rect class="sc-d-line" x="52" y="236" width="126" height="18" rx="3"/>
      ${arrow(212, 145, 212, 105)}
      ${label(118, 64, 'visible screen', 'sc-d-small')}
      <text class="sc-d-text" x="250" y="88">Fixed: always stays at the top (navigation)</text>
      <text class="sc-d-text" x="250" y="112">Sticky: scrolls along, then stays at the top edge</text>
      <text class="sc-d-text" x="250" y="150">Scroll with parent: scrolls normally</text>
      <text class="sc-d-small" x="250" y="200">Overflow: Vertical on the device frame,</text>
      <text class="sc-d-small" x="250" y="220">content must extend beyond the frame.</text>
    </svg>`
  },
  parallax: {
    caption: 'Parallax: for the same scroll distance, the layers travel different distances. The smaller the factor, the further away the layer appears.',
    alt: 'Three layers on top of each other: sky with factor 0.3 and a short arrow, mountains with factor 0.6 and a medium arrow, grass and text with factor 1.0 and a long arrow. On the left a scale “400 px scroll distance”.',
    svg: `<svg viewBox="0 0 640 260" role="img">${defs}
      <line class="sc-d-line" x1="40" y1="30" x2="40" y2="230"/>${arrow(40, 40, 40, 222)}<text class="sc-d-small" x="52" y="134">400 px scroll</text>
      <rect class="sc-d-soft" x="190" y="30" width="250" height="56" rx="8"/><text class="sc-d-text" x="206" y="63">Background · sky</text>${arrow(470, 40, 470, 70)}<text class="sc-d-text" x="490" y="62">0.3 → 120 px</text>
      <rect class="sc-d-mid" x="190" y="100" width="250" height="56" rx="8"/><text class="sc-d-text" x="206" y="133">Middle ground · mountains</text>${arrow(470, 106, 470, 150)}<text class="sc-d-text" x="490" y="133">0.6 → 240 px</text>
      <rect class="sc-d-accent" x="190" y="170" width="250" height="56" rx="8"/><text class="sc-d-text sc-d-on" x="206" y="203">Foreground · grass, text</text>${arrow(470, 166, 470, 236)}<text class="sc-d-text" x="490" y="203">1.0 → 400 px</text>
    </svg>`
  },
  'sticky-mobil': {
    caption: 'The sticky pattern on desktop and smartphone: on wide screens graphic and text stand side by side, on narrow ones the graphic stays smaller at the top and the text passes underneath.',
    alt: 'On the left a wide screen with the graphic on the left and text cards on the right. On the right a smartphone with a small graphic at the top and text cards below, arrows show the scroll direction.',
    svg: `<svg viewBox="0 0 640 260" role="img">${defs}
      <rect class="sc-d-line" x="20" y="20" width="360" height="220" rx="12"/>
      <rect class="sc-d-accent" x="36" y="40" width="170" height="180" rx="8"/>
      <rect class="sc-d-soft" x="226" y="60" width="138" height="54" rx="6"/><rect class="sc-d-soft" x="226" y="140" width="138" height="54" rx="6"/>${arrow(372, 200, 372, 70)}
      ${label(200, 256, 'Desktop: side by side', 'sc-d-small')}
      ${phone(470, 20, 120, 220)}<rect class="sc-d-accent" x="482" y="34" width="96" height="70" rx="6"/>
      <rect class="sc-d-soft" x="486" y="124" width="88" height="40" rx="5"/><rect class="sc-d-soft" x="486" y="176" width="88" height="40" rx="5"/>${arrow(604, 210, 604, 130)}
      ${label(530, 256, 'Smartphone: graphic on top', 'sc-d-small')}
    </svg>`
  }
};
