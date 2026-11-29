/* Glossary, quiz, literature */

export const terms = [
  ['Emotion', 'Short emotional reaction related to an occasion, such as anger about a declined payment.'],
  ['Mood', 'Longer-lasting emotional state, often without a clear trigger.'],
  ['Affect', 'Umbrella term for all emotional states.'],
  ['Basic emotions', 'A few emotions that, according to Ekman, are recognisable across cultures: joy, sadness, anger, fear, surprise, disgust, later supplemented by contempt.'],
  ['Categorical model', 'Model that divides feelings into distinct classes, such as the basic emotions according to Ekman.'],
  ['Dimensional model', 'Model that locates feelings in a space of dimensions, such as valence and arousal.'],
  ['Circumplex model', 'Dimensional model by James A. Russell (1980): feelings lie in a circle in a space of valence and arousal.'],
  ['Valence', 'How pleasant or unpleasant something feels. Horizontal axis in the circumplex model.'],
  ['Arousal', 'Degree of activation or excitement, from calm to agitated. Vertical axis in the circumplex model.'],
  ['Emotional design', 'Design that deliberately takes feelings during use into account. Known through Don Norman’s book of the same name (2004).'],
  ['Visceral level', 'Level according to Norman: first, unconscious impression through form, colour and sound.'],
  ['Behavioural level', 'Level according to Norman: experience during use, i.e. function, understandability and control.'],
  ['Reflective level', 'Level according to Norman: conscious reflection on meaning, self-image and memory.'],
  ['Aesthetic-usability effect', 'Beautifully designed interfaces are perceived as easier to use (Kurosu and Kashimura 1995).'],
  ['Joy of use', 'Pleasure in use that goes beyond mere usability.'],
  ['Pragmatic quality', 'According to Hassenzahl: how well a product helps to achieve goals efficiently and understandably.'],
  ['Hedonic quality', 'According to Hassenzahl: how stimulating a product is and how well you can identify with it.'],
  ['UEQ', 'User Experience Questionnaire (Laugwitz, Held and Schrepp 2008) with pragmatic and hedonic scales.'],
  ['Microinteraction', 'Small, self-contained moment of a product with exactly one task. According to Saffer (2013) made up of trigger, rules, feedback as well as loops and modes.'],
  ['Visual semantics', 'Meaning carried by form, colour and motion before a word is read.'],
  ['Tone of voice', 'How a product speaks. According to NN/g with the dimensions humour, formality, respect and enthusiasm.'],
  ['Affective computing', 'Field of research according to Rosalind Picard (1997): computers that recognise, express or take feelings into account.'],
  ['FACS', 'Facial Action Coding System by Ekman and Friesen (1978, revised 2002) for describing facial movements.'],
  ['Action unit', 'Single facial muscle movement described in FACS, such as AU 12 (raising the corners of the mouth).'],
  ['Sentiment analysis', 'Automatic classification of texts by polarity (positive, neutral, negative), sometimes by individual emotions.'],
  ['EDA', 'Electrodermal activity, formerly galvanic skin response (GSR): conductance of the skin as an indication of activation.'],
  ['HRV', 'Heart rate variability: fluctuation in the intervals between heartbeats. Low HRV can indicate stress.'],
  ['Multimodal fusion', 'Combining several channels such as face, text and pulse, early at the level of features or late at the level of estimates.'],
  ['Emotion recognition system', 'According to AI Act Art. 3(39): an AI system that identifies or infers emotions or intentions on the basis of biometric data.'],
  ['Dark pattern', 'Design trick that pushes people into decisions against their intention. Term coined by Harry Brignull (2010), today also deceptive pattern.'],
  ['Confirmshaming', 'Dark pattern that attaches shaming wording to declining.'],
  ['Artificial urgency', 'Dark pattern that uses invented time pressure or invented scarcity to create the fear of missing out.'],
  ['Algorithmic bias', 'Systematically unequal errors of a system for different groups, often due to unbalanced training data.'],
  ['Gender Shades', 'Study by Buolamwini and Gebru (2018) on unequal error rates of commercial facial analysis by gender and skin colour.'],
  ['AI Act', 'EU regulation on artificial intelligence (2024/1689). Art. 5(1)(f) prohibits emotion recognition in the workplace and in educational institutions.'],
  ['Digital Services Act', 'EU regulation on digital services (2022/2065). Art. 25 prohibits manipulative design of online platforms.']
];

