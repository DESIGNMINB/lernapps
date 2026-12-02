import React, { useMemo, useState } from 'react';

/* ------------------------------------------------------------------
   Kapitel 11 · Design Systems
   Inhalte aus dem früheren „Design System“ der Typografie-App (TypoLab)
   als Fallbeispiel übernommen und vertieft. Stand November 2026.
   ------------------------------------------------------------------ */

// Kontrast nach WCAG 2.x
const hexToRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h: string) => {
  const [r, g, b] = hexToRgb(h).map((v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const fmt = (n: number) => n.toFixed(2).replace('.', ',');

/* Primitive Paletten: jeweils Stufe 600 (hell) und 300 (für den Darkmodus) */
const PALETTES = [
  { id: 'purple', name: 'Purple', p600: '#64378C', p100: '#F1EEF4', p300: '#C8A8DE', p900: '#2A2140' },
  { id: 'blue', name: 'Blue', p600: '#1D4ED8', p100: '#DBEAFE', p300: '#93C5FD', p900: '#172554' },
  { id: 'green', name: 'Green', p600: '#15803D', p100: '#DCFCE7', p300: '#86EFAC', p900: '#14532D' },
  { id: 'orange', name: 'Orange', p600: '#F97316', p100: '#FFEDD5', p300: '#FDBA74', p900: '#431407' },
];

const LEVELS = ['Primitive', 'Semantic', 'Component'] as const;
type Level = typeof LEVELS[number];
const MATCH: { token: string; level: Level; why: string }[] = [
  { token: 'color.purple.600', level: 'Primitive', why: 'A raw value from the palette, saying nothing about its purpose.' },
  { token: 'color.action.primary', level: 'Semantic', why: 'Describes a role: the colour of the most important action.' },
  { token: 'button.primary.background', level: 'Component', why: 'Applies only to one component and refers to a semantic token.' },
  { token: 'space.4', level: 'Primitive', why: 'A value from the spacing scale (here 16 px), without a purpose.' },
  { token: 'color.text.default', level: 'Semantic', why: 'The role “normal text”. In dark mode it points to a different raw value.' },
  { token: 'card.padding', level: 'Component', why: 'The padding of exactly one component, the card.' },
  { token: 'color.feedback.error', level: 'Semantic', why: 'The role “error”, regardless of which red is behind it.' },
  { token: 'font.size.300', level: 'Primitive', why: 'A step of the font size scale, not yet assigned to heading or body text.' },
];

const STATES = [
  { id: 'default', label: 'Standard', note: 'Resting state. Background color.action.primary, text color.text.on-action.' },
  { id: 'hover', label: 'Hover', note: 'Pointer over the button: slightly darker tone (color.action.primary-hover). This state does not exist on touch devices, so it must never carry information alone.' },
  { id: 'focus', label: 'Focus', note: 'Reached by keyboard: visible focus ring with at least 3 : 1 contrast to the surroundings (WCAG 2.4.7 and 1.4.11).' },
  { id: 'active', label: 'Pressed', note: 'Brief state when clicking or tapping. Slightly smaller or darker so that the action can be felt.' },
  { id: 'disabled', label: 'Disabled', note: 'Not operable. Better explain why, or leave the button active and show a hint on submission. Disabled elements are exempt from the WCAG contrast requirements.' },
  { id: 'loading', label: 'Loading', note: 'Action in progress: spinner and constant width so that nothing jumps. For screen readers aria-busy="true" and a status message.' },
] as const;
type StateId = typeof STATES[number]['id'];

const SYSTEMS = [
  { name: 'Material Design 3', by: 'Google', focus: 'Android, Web, Flutter', note: 'Dynamic colour from a source tone, extensive token system. With Material 3 Expressive (2025) more shape, colour and motion.', url: 'https://m3.material.io' },
  { name: 'Human Interface Guidelines', by: 'Apple', focus: 'iOS, iPadOS, macOS, watchOS, visionOS', note: 'Mainly guidelines on platform conventions. The components are provided by the operating system via SwiftUI and UIKit. Since 2025 with the Liquid Glass design language.', url: 'https://developer.apple.com/design/human-interface-guidelines' },
  { name: 'Carbon', by: 'IBM', focus: 'Web (React, Web Components)', note: 'Open source, for complex business applications. Themes and layer tokens for surfaces, typeface IBM Plex.', url: 'https://carbondesignsystem.com' },
  { name: 'GOV.UK Design System', by: 'UK Government Digital Service', focus: 'Public services on the web', note: 'Accessibility and simplicity come above all else. Patterns are tested with real users, contributions follow an open contribution model with criteria.', url: 'https://design-system.service.gov.uk' },
];

const SOURCES = [
  ['Design Tokens Community Group (W3C): Design Tokens Format Module 2025.10', 'https://www.designtokens.org'],
  ['Brad Frost: Atomic Design (2016)', 'https://atomicdesign.bradfrost.com'],
  ['Semantic Versioning 2.0.0', 'https://semver.org/lang/de/'],
  ['Figma: Variables (Design Tokens in Figma)', 'https://help.figma.com/hc/en-us/articles/15339657135383'],
  ['GOV.UK Design System: Contribution criteria', 'https://design-system.service.gov.uk/community/contribution-criteria/'],
  ['W3C: Web Content Accessibility Guidelines (WCAG) 2.2', 'https://www.w3.org/TR/WCAG22/'],
];

const card = 'bg-white border border-stone-200 rounded-lg p-6';
const h3 = 'text-2xl font-serif font-bold text-stone-900';
const label = 'text-[11px] font-semibold uppercase tracking-[0.1em] text-stone-500';

export const DesignSystemView: React.FC = () => {
  /* ---------- Token-Editor ---------- */
  const [pal, setPal] = useState('purple');
  const [radius, setRadius] = useState(8);
  const [base, setBase] = useState<4 | 8>(8);
  const [ratio, setRatio] = useState(1.25);
  const [dark, setDark] = useState(false);
  const P = PALETTES.find((p) => p.id === pal)!;
  const sem = useMemo(() => ({
    'color.background.surface': dark ? '#1A1D27' : '#FFFFFF',
    'color.text.default': dark ? '#F3F4F6' : '#1F2937',
    'color.text.muted': dark ? '#9CA3AF' : '#5B6270',
    'color.action.primary': dark ? P.p300 : P.p600,
    'color.text.on-action': dark ? '#111827' : '#FFFFFF',
    'color.action.subtle': dark ? P.p900 : P.p100,
    'color.border.default': dark ? '#2D3148' : '#E5E7EB',
  }), [dark, P]);
  const onAction = contrast(sem['color.action.primary'], sem['color.text.on-action']);
  const actionOnSurface = contrast(sem['color.action.primary'], sem['color.background.surface']);
  const sz = (step: number) => Math.round(16 * ratio ** step);
  const sp = (n: number) => n * base;
  const vars = {
    '--ds-surface': sem['color.background.surface'], '--ds-text': sem['color.text.default'], '--ds-muted': sem['color.text.muted'],
    '--ds-action': sem['color.action.primary'], '--ds-on-action': sem['color.text.on-action'], '--ds-subtle': sem['color.action.subtle'],
    '--ds-border': sem['color.border.default'], '--ds-radius': `${radius}px`,
  } as React.CSSProperties;

  /* ---------- Zuordnung ---------- */
  const [answers, setAnswers] = useState<Record<string, Level | ''>>({});
  const [checked, setChecked] = useState(false);
  const right = MATCH.filter((m) => answers[m.token] === m.level).length;

  /* ---------- States ---------- */
  const [state, setState] = useState<StateId>('default');
  const [variant, setVariant] = useState<'primary' | 'secondary'>('primary');
  const st = STATES.find((s) => s.id === state)!;
  const btnStyle: React.CSSProperties = (() => {
    const primary = variant === 'primary';
    const s: React.CSSProperties = {
      background: primary ? '#64378C' : '#FFFFFF', color: primary ? '#FFFFFF' : '#64378C', border: '2px solid #64378C',
      borderRadius: 8, padding: '10px 20px', minHeight: 44, minWidth: 168, font: '600 15px/1.2 "IBM Plex Sans", system-ui, sans-serif',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'none',
    };
    if (state === 'hover') { s.background = primary ? '#4E2A6E' : '#F1EEF4'; s.borderColor = primary ? '#4E2A6E' : '#64378C'; }
    if (state === 'focus') { s.boxShadow = '0 0 0 3px #FFFFFF, 0 0 0 6px #1F2937'; }
    if (state === 'active') { s.background = primary ? '#3D2157' : '#E6DCEF'; s.transform = 'scale(.97)'; }
    if (state === 'disabled') { s.background = '#E5E7EB'; s.color = '#6B7280'; s.borderColor = '#E5E7EB'; }
    return s;
  })();

  return (
    <div className="space-y-16 animate-fade-in max-w-6xl mx-auto">
      <header className="border-b border-stone-200 pb-8">
        <span className="inline-block px-3 py-1 rounded-full border border-stone-300 text-xs font-bold uppercase tracking-widest text-stone-600 mb-4">
          Designing systematically
        </span>
        <h2 className="text-[clamp(34px,5vw,52px)] leading-[1.08] font-bold tracking-[-0.01em] text-orange-600">Design Systems</h2>
        <p className="text-stone-600 mt-4 text-lg font-light max-w-3xl">
          A design system is the shared language of design and development: principles, design tokens, components, patterns and their documentation, maintained like a product. It ensures that many people build consistent, accessible interfaces over a long period without having to make every decision anew.
        </p>
      </header>

      {/* 1 · Begriffe */}
      <section aria-labelledby="ds-what">
        <h3 id="ds-what" className={`${h3} mb-6`}>What is a design system and what is it not?</h3>
        <p className="text-stone-600 max-w-3xl mb-8">In everyday use the terms are often mixed up. This distinction makes sense: each level contains the previous one and goes beyond it.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            ['Styleguide', 'Rules for applying the visual identity: how colours, typefaces, logo, imagery and tone are used. Often a PDF or a web page, without code. The visual identity itself is defined in the corporate design manual.'],
            ['UI-Kit', 'Ready-made building blocks in a design tool, such as a Figma library with buttons, form fields and cards. Quick for designing but without a connection to the product code.'],
            ['Pattern Library', 'Documented patterns and components with code examples, such as “form with error message”. Shows how something is built.'],
            ['Design System', 'Everything together plus principles, design tokens, accessibility, versioning and governance: who decides, who contributes, how changes are delivered.'],
          ].map(([t, d], i) => (
            <div key={t} className={card}>
              <div className="flex items-baseline gap-3 mb-2"><span className="text-3xl font-serif font-bold text-stone-400" aria-hidden="true">{i + 1}</span><h4 className="text-lg font-bold text-stone-900">{t}</h4></div>
              <p className="text-stone-600 text-sm leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2 · Design Tokens */}
      <section aria-labelledby="ds-tokens">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-6 pt-8 border-t border-stone-200">
          <h3 id="ds-tokens" className={h3}>Design tokens: decisions with names</h3>
          <span className="text-sm font-mono text-stone-400">DTCG Format 2025.10</span>
        </div>
        <p className="text-stone-600 max-w-3xl mb-6">A design token is a named design value, such as a colour, a spacing or a font size. Instead of <span className="font-mono text-sm">#64378C</span> in a hundred places, the code says <span className="font-mono text-sm">color.action.primary</span>. If the value is changed, every occurrence changes with it. Three levels have proven themselves:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            ['1 · Primitive', 'color.purple.600 = #64378C', 'Raw values of the palette and the scales. Describe what a value is, not what it is for.'],
            ['2 · Semantic', 'color.action.primary → color.purple.600', 'Roles with meaning. This is where switching happens, for example for dark mode or a second brand.'],
            ['3 · Component', 'button.primary.background → color.action.primary', 'Values of a single component. Optional, useful in large systems.'],
          ].map(([t, code, d]) => (
            <div key={t} className={card}>
              <div className={label}>{t}</div>
              <p className="font-mono text-xs text-stone-800 bg-stone-50 border border-stone-200 rounded px-2 py-1.5 my-3 break-words">{code}</p>
              <p className="text-stone-600 text-sm leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={card}>
            <div className={label}>In code: CSS custom properties</div>
            <pre className="mt-3 text-xs leading-relaxed font-mono text-stone-800 bg-stone-50 border border-stone-200 rounded p-4 overflow-x-auto">{`:root {
  --color-purple-600: #64378C;      /* primitiv   */
  --color-action-primary: var(--color-purple-600);
  --button-primary-bg: var(--color-action-primary);
}
[data-theme="dark"] {
  --color-action-primary: var(--color-purple-300);
}
.button--primary { background: var(--button-primary-bg); }`}</pre>
          </div>
          <div className={card}>
            <div className={label}>Standard and tools</div>
            <ul className="mt-3 space-y-2 text-sm text-stone-700 leading-relaxed list-disc pl-5">
              <li>The W3C Design Tokens Community Group published its exchange format as a stable version 2025.10 for the first time on 28 October 2025. Tokens are described in it as JSON with <span className="font-mono">$value</span> and <span className="font-mono">$type</span>.</li>
              <li>Tools such as Style Dictionary, Tokens Studio or Terrazzo generate CSS variables, iOS and Android resources from them.</li>
              <li>Figma has represented tokens as variables since 2023. With modes, a design switches between light and dark or between brands.</li>
              <li>Names describe intent rather than appearance: <span className="font-mono">color.feedback.error</span> instead of <span className="font-mono">red</span>.</li>
            </ul>
          </div>
        </div>

        {/* Token-Editor */}
        <div className="mt-10 bg-stone-50 border border-stone-200 rounded-lg p-6 md:p-8">
          <div className={label}>Try it out · token editor</div>
          <h4 className="text-xl font-bold text-stone-900 mt-2 mb-1">Change one token, all components follow</h4>
          <p className="text-stone-600 text-sm mb-6 max-w-3xl">The preview on the right uses tokens exclusively. Change the primitive values and switch the mode. Watch how the semantic tokens resolve anew and whether the contrast holds.</p>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-8">
            <div className="space-y-5">
              <fieldset>
                <legend className="text-sm font-semibold text-stone-800 mb-2">Brand palette (primitive)</legend>
                <div className="flex flex-wrap gap-2">
                  {PALETTES.map((p) => (
                    <button key={p.id} type="button" aria-pressed={pal === p.id} onClick={() => setPal(p.id)}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-orange-200 ${pal === p.id ? 'border-stone-900 text-stone-900' : 'border-stone-300 text-stone-600 hover:border-stone-500'}`}>
                      <span className="w-4 h-4 rounded-full" style={{ background: p.p600 }} aria-hidden="true" />{p.name}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="ds-radius" className="text-sm font-semibold text-stone-800 flex justify-between"><span>Corner radius <span className="font-mono font-normal">radius.md</span></span><span className="font-mono">{radius} px</span></label>
                <input id="ds-radius" type="range" min={0} max={20} value={radius} aria-valuetext={`${radius} px`} onChange={(e) => setRadius(+e.target.value)} className="w-full mt-2 accent-[#64378C]" />
              </div>
              <fieldset>
                <legend className="text-sm font-semibold text-stone-800 mb-2">Spacing base <span className="font-mono font-normal">space.1</span></legend>
                <div className="flex gap-2">
                  {[4, 8].map((b) => (
                    <button key={b} type="button" aria-pressed={base === b} onClick={() => setBase(b as 4 | 8)}
                      className={`rounded-full border px-3 py-1.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-orange-200 ${base === b ? 'border-stone-900 text-stone-900' : 'border-stone-300 text-stone-600 hover:border-stone-500'}`}>{b} px</button>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="ds-ratio" className="text-sm font-semibold text-stone-800">Type scale (ratio)</label>
                <select id="ds-ratio" value={ratio} onChange={(e) => setRatio(+e.target.value)} className="mt-2 w-full rounded border border-stone-300 bg-white text-stone-800 px-3 py-2 text-sm">
                  <option value={1.125}>1.125 · major second (calm)</option>
                  <option value={1.25}>1.25 · major third (balanced)</option>
                  <option value={1.333}>1.333 · perfect fourth (high contrast)</option>
                </select>
              </div>
              <fieldset>
                <legend className="text-sm font-semibold text-stone-800 mb-2">Mode</legend>
                <div className="flex gap-2">
                  {[['Light', false], ['Dark', true]].map(([n, d]) => (
                    <button key={String(n)} type="button" aria-pressed={dark === d} onClick={() => setDark(d as boolean)}
                      className={`rounded-full border px-3 py-1.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-orange-200 ${dark === d ? 'border-stone-900 text-stone-900' : 'border-stone-300 text-stone-600 hover:border-stone-500'}`}>{n as string}</button>
                  ))}
                </div>
              </fieldset>
              <div className="border-t border-stone-200 pt-4">
                <div className={label}>Semantic tokens, resolved</div>
                <dl className="mt-2 space-y-1 text-xs font-mono">
                  {Object.entries(sem).map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between gap-3"><dt className="text-stone-600 truncate">{k}</dt><dd className="flex items-center gap-2 text-stone-800"><span className="w-3.5 h-3.5 rounded-sm border border-stone-300" style={{ background: v }} aria-hidden="true" />{v}</dd></div>
                  ))}
                </dl>
              </div>
            </div>

            <div>
              <div style={{ ...vars, background: 'var(--ds-surface)', color: 'var(--ds-text)', borderRadius: 'calc(var(--ds-radius) + 4px)', border: '1px solid var(--ds-border)', padding: sp(3), fontFamily: '"IBM Plex Sans", system-ui, sans-serif' }} aria-label="Preview from tokens" role="group">
                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ds-muted)' }}>Cafeteria app · today</div>
                <div style={{ fontSize: sz(3), fontWeight: 700, lineHeight: 1.15, margin: `${sp(1)}px 0 ${sp(1)}px` }}>Dish of the day</div>
                <p style={{ fontSize: sz(0), lineHeight: 1.5, color: 'var(--ds-muted)', margin: `0 0 ${sp(2)}px` }}>Lentil curry with rice. Vegan, €4.20.</p>
                <div style={{ background: 'var(--ds-subtle)', borderRadius: 'var(--ds-radius)', padding: sp(2), marginBottom: sp(2), fontSize: sz(-1) }}>Note: open today until 2 p.m.</div>
                <label style={{ display: 'block', fontSize: sz(-1), fontWeight: 600, marginBottom: sp(1) / 2 }} htmlFor="ds-prev-in">Comment</label>
                <input id="ds-prev-in" placeholder="e.g. without coriander" style={{ width: '100%', boxSizing: 'border-box', padding: `${sp(1)}px ${sp(1.5)}px`, border: '1px solid var(--ds-border)', borderRadius: 'var(--ds-radius)', background: 'var(--ds-surface)', color: 'var(--ds-text)', fontSize: sz(0), marginBottom: sp(2) }} />
                <div style={{ display: 'flex', gap: sp(1), flexWrap: 'wrap' }}>
                  <button type="button" style={{ background: 'var(--ds-action)', color: 'var(--ds-on-action)', border: 0, borderRadius: 'var(--ds-radius)', padding: `${sp(1.25)}px ${sp(2.5)}px`, minHeight: 44, fontWeight: 600, fontSize: sz(0) }}>Order</button>
                  <button type="button" style={{ background: 'transparent', color: 'var(--ds-action)', border: '2px solid var(--ds-action)', borderRadius: 'var(--ds-radius)', padding: `${sp(1.25)}px ${sp(2.5)}px`, minHeight: 44, fontWeight: 600, fontSize: sz(0) }}>Save</button>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm" role="status">
                <div className={`rounded border p-3 ${onAction >= 4.5 ? 'border-stone-200 bg-white' : 'border-red-300 bg-red-50'}`}>
                  <div className="font-semibold text-stone-800">Text on button</div>
                  <div className="font-mono text-stone-700">{fmt(onAction)} : 1 · {onAction >= 4.5 ? '✓ AA met' : '✕ unter 4,5 : 1'}</div>
                </div>
                <div className={`rounded border p-3 ${actionOnSurface >= 3 ? 'border-stone-200 bg-white' : 'border-red-300 bg-red-50'}`}>
                  <div className="font-semibold text-stone-800">Border “Save” on surface</div>
                  <div className="font-mono text-stone-700">{fmt(actionOnSurface)} : 1 · {actionOnSurface >= 3 ? '✓ 3 : 1 met' : '✕ unter 3 : 1'}</div>
                </div>
              </div>
              <p className="text-xs text-stone-500 mt-3">Tip: choose orange in light mode. The palette is pretty, but white text on it does not reach 4.5 : 1. A design system checks something like this once centrally instead of anew in every project.</p>
            </div>
          </div>
        </div>

        {/* Zuordnungsübung */}
        <div className="mt-10 bg-white border border-stone-200 rounded-lg p-6 md:p-8">
          <div className={label}>Exercise · assign token levels</div>
          <h4 className="text-xl font-bold text-stone-900 mt-2 mb-4">Primitive, semantic or component-specific?</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {MATCH.map((m) => {
              const a = answers[m.token] || '';
              const ok = checked && a === m.level, bad = checked && a !== m.level;
              return (
                <div key={m.token} className={`rounded border p-3 ${ok ? 'border-emerald-100 bg-emerald-50' : bad ? 'border-red-300 bg-red-50' : 'border-stone-200 bg-white'}`}>
                  <label htmlFor={`ds-m-${m.token}`} className="font-mono text-sm text-stone-900 block mb-2">{m.token}</label>
                  <select id={`ds-m-${m.token}`} value={a} onChange={(e) => { setAnswers({ ...answers, [m.token]: e.target.value as Level }); setChecked(false); }} className="w-full rounded border border-stone-300 bg-white text-stone-800 px-2 py-1.5 text-sm">
                    <option value="">– please choose –</option>
                    {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                  {checked && <p className={`text-xs mt-2 ${ok ? 'text-emerald-700' : 'text-red-700'}`}>{ok ? '✓ ' : `✕ correct: ${m.level}. `}{m.why}</p>}
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-4 mt-5">
            <button type="button" onClick={() => setChecked(true)} className="rounded-full bg-orange-600 text-white px-5 py-2.5 text-sm font-semibold hover:bg-orange-700 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-orange-200">Check assignment</button>
            <button type="button" onClick={() => { setAnswers({}); setChecked(false); }} className="rounded-full border border-stone-300 text-stone-700 px-5 py-2.5 text-sm font-semibold hover:border-stone-500">Reset</button>
            {checked && <p role="status" className="text-sm font-semibold text-stone-800">{right} of {MATCH.length} correct{right === MATCH.length ? '. You are thinking in levels.' : '.'}</p>}
          </div>
        </div>
      </section>

      {/* 3 · Componentn */}
      <section aria-labelledby="ds-comp">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-6 pt-8 border-t border-stone-200">
          <h3 id="ds-comp" className={h3}>Components: variants, states, API</h3>
          <span className="text-sm font-mono text-stone-400">Atomic Design</span>
        </div>
        <p className="text-stone-600 max-w-3xl mb-6">In <em>Atomic Design</em> (2016), Brad Frost describes how interfaces grow from small parts: <strong className="text-stone-800">atoms</strong> (label, button), <strong className="text-stone-800">molecules</strong> (search field made of label, input and button), <strong className="text-stone-800">organisms</strong> (header), <strong className="text-stone-800">templates</strong> (page layout) and <strong className="text-stone-800">pages</strong> (with real content). Each component is a contract made up of three parts:</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            ['Variants', 'Same function, different weighting: primary, secondary, ghost, destructive. And sizes: sm, md, lg.'],
            ['States', 'How does the component react? Default, hover, focus, pressed, disabled, loading, error. All states belong in the documentation.'],
            ['API (Props)', 'The interface for developers, such as variant, size, disabled, loading, icon. Good APIs are small and hard to use incorrectly.'],
          ].map(([t, d]) => <div key={t} className={card}><h4 className="text-lg font-bold text-stone-900 mb-2">{t}</h4><p className="text-stone-600 text-sm leading-relaxed">{d}</p></div>)}
        </div>

        <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 md:p-8">
          <div className={label}>Try it out · state explorer</div>
          <h4 className="text-xl font-bold text-stone-900 mt-2 mb-4">One button, six states</h4>
          <div className="flex flex-wrap gap-2 mb-3" role="group" aria-label="Choose state">
            {STATES.map((s) => (
              <button key={s.id} type="button" aria-pressed={state === s.id} onClick={() => setState(s.id)}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-orange-200 ${state === s.id ? 'border-stone-900 text-stone-900 bg-white' : 'border-stone-300 text-stone-600 hover:border-stone-500'}`}>{s.label}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Choose variant">
            {(['primary', 'secondary'] as const).map((v) => (
              <button key={v} type="button" aria-pressed={variant === v} onClick={() => setVariant(v)}
                className={`rounded-full border px-3 py-1.5 text-xs font-mono focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-orange-200 ${variant === v ? 'border-stone-900 text-stone-900 bg-white' : 'border-stone-300 text-stone-600 hover:border-stone-500'}`}>variant="{v}"</button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="rounded-lg border border-stone-200 p-10 flex items-center justify-center" style={{ background: '#FFFFFF' }}>
              <span style={btnStyle} aria-hidden="true">
                {state === 'loading' && <span style={{ width: 16, height: 16, borderRadius: '50%', border: `2px solid ${variant === 'primary' ? 'rgba(255,255,255,.4)' : 'rgba(100,55,140,.3)'}`, borderTopColor: variant === 'primary' ? '#FFFFFF' : '#64378C', display: 'inline-block' }} />}
                {state === 'loading' ? 'Sending …' : 'Send order'}
              </span>
            </div>
            <div>
              <p className="text-sm text-stone-700 leading-relaxed" role="status">{st.note}</p>
              <pre className="mt-3 text-xs font-mono text-stone-800 bg-white border border-stone-200 rounded p-3 overflow-x-auto">{`<Button variant="${variant}"${state === 'disabled' ? ' disabled' : ''}${state === 'loading' ? ' loading' : ''}>
  ${state === 'loading' ? 'Sending …' : 'Send order'}
</Button>`}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* 4 · Governance */}
      <section aria-labelledby="ds-gov">
        <h3 id="ds-gov" className={`${h3} mb-6 pt-8 border-t border-stone-200`}>Governance, versioning, accessibility</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className={card}>
            <h4 className="text-lg font-bold text-stone-900 mb-2">Who decides?</h4>
            <p className="text-stone-600 text-sm leading-relaxed">A core team maintains the system, the product teams use it and contribute. A contribution typically runs like this: report a need, propose a solution, review it in the team, build and test, document, publish. The GOV.UK Design System has made its criteria public since 2018: a new pattern must demonstrably be needed, tested with users and accessible.</p>
          </div>
          <div className={card}>
            <h4 className="text-lg font-bold text-stone-900 mb-2">Versioning with SemVer</h4>
            <ul className="text-stone-600 text-sm leading-relaxed space-y-1.5">
              <li><span className="font-mono text-stone-800">3.0.0</span> Major: breaks existing usage, such as a renamed token. With a migration guide.</li>
              <li><span className="font-mono text-stone-800">2.4.0</span> Minor: new component or variant, backwards compatible.</li>
              <li><span className="font-mono text-stone-800">2.3.1</span> Patch: bug fix, such as a focus ring that is too weak.</li>
              <li>Outdated items are first marked as <em>deprecated</em> and removed one version later.</li>
            </ul>
          </div>
          <div className={card}>
            <h4 className="text-lg font-bold text-stone-900 mb-2">Accessibility built in</h4>
            <p className="text-stone-600 text-sm leading-relaxed">Contrasts, focus order, keyboard operation, target sizes and ARIA patterns are solved once in the component and then apply everywhere. This does not replace testing in the product but prevents the most common errors. The yardstick is WCAG 2.2 AA and, for the EU market, EN 301 549.</p>
          </div>
          <div className={card}>
            <h4 className="text-lg font-bold text-stone-900 mb-2">Measuring success</h4>
            <p className="text-stone-600 text-sm leading-relaxed">How many products use which version? How often are components overridden locally? How long does it take for a change to arrive everywhere? Frequent local deviations are a signal that the system is missing something.</p>
          </div>
        </div>
      </section>

      {/* 5 · Beispiele */}
      <section aria-labelledby="ds-examples">
        <h3 id="ds-examples" className={`${h3} mb-2 pt-8 border-t border-stone-200`}>Four systems compared</h3>
        <p className="text-stone-600 max-w-3xl mb-6">All four are publicly documented. Compare what they are built for: an operating system needs different rules than a government form.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SYSTEMS.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="bg-white border border-stone-200 rounded-lg p-6 hover:border-stone-400 transition-colors focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-orange-200 block">
              <div className="flex items-baseline justify-between gap-3"><h4 className="text-lg font-bold text-stone-900">{s.name}</h4><span className="text-xs text-stone-500">{s.by}</span></div>
              <p className={`${label} mt-1 mb-3`}>{s.focus}</p>
              <p className="text-stone-600 text-sm leading-relaxed">{s.note}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-orange-600">Go to documentation <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </section>

      {/* 6 · Fallbeispiel */}
      <section aria-labelledby="ds-case">
        <h3 id="ds-case" className={`${h3} mb-2 pt-8 border-t border-stone-200`}>Case study: the design system of these learning apps</h3>
        <p className="text-stone-600 max-w-3xl mb-6">All learning apps share a small system that was originally created for TypoLab. It is deliberately lean: a few colours with fixed roles, one typeface, one spacing scale, recurring components.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={card}>
            <div className={label}>Colours</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
              {[['#64378C', 'Brand'], ['#9254D1', 'Brand, dark mode'], ['#16A34A', 'Success'], ['#DC2626', 'Error'], ['#D97706', 'Warning'], ['#2563EB', 'Info']].map(([c, n]) => (
                <div key={c}><div className="h-12 rounded border border-stone-200" style={{ background: c }} /><div className="text-xs mt-1 text-stone-800 font-semibold">{n}</div><div className="text-xs font-mono text-stone-500">{c}</div></div>
              ))}
            </div>
            <p className="text-xs text-stone-500 mt-3">Neutral tones from #FAFAFA to #171717 in ten steps complement the palette. Status is never shown by colour alone but always with a symbol and text.</p>
          </div>
          <div className={card}>
            <div className={label}>Type and spacing</div>
            <p className="text-sm text-stone-700 mt-3">IBM Plex Sans (SIL Open Font License) in all apps: Regular 400 for body text, Medium 500 and Bold 700 for headings and emphasis.</p>
            <ul className="mt-3 text-sm text-stone-700 space-y-1">
              <li className="flex justify-between"><span>Heading 1</span><span className="font-mono text-stone-500">36 px</span></li>
              <li className="flex justify-between"><span>Heading 2</span><span className="font-mono text-stone-500">28 px</span></li>
              <li className="flex justify-between"><span>Heading 3</span><span className="font-mono text-stone-500">22 px</span></li>
              <li className="flex justify-between"><span>Body text</span><span className="font-mono text-stone-500">16 px</span></li>
            </ul>
            <p className="text-sm text-stone-700 mt-3">Spacing in multiples of 4 px: 4, 8, 12, 16, 24, 32, 48, 64.</p>
            <div className="flex items-end gap-1.5 mt-3" aria-hidden="true">{[4, 8, 12, 16, 24, 32, 48, 64].map((n) => <span key={n} className="bg-orange-200 rounded-sm" style={{ width: 14, height: n }} />)}</div>
          </div>
          <div className={card}>
            <div className={label}>Buttons</div>
            <p className="text-sm text-stone-700 mt-3">Variants primary, secondary, outline, ghost and destructive in three sizes (36, 40, 44 px). Target size at least 24 × 24 px (WCAG 2.2, level AA), better 44 × 44 px.</p>
          </div>
          <div className={card}>
            <div className={label}>Status messages</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="rounded border border-emerald-100 bg-emerald-50 px-3 py-2 text-emerald-900">✓ Success: the task was solved correctly.</li>
              <li className="rounded border border-blue-100 bg-blue-100 px-3 py-2 text-blue-800">i Note: more on this in the glossary.</li>
              <li className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-stone-800">! Caution: value outside the recommended range.</li>
              <li className="rounded border border-red-300 bg-red-50 px-3 py-2 text-red-900">✕ Error: the input could not be processed.</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="ds-merke" className="bg-orange-50 border border-orange-200 rounded-lg p-6 md:p-8">
        <h3 id="ds-merke" className="text-lg font-bold text-stone-900 mb-3">Key points</h3>
        <ul className="text-stone-700 text-sm leading-relaxed list-disc pl-5 space-y-1.5">
          <li>A design system is a product with users, a roadmap and versions, not a one-off document.</li>
          <li>Tokens in three levels: primitive, semantic, component-specific. Switching (dark mode, brand) happens at the semantic level.</li>
          <li>Every component documents variants, all states and its API.</li>
          <li>Accessibility belongs in the system, not just in the individual project.</li>
        </ul>
      </section>

      <section aria-labelledby="ds-src">
        <h3 id="ds-src" className={`${label} mb-3`}>Sources and further reading</h3>
        <ul className="text-sm space-y-1.5">
          {SOURCES.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className="text-stone-700 underline underline-offset-2 hover:text-orange-600">{t}</a></li>)}
        </ul>
      </section>

      {/* Verweis auf das vertiefende Lernmodul */}
      <aside className="rounded-xl border border-orange-200 bg-orange-50 p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Explore further · learning module 16</p>
        <p className="mt-2 text-stone-700 leading-relaxed">How to build your own design system, from foundations and tokens for light and dark through components and patterns to implementation in Figma and code, is shown in the Design Systems &amp; Styleguides module with six exercises.</p>
        <div className="mt-4 flex flex-wrap gap-3"><a href="../designsysteme/" className="inline-flex items-center gap-2 rounded-lg bg-cta px-4 py-2.5 text-sm font-semibold text-white hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Go to learning module 16 →</a></div>
      </aside>
    </div>
  );
};
