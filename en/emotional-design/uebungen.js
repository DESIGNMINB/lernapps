/* Exercise data */

/* Circumplex: interface moments with their obvious position. v = valence, a = arousal, each -1 to 1 */
export const momente = [
  { id: 'e500', kurz: 'Error 500', text: 'Error 500 when submitting a long form', v: -0.75, a: 0.7, why: 'Unpleasant and agitating: work seems lost, the cause is unclear.' },
  { id: 'checkout', kurz: 'Checkout successful', text: 'Successful checkout with confirmation', v: 0.7, a: 0.35, why: 'Pleasant and slightly activating: relief and anticipation.' },
  { id: 'konfetti', kurz: 'Confetti', text: 'Confetti after completing the course', v: 0.8, a: 0.75, why: 'Very pleasant and activating: a moment to celebrate.' },
  { id: 'inbox', kurz: 'Empty inbox', text: 'Empty inbox with a calm illustration', v: 0.6, a: -0.6, why: 'Pleasant and calming: everything done, nothing urgent.' },
  { id: 'hang', kurz: 'Loading bar 99 %', text: 'Loading bar stops at 99 %', v: -0.55, a: 0.45, why: 'Unpleasant and increasingly tense: uncertainty whether it will continue.' },
  { id: 'timeout', kurz: 'Session expired', text: 'Session expired, entries lost', v: -0.85, a: 0.6, why: 'Very unpleasant and agitating: anger about lost time.' },
  { id: 'agb', kurz: 'Terms of use', text: 'Reading pages of terms of use', v: -0.4, a: -0.6, why: 'Slightly unpleasant and tiring: boredom, hardly any activation.' },
  { id: 'dark', kurz: 'Dark mode', text: 'In the evening the app automatically switches to dark mode', v: 0.35, a: -0.45, why: 'Slightly pleasant and calming, hardly noticed.' }
];

/* Checklist “Is this feature manipulative?”. kritisch = answer that triggers a review note */
export const checkliste = [
  { q: 'Does the feature use feelings such as fear, shame or guilt to speed up a decision?', kritisch: 'ja', hinweis: 'Feelings as leverage: check for confirmshaming, artificial urgency, guilt (DSA Art. 25).' },
  { q: 'Is declining just as easy, visible and neutrally worded as agreeing?', kritisch: 'nein', hinweis: 'Unequal options: design declining as an equal option, without shaming.' },
  { q: 'Does the feature infer feelings from face, voice or body signals?', kritisch: 'ja', hinweis: 'Emotion recognition system within the meaning of the AI Act: high risk, information obligation under Art. 50(3).' },
  { q: 'Is it used in the workplace or in an educational institution?', kritisch: 'ja', hinweis: 'In combination with emotion recognition prohibited under AI Act Art. 5(1)(f), except for medical or safety reasons.' },
  { q: 'Has it been checked whether the system works equally well for all groups (skin colour, gender, age, culture, disability)?', kritisch: 'nein', hinweis: 'Bias not checked: errors often hit those who are already disadvantaged (cf. Gender Shades).' },
  { q: 'Does the feature use moments of vulnerability such as grief, stress or loneliness for sales or retention?', kritisch: 'ja', hinweis: 'Exploiting vulnerability: ethically unjustifiable; with AI and vulnerability due to age, disability or social or economic situation possibly prohibited under AI Act Art. 5(1)(b).' },
  { q: 'Can people recognise and switch off the emotional adaptation?', kritisch: 'nein', hinweis: 'No control: make personalisation visible and switchable.' },
  { q: 'Could you openly explain to those affected how the feature works on their feelings without it losing its effect?', kritisch: 'nein', hinweis: 'Transparency test failed: what only works in secret is usually manipulation.' },
  { q: 'Does the emotional design mainly serve the users’ goals rather than metrics such as time spent or revenue alone?', kritisch: 'nein', hinweis: 'Conflict of goals: design serves metrics instead of people.' },
  { q: 'Is there a factual alternative without emotional escalation, such as a plain view or calm notifications?', kritisch: 'nein', hinweis: 'No way out: offer a calm, factual variant.' }
];
