/* Exercise data */

export const kegelZonen = [
  ['projected', 'Projected'],
  ['probable', 'Probable'],
  ['plausible', 'Plausible'],
  ['possible', 'Possible'],
  ['preposterous', 'Preposterous']
];
/* [scenario, area, explanation] */
export const kegelFaelle = [
  ['2030: The next smartphone generation has a slightly better battery and a few new AI functions.', 'projected', 'A simple extrapolation of what happens every year.'],
  ['2035: Most universities use AI tutorials that adapt exercises to the learner’s level.', 'probable', 'Today’s pilot projects and investments make this development probable.'],
  ['2038: The flat automatically reports to the landlord when it is aired too rarely, and the service charges go up.', 'plausible', 'Technically feasible today and legally conceivable, but not the probable path.'],
  ['2040: Anyone who watches advertising in their AR glasses travels free on public transport.', 'plausible', 'It fits today’s business models of attention, but it is not foreseeable.'],
  ['2032: A law prohibits apps from sending push notifications to minors after 10 pm.', 'plausible', 'Easily imaginable with today’s knowledge; the political decision is open.'],
  ['2045: A headband reliably translates thoughts into text, entirely without surgery.', 'possible', 'This would require scientific breakthroughs that are still missing today.'],
  ['2048: Houses repair their own cracks with built-in living bacteria.', 'possible', 'Self-healing concrete is being researched; widespread use would be a breakthrough.'],
  ['2050: Students travel to lectures by teleportation.', 'preposterous', 'Impossible according to today’s knowledge. Voros still records such ideas because the limit of the conceivable shifts.']
];

export const signalArten = [['signal', 'Weak signal'], ['trend', 'Trend'], ['megatrend', 'Megatrend'], ['wildcard', 'Wild card']];
export const steepleOptionen = [['S', 'Social'], ['T', 'Technological'], ['Ec', 'Economic'], ['En', 'Environmental'], ['P', 'Political'], ['L', 'Legal'], ['Et', 'Ethical']];
/* [observation, type, [permitted STEEPLE areas], explanation] */
export const signalFaelle = [
  ['A small group of students arrange phone-free evenings and share tips in a forum.', 'signal', ['S'], 'An early, fuzzy hint from a small group: typical of a weak signal.'],
  ['The proportion of older people in the population has been rising for decades.', 'megatrend', ['S', 'Ec'], 'Long-term, global and well documented: a megatrend.'],
  ['More and more companies are using generative AI in customer service.', 'trend', ['T', 'Ec'], 'Many signals have condensed, the development is measurable: a trend.'],
  ['A solar storm paralyses satellites and navigation worldwide for days.', 'wildcard', ['En', 'T'], 'Improbable, but with enormous impact: a wild card.'],
  ['A start-up is testing headphones that measure concentration and report it to the employer.', 'signal', ['Et', 'T', 'L'], 'A single product in trial, ethically and legally delicate: a weak signal.'],
  ['The EU obliges large platforms to explain their recommender systems.', 'trend', ['L', 'P'], 'Regulation of digital platforms has been increasing for years: a trend.'],
  ['Data centres consume a growing share of electricity.', 'trend', ['En', 'Ec', 'T'], 'Measurable and lasting: a trend with environmental consequences.'],
  ['Average temperatures are rising worldwide.', 'megatrend', ['En'], 'Climate change shapes decades and affects all areas: a megatrend.']
];

/* Manifesto */
export const prinzipien = [
  'I first ask whether something should be built, and only then how.',
  'I think in several futures, not only in the probable one.',
  'I look for signals in all STEEPLE areas, not only in technology.',
  'I ask whose future I am designing and whose voices are missing.',
  'I make consequences visible, including the consequences of consequences.',
  'I design choices as equal and without shaming.',
  'I only ask for data when it is necessary, and separately for each purpose.',
  'I only interrupt people when they want me to.',
  'I do not exploit feelings to sell or to bind.',
  'I label fiction as fiction and AI-generated content as AI-generated.'
];
