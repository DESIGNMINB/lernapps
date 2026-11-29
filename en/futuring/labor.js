/* Lab data. Scenarios are assembled from prepared text building blocks, no AI. */

export const slots = [
  ['tech', 'Technology'],
  ['trend', 'Megatrend'],
  ['ort', 'Area of life']
];

export const tokens = [
  /* Technologies: kegel = assessment in the futures cone for 2040 */
  { id: 'ki-begleiter', typ: 'tech', label: 'AI companion', kegel: 'plausible',
    alltag: 'An AI companion on smartphone and speaker knows people’s habits, holds conversations and reminds them of appointments and medication.',
    frage: 'To whom is the AI companion committed: the person who talks to it, or the company that operates it?' },
  { id: 'bci', typ: 'tech', label: 'Brain-computer interface', kegel: 'possible',
    alltag: 'A light headband reads brain signals, controls devices hands-free and detects fatigue and concentration.',
    frage: 'Who owns brain data, and who may infer thoughts and feelings from it?' },
  { id: 'emotion', typ: 'tech', label: 'Emotion recognition', kegel: 'plausible',
    alltag: 'Cameras and wearables estimate feelings from voice, facial expression and pulse and adapt content, music and prices to them.',
    frage: 'How reliable is the recognition, and what happens when it is wrong?' },
  { id: 'zwilling', typ: 'tech', label: 'Digital twin', kegel: 'probable',
    alltag: 'For every person there is a digital twin made of health, movement and purchasing data that plays through decisions in advance.',
    frage: 'Who may query the twin, and may it make decisions without the person?' },
  { id: 'ar', typ: 'tech', label: 'AR glasses', kegel: 'probable',
    alltag: 'Light AR glasses overlay information on the visible world: names, ratings, routes and advertising.',
    frage: 'Who decides what is overlaid on reality, and what is hidden in the process?' },
  /* Megatrends */
  { id: 'alterung', typ: 'trend', label: 'Ageing society',
    welt: 'More than one in four people is over 65, and there is a shortage of skilled care workers everywhere.',
    spannung: 'Those who can afford technology and care live independently for longer. Others remain dependent on overstretched services.',
    frage: 'Does technology replace human attention, or does it create time for it?' },
  { id: 'klima', typ: 'trend', label: 'Climate adaptation',
    welt: 'Heatwave summers and heavy rain are part of everyday life, energy and water are scarce and expensive.',
    spannung: 'The technology itself needs electricity and raw materials. Those who live in poorly insulated flats bear the consequences of the heat first.',
    frage: 'Does the technology help with adaptation, or does its energy demand make the problem worse?' },
  { id: 'daten', typ: 'trend', label: 'Data economy',
    welt: 'Almost every action generates data that is traded, linked and evaluated.',
    spannung: 'Those who share a lot of data get cheaper tariffs. Those who do not want to or cannot pay more.',
    frage: 'Is privacy a right for all or a luxury for a few?' },
  { id: 'arbeit', typ: 'trend', label: 'Platform work',
    welt: 'Many people work on a project basis via platforms. Algorithms distribute jobs and rate performance.',
    spannung: 'Flexibility for some means insecurity for others. Ratings decide the next income.',
    frage: 'Who controls the algorithms that decide about work?' },
  { id: 'einsamkeit', typ: 'trend', label: 'Isolation',
    welt: 'More and more people live alone, loneliness is regarded as a serious health risk.',
    spannung: 'Technical company is always available. Human encounters become rarer and more valuable.',
    frage: 'Does the technology relieve loneliness, or does it make it easier to stay alone?' },
  /* Areas of life */
  { id: 'wohnen', typ: 'ort', label: 'Living',
    szene: (t) => `For Mira (34), every day in her flat begins with ${t}. What started as practical help now has a say in when she gets up, what she eats and whom she meets.`,
    frage: 'Does one’s own home remain a place where nobody is watching?' },
  { id: 'lernen', typ: 'ort', label: 'Learning',
    szene: (t) => `Jonas (21) studies media informatics. In lectures and at home he is accompanied by ${t}. Study plans, group work and exams are geared to it.`,
    frage: 'Who sees the data about learning, and can it later be used against the students?' },
  { id: 'gesundheit', typ: 'ort', label: 'Health and care',
    szene: (t) => `Mr Okafor (81) is cared for at home. ${t[0].toUpperCase() + t.slice(1)} supplements the few visits from the care service; his daughter in Hamburg receives a report every evening.`,
    frage: 'Who decides about care: the person cared for, the relatives or the system?' },
  { id: 'mobilitaet', typ: 'ort', label: 'Mobility',
    szene: (t) => `Lea (27) commutes by bus and train every day. ${t[0].toUpperCase() + t.slice(1)} accompanies her on every journey, from the ticket to the choice of seat.`,
    frage: 'Will public space remain equally accessible to all?' }
];
/* Articles for the scene (the English version needs no case forms; the three maps are kept for the app logic) */
export const techArtikel = { 'ki-begleiter': 'her AI companion', bci: 'a brain-computer interface', emotion: 'emotion recognition', zwilling: 'a digital twin', ar: 'a pair of AR glasses' };
export const techDativ = { 'ki-begleiter': 'her AI companion', bci: 'a brain-computer interface', emotion: 'emotion recognition', zwilling: 'her digital twin', ar: 'her AR glasses' };
export const techArtikelM = { 'ki-begleiter': 'his AI companion', bci: 'a brain-computer interface', emotion: 'emotion recognition', zwilling: 'his digital twin', ar: 'a pair of AR glasses' };

