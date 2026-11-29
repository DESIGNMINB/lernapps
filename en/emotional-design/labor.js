/* Lab “Adaptive personality mixing desk”: texts and rules.
   State: 0 relaxed, 1 tense, 2 frustrated. Tone: 0 formal, 1 empathetic, 2 playful. */
export const zustaende = [
  { name: 'Relaxed', lage: 'The person is browsing without time pressure and calmly goes to the checkout.' },
  { name: 'Tense', lage: 'The page loads slowly, the person is in a hurry and wants to complete the purchase.' },
  { name: 'Frustrated', lage: 'The payment has been declined for the second time. The person is annoyed and is thinking about giving up.' }
];
export const toene = ['Formal', 'Empathetic', 'Playful'];

/* texte[state][tone] = { h: heading, m: message, b: button } */
export const texte = [
  [
    { h: 'Payment details', m: 'Please enter your payment details and confirm the order.', b: 'Submit order' },
    { h: 'Almost there', m: 'Just the payment, and your order is on its way.', b: 'Order now' },
    { h: 'Final sprint to the shopping cart!', m: 'One more click and your parcel sets off on its journey. We’re already packing the confetti.', b: 'Let’s go!' }
  ],
  [
    { h: 'Payment details', m: 'Processing may take a few seconds. Please do not reload the page.', b: 'Submit order' },
    { h: 'Just a moment', m: 'We are connecting to your bank. This takes about ten seconds; your entries remain saved.', b: 'Submit order' },
    { h: 'The hamsters are already running!', m: 'Our server is doing a few more laps in its wheel. We’ll be right back, promise!', b: 'Go, go, go!' }
  ],
  [
    { h: 'Payment declined', m: 'The transaction could not be completed. Please check your details.', b: 'Try again' },
    { h: 'Unfortunately the payment didn’t go through', m: 'Your bank declined the payment. This is not your fault. Your basket has been saved. You can choose another payment method or continue later.', b: 'Choose another payment method' },
    { h: 'Oops, the bank went on strike!', m: 'Second try, second rejection. The bank is obviously in a bad mood today. Just try again?', b: 'Roll the dice again!' }
  ]
];

/* Bands: 0–33, 34–66, 67–100 */
export const band = (v) => (v <= 33 ? 0 : v <= 66 ? 1 : 2);

/* Rules: feedback as text, without scores. typ: warn | hinweis | ok */
export const regeln = [
  { wenn: (s) => s.zustand > 66 && s.ton > 66, typ: 'warn', titel: 'Playful tone meets frustration',
    text: 'Jokes about an error the person did not cause quickly come across as cynical. Anyone who is annoyed wants to be understood and see a solution, not a punchline.' },
  { wenn: (s) => s.zustand > 66 && s.kinetik > 66, typ: 'warn', titel: 'Springy motion meets stress',
    text: 'Bouncing animations tie up attention and make the waiting time feel longer. Under stress they seem to mock the situation. Calm, short transitions are enough.' },
  { wenn: (s) => s.zustand > 33 && s.zustand <= 66 && s.kinetik > 80, typ: 'warn', titel: 'A lot of motion when in a hurry',
    text: 'Anyone in a hurry perceives long, springy animations as a delay. Motion should provide orientation here, not entertain.' },
  { wenn: (s) => s.zustand > 66 && s.ton <= 33, typ: 'hinweis', titel: 'Correct, but cold',
    text: 'The formal message is not wrong, but it shifts responsibility back (“Please check your details”) and offers no way out. An empathetic tone names the cause and an alternative.' },
  { wenn: (s) => s.zustand > 66 && s.temperatur < 25, typ: 'hinweis', titel: 'Very cool colour world in frustration',
    text: 'Cool, angular design looks factual and can seem dismissive when someone is annoyed. A somewhat warmer, rounder design signals attention without trivialising the error.' },
  { wenn: (s) => s.zustand > 66 && s.temperatur > 85 && s.ton > 66, typ: 'warn', titel: 'Everything set to party',
    text: 'Warm, round and playful all at once: the interface celebrates while the person is annoyed. The emotional message contradicts the situation.' },
  { wenn: (s) => s.zustand <= 33 && s.ton <= 33 && s.temperatur <= 33 && s.kinetik <= 20, typ: 'hinweis', titel: 'Works, but gives away joy of use',
    text: 'With relaxed users there is room for friendliness. A somewhat warmer tone and a small confirmation animation could strengthen the visceral and reflective levels.' },
  { wenn: (s) => s.zustand > 66 && s.ton > 33 && s.ton <= 66 && s.kinetik <= 50 && s.temperatur >= 25 && s.temperatur <= 85, typ: 'ok', titel: 'Coherent',
    text: 'Empathetic tone, calm motion, friendly but not celebratory colour world: the design takes the annoyance seriously and shows a way forward.' }
];