/* [question, answers, index correct, explanation] */
export const quiz = [
  ['Which two dimensions span Russell’s circumplex model?', ['Joy and sadness', 'Valence and arousal', 'Attention and memory'], 1, 'Valence (pleasant to unpleasant) and arousal (calm to activated).'],
  ['Where does “contentment” lie in the circumplex?', ['Pleasant and calm', 'Pleasant and activated', 'Unpleasant and calm'], 0, 'Bottom right. Excitement lies top right.'],
  ['What did Barrett et al. (2019) show?', ['Facial expressions are unambiguous worldwide', 'Facial movements are not a reliable indication of feelings', 'Emotions can only be measured with EEG'], 1, 'The same facial expression can mean different things depending on situation, person and culture.'],
  ['Which level according to Norman concerns the first impression?', ['Visceral', 'Behavioural', 'Reflective'], 0, 'The visceral level is fast and unconscious: form, colour, sound.'],
  ['An app shows your learning streak and a milestone you can share. Which level does this mainly address?', ['Visceral', 'Behavioural', 'Reflective'], 2, 'Self-image and meaning belong to the reflective level.'],
  ['What does hedonic quality describe according to Hassenzahl?', ['How efficiently goals are achieved', 'How stimulating a product is and how much it creates identification', 'How fast a page loads'], 1, 'Pragmatic is achieving goals, hedonic is stimulation and identification.'],
  ['Which four parts does a microinteraction have according to Saffer?', ['Trigger, rules, feedback, loops and modes', 'Colour, form, motion, sound', 'Analysis, design, test, launch'], 0, 'Saffer, “Microinteractions” (2013).'],
  ['Which error message is best?', ['“Wrong input!”', '“Error 422”', '“The postcode has five digits, for example 76133.”'], 2, 'It says how to do it right, without reproach.'],
  ['What does electrodermal activity (EDA) measure?', ['Whether a feeling is pleasant', 'Activation via the conductance of the skin', 'The muscle movement in the face'], 1, 'EDA shows activation, but not valence.'],
  ['Why do systems combine several sensors?', ['Because each channel on its own is ambiguous', 'Because it is required by law', 'Because a single sensor provides no data'], 0, 'Fusion can stabilise estimates, but also collects more data.'],
  ['What did Buolamwini and Gebru find in “Gender Shades” (2018)?', ['All systems were equally accurate', 'Error rates of up to 34.7 % for women with dark skin, at most 0.8 % for men with light skin', 'Facial analysis only works in daylight'], 1, 'The errors were very unequally distributed.'],
  ['A university wants to recognise “nervousness” by camera in online exams. What applies under the AI Act?', ['Allowed if the students consent', 'Prohibited under Art. 5(1)(f)', 'Only prohibited in Germany'], 1, 'Emotion recognition in educational institutions has been prohibited since 2 February 2025, except for medical or safety reasons.'],
  ['Does pure sentiment analysis of texts count as an “emotion recognition system” within the meaning of the AI Act?', ['Yes, always', 'As a rule no, because no biometric data is processed', 'Only for English texts'], 1, 'Art. 3(39) is linked to biometric data. Other rules such as the GDPR and the DSA still apply.'],
  ['“No thanks, I’d rather pay more.” Which pattern is this?', ['Confirmshaming', 'Microinteraction', 'Progressive disclosure'], 0, 'Declining is associated with shame.']
];

/* Literature: [authorship, title, publisher/place, year, note, URL] */
export const literature = [
  ['Ekman, P.; Friesen, W. V.', 'Constants across cultures in the face and emotion', 'Journal of Personality and Social Psychology 17(2)', '1971', 'Cross-cultural study of facial expressions', ''],
  ['Ekman, P.', 'An argument for basic emotions', 'Cognition and Emotion 6(3–4)', '1992', 'Basic emotions', ''],
  ['Ekman, P.; Friesen, W. V.', 'Facial Action Coding System', 'Consulting Psychologists Press; revised with Hager 2002', '1978', 'FACS and action units', ''],
  ['Russell, J. A.', 'A circumplex model of affect', 'Journal of Personality and Social Psychology 39(6)', '1980', 'Valence and arousal', ''],
  ['Barrett, L. F.; Adolphs, R.; Marsella, S.; Martinez, A. M.; Pollak, S. D.', 'Emotional Expressions Reconsidered: Challenges to Inferring Emotion From Human Facial Movements', 'Psychological Science in the Public Interest 20(1), doi:10.1177/1529100619832930', '2019', 'Critique of inferring feelings from facial expressions', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6640856/'],
  ['Norman, D. A.', 'Emotional Design: Why We Love (or Hate) Everyday Things', 'Basic Books', '2004', 'Visceral, behavioural, reflective', ''],
  ['Kurosu, M.; Kashimura, K.', 'Apparent usability vs. inherent usability', 'CHI ’95 Conference Companion, ACM', '1995', 'Aesthetic-usability effect', ''],
  ['Hassenzahl, M.; Burmester, M.; Koller, F.', 'AttrakDiff: Ein Fragebogen zur Messung wahrgenommener hedonischer und pragmatischer Qualität', 'Mensch & Computer 2003, Teubner', '2003', 'Pragmatic and hedonic quality (in German)', ''],
  ['Laugwitz, B.; Held, T.; Schrepp, M.', 'Construction and Evaluation of a User Experience Questionnaire', 'USAB 2008, Springer', '2008', 'UEQ', ''],
  ['Saffer, D.', 'Microinteractions: Designing with Details', 'O’Reilly', '2013', 'Trigger, rules, feedback, loops and modes', ''],
  ['Moran, K.', 'The Four Dimensions of Tone of Voice', 'Nielsen Norman Group, online', 'accessed November 2026', 'Humour, formality, respect, enthusiasm', 'https://www.nngroup.com/articles/tone-of-voice-dimensions/'],
  ['Picard, R. W.', 'Affective Computing', 'MIT Press', '1997', 'Foundational work of the field', ''],
  ['Buolamwini, J.; Gebru, T.', 'Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification', 'Proceedings of Machine Learning Research 81', '2018', 'Bias in facial analysis', 'https://proceedings.mlr.press/v81/buolamwini18a.html'],
  ['Brignull, H.', 'Deceptive Patterns: Exposing the Tricks Tech Companies Use to Control You', 'Testimonium', '2023', 'Dark patterns, confirmshaming', 'https://www.deceptive.design/'],
  ['European Union', 'Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (AI Act)', 'Official Journal of the EU', '2024', 'Art. 3(39), Art. 5(1)(f), Art. 50(3), recital 44', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'],
  ['European Union', 'Regulation (EU) 2022/2065 on a Single Market for Digital Services (Digital Services Act)', 'Official Journal of the EU', '2022', 'Art. 25', 'https://eur-lex.europa.eu/eli/reg/2022/2065/oj']
];