/* Building blocks of the diegetic prototype. Levels 0–4, each [preview text, note]. warnAb: from which level a warning is given */
export const bloecke = [
  { id: 'notification', name: 'Notification', skala: ['Discreet', 'Intrusive'], warnAb: 3,
    stufen: [
      'No notices, information only on request',
      'Quiet notice in the overview',
      'One message per day',
      'Message with sound every hour: “You haven’t done anything yet today.”',
      'Full-screen notice with vibration and countdown, only closes after 10 seconds'
    ],
    muster: 'Nagging and false urgency',
    fiktiv: 'Guideline 2040, § 4 Attention protection: a system may only interrupt a person as often as they have specified in advance.',
    real: 'Today: “nagging” pattern according to Brignull (deceptive.design). DSA Art. 25(3) names repeated requests about a decision already made as an example. WCAG 2.2.4 Interruptions (AAA): interruptions must be able to be postponed or suppressed.',
    zuDezent: 'Too discreet can also do harm: if the system concerns health or safety, important warnings must not get lost.' },
  { id: 'cta', name: 'Decision', skala: ['Neutral', 'Shaming'], warnAb: 3,
    stufen: [
      'Two equally designed buttons: “Accept” and “Decline”',
      '“Accept” highlighted, “Decline” clearly visible',
      '“Accept” large, “Decline” as a small grey text link',
      'Declining now reads: “No, I don’t care about my health”',
      'There is no decline, only “Remind me later”. The avatar looks sad.'
    ],
    muster: 'Confirmshaming and unequally weighted choice',
    fiktiv: 'Guideline 2040, § 7 Equal choice: consent and refusal must be equally visible, equally easy to reach and phrased without judgement.',
    real: 'Today: “confirmshaming” pattern according to Brignull. DSA Art. 25(3) names giving more prominence to certain choices as an example. For consent, GDPR Art. 7 applies.' },
  { id: 'consent', name: 'Data sharing', skala: ['Asked individually', 'Preselected'], warnAb: 3,
    stufen: [
      'Each type of data is explained and asked for individually',
      'Sharing in groups, all boxes empty',
      'Short text, details only behind “Learn more”',
      'All boxes are preselected',
      'Sharing applies automatically, objection only via a form deep in the settings'
    ],
    muster: 'Preselection and obstruction',
    fiktiv: 'Guideline 2040, § 2 Data rest: data from body, brain and feelings is only collected if the person has switched this on individually for each purpose.',
    real: 'Today: GDPR Art. 7 and recital 32: pre-ticked boxes do not constitute consent, and withdrawing must be as easy as giving it. Art. 9 gives health data special protection.' },
  { id: 'feed', name: 'Recommendations', skala: ['Chronological', 'Endlessly personalised'], warnAb: 3,
    stufen: [
      'Chronological list that ends after the new entries',
      'Personalised, with an explanation “Why am I seeing this?”',
      'Personalised, without explanation',
      'Endless feed, the next video starts automatically',
      'Endless feed that reacts to detected sadness with purchase offers'
    ],
    muster: 'Attention trap (infinite scroll, autoplay) and exploiting feelings',
    fiktiv: 'Guideline 2040, § 9 Mood neutrality: detected feelings must not be used for advertising, prices or time spent.',
    real: 'Today: DSA Art. 27 requires platforms to explain the main parameters of their recommender systems. AI Act Art. 5 prohibits AI that deliberately manipulates or exploits vulnerabilities and thereby causes significant harm. Emotion recognition in the workplace and in educational institutions is prohibited under Art. 5(1)(f) with few exceptions.' },
  { id: 'score', name: 'Rating', skala: ['Private', 'Publicly comparative'], warnAb: 3,
    stufen: [
      'No rating',
      'Own progress, only visible to the person',
      'Comparison with one’s own previous month',
      'Ranking among friends',
      'Public score that decides about prices and access to services'
    ],
    muster: 'Social pressure and social scoring',
    fiktiv: 'Guideline 2040, § 11 No score for people: ratings of behaviour must not decide about access to housing, education, health or mobility.',
    real: 'Today: AI Act Art. 5(1)(c) prohibits social scoring that leads to unjustified or disproportionate detrimental treatment. GDPR Art. 22 limits solely automated decisions.' }
];
