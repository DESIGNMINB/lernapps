/* Glossary, quiz, literature */

export const terms = [
  ['Affirmative design', 'Design that confirms the existing world and optimises within the framework of market, technology and habits.'],
  ['Critical design', 'Design that questions the assumptions, values and consequences of technology and consumption. Term coined by Anthony Dunne, “Hertzian Tales” (1999).'],
  ['Speculative design', 'Designs for possible futures that are mainly meant to spark debate rather than primarily to be sold. Shaped by Dunne and Raby.'],
  ['A/B list', 'Juxtaposition of affirmative (A) and critical (B) design in “Speculative Everything” (Dunne and Raby 2013).'],
  ['Futuring', 'Umbrella term for methods with which futures are systematically explored and designed.'],
  ['Foresight', 'Strategic futures research: systematic thinking about possible futures in order to make better decisions today.'],
  ['Futures cone', 'Model that orders futures into projected, probable, plausible, possible, preposterous and preferable. After Taylor (1990) and Hancock and Bezold (1994), developed by Joseph Voros.'],
  ['Projected', 'The extrapolated future if everything continues as before.'],
  ['Probable', 'Probable futures according to today’s trends and data.'],
  ['Plausible', 'Futures that could occur according to today’s knowledge. Preferred area of speculative designs.'],
  ['Possible', 'Possible futures for which we still lack knowledge today.'],
  ['Preposterous', 'Futures that we consider impossible or ridiculous today.'],
  ['Preferable', 'Desirable futures. They cut across the other areas and are a question of values.'],
  ['Weak signal', 'Early, fuzzy hint of a possible change. Term coined by Igor Ansoff (1975).'],
  ['Trend', 'Development that has condensed from many signals and is measurable.'],
  ['Megatrend', 'Long-term, global development over decades, such as ageing or climate change.'],
  ['Wild card', 'Improbable event with great impact that puts assumptions to the test.'],
  ['STEEPLE', 'Framework for the environment: social, technological, economic, environmental, political, legal, ethical. Shorter variants are called PEST or STEEP.'],
  ['Futures wheel', 'Method according to Jerome C. Glenn (1971): noting consequences and consequences of consequences of a change in rings.'],
  ['Scenario axes', 'Two important, uncertain drivers span four scenarios. Known through Shell and Peter Schwartz (1991).'],
  ['Three horizons', 'Model with three horizons: today’s dominant system (H1), the transition (H2) and the desired future (H3).'],
  ['Scenario', 'Coherent description of a possible future with people, places and consequences.'],
  ['Worldbuilding', 'Elaborating an invented world with rules, everyday life and conflicts in which a design becomes credible.'],
  ['Design fiction', 'Deliberate use of diegetic prototypes to make an invented future credible. Term coined by Bruce Sterling, elaborated by Julian Bleecker (2009).'],
  ['Diegetic prototype', 'Artefact that works as a matter of course in an invented world. Term coined by David A. Kirby (2010).'],
  ['Dark pattern', 'Design trick that pushes people into decisions against their intention. Term coined by Harry Brignull (2010), today also deceptive pattern.'],
  ['Confirmshaming', 'Dark pattern that attaches shaming wording to declining.'],
  ['Nagging', 'Dark pattern in which a system repeatedly pushes for a decision.'],
  ['Preselection', 'Dark pattern in which an option is selected in advance, such as data sharing.'],
  ['Social scoring', 'Rating people by their behaviour, which decides about access or treatment. Prohibited in many cases in the EU by the AI Act.'],
  ['Digital Services Act', 'EU regulation on digital services. Art. 25 prohibits manipulative design of online platforms.'],
  ['AI Act', 'EU regulation on artificial intelligence. Art. 5 prohibits, among other things, manipulative AI practices and social scoring.'],
  ['Participatory futuring', 'Approach in which those affected develop futures themselves instead of just being an audience.'],
  ['Transformative experience', 'According to L. A. Paul, an experience that changes a person’s knowledge and preferences so much that it cannot be adequately imagined beforehand.']
];

/* [question, answers, index correct, explanation] */
export const quiz = [
  ['What distinguishes critical from affirmative design?', ['Critical design is more beautiful', 'Critical design mainly asks questions and makes assumptions visible', 'Critical design is always pessimistic'], 1, 'It wants to spark debate. It does not have to be pessimistic.'],
  ['Who coined the term critical design?', ['Anthony Dunne', 'Dieter Rams', 'Don Norman'], 0, 'Anthony Dunne, “Hertzian Tales” (1999).'],
  ['In which area of the futures cone do Dunne and Raby prefer to place speculative designs?', ['Probable', 'Plausible', 'Preposterous'], 1, 'Plausible: strange enough to make you think, close enough to be taken seriously.'],
  ['Why does the futures cone get wider over time?', ['Because uncertainty grows the further ahead we look', 'Because there will be more technology in the future', 'Because forecasts become more accurate'], 0, 'The further away, the more futures are conceivable.'],
  ['Which area cuts across the others?', ['Projected', 'Possible', 'Preferable'], 2, 'Preferable is a question of values, not of probability.'],
  ['What is a weak signal?', ['A long-term global development', 'An early, fuzzy hint of a possible change', 'A dead zone in mobile reception'], 1, 'Term coined by Igor Ansoff (1975).'],
  ['What does the L in STEEPLE stand for?', ['Local', 'Legal', 'Lifestyle'], 1, 'Legal, i.e. law.'],
  ['What does a futures wheel show?', ['Consequences and consequences of consequences of a change', 'The course of a project', 'The colours of a scenario'], 0, 'First ring direct consequences, second ring their consequences.'],
  ['What is a diegetic prototype?', ['A prototype made of paper', 'An artefact that works as a matter of course in an invented world', 'A prototype for film cameras'], 1, 'Term coined by David A. Kirby (2010).'],
  ['What do Prado de O. Martins and Oliveira (2014) criticise?', ['Too little technology in speculative projects', 'The privileged, often Eurocentric perspective of many projects', 'Too many exhibitions'], 1, 'They ask whose futures are being designed.'],
  ['A decline button reads “No, I don’t care about my health”. Which pattern is this?', ['Nagging', 'Confirmshaming', 'Preselection'], 1, 'Declining is associated with shame.'],
  ['Which rule in the EU prohibits pre-ticked boxes as consent?', ['GDPR (Art. 7, recital 32)', 'WCAG 2.2', 'Copyright law'], 0, 'Consent requires a clear affirmative act.'],
  ['Which law prohibits social scoring by AI if it leads to disproportionate disadvantage?', ['Digital Services Act', 'AI Act', 'German Accessibility Strengthening Act'], 1, 'AI Act Art. 5(1)(c).'],
  ['What does L. A. Paul’s vampire thought experiment show for futuring?', ['We judge fundamentally different futures by today’s standards', 'Preposterous futures are always unrealistic', 'Only experts can evaluate futures'], 0, 'The limits of our imagination are not the limits of what is possible.']
];

/* Literature: [authorship, title, publisher/place, year, note, URL] */
export const literature = [
  ['Dunne, A.', 'Hertzian Tales: Electronic Products, Aesthetic Experience, and Critical Design', 'RCA CRD Research Publications; new edition MIT Press 2005', '1999', 'Fundamental text on critical design', ''],
  ['Dunne, A.; Raby, F.', 'Speculative Everything: Design, Fiction, and Social Dreaming', 'MIT Press', '2013', 'A/B list, futures cone in design, many projects', ''],
  ['Hancock, T.; Bezold, C.', 'Possible futures, preferable futures', 'Healthcare Forum Journal 37(2)', '1994', 'Early distinction between possible, plausible, probable and preferable futures', ''],
  ['Voros, J.', 'A generic foresight process framework', 'foresight 5(3)', '2003', 'Generic foresight process in which Voros uses the cone', ''],
  ['Voros, J.', 'The Futures Cone, use and history', 'The Voroscope (blog)', '2017', 'History and categories of the cone', 'https://thevoroscope.com/2017/02/24/the-futures-cone-use-and-history/'],
  ['Ansoff, H. I.', 'Managing Strategic Surprise by Response to Weak Signals', 'California Management Review 18(2)', '1975', 'Origin of the term weak signals', ''],
  ['Glenn, J. C.', 'Futurizing Teaching vs Futures Course', 'Social Science Record 9(3)', '1972', 'Early description of the futures wheel', ''],
  ['Schwartz, P.', 'The Art of the Long View', 'Doubleday', '1991', 'Scenario planning', ''],
  ['Sharpe, B.', 'Three Horizons: The Patterning of Hope', 'Triarchy Press', '2013', 'Three horizons', ''],
  ['Bleecker, J.', 'Design Fiction: A Short Essay on Design, Science, Fact and Fiction', 'Near Future Laboratory', '2009', 'Foundational text on design fiction', ''],
  ['Kirby, D. A.', 'The Future is Now: Diegetic Prototypes and the Role of Popular Films in Generating Real-world Technological Development', 'Social Studies of Science 40(1)', '2010', 'Diegetic prototypes', ''],
  ['Prado de O. Martins, L.; Oliveira, P.', 'Questioning the “critical” in Speculative & Critical Design', 'Medium', '2014', 'Criticism of privileged perspectives', 'https://medium.com/designing-the-future/5a355cac2ca4'],
  ['Brignull, H.', 'Deceptive Patterns: Exposing the Tricks Tech Companies Use to Control You', 'Testimonium', '2023', 'Dark patterns, examples and legal situation', 'https://www.deceptive.design/'],
  ['European Union', 'Regulation (EU) 2022/2065 on a Single Market for Digital Services (Digital Services Act)', 'Official Journal of the EU', '2022', 'Art. 25 and 27', 'https://eur-lex.europa.eu/eli/reg/2022/2065/oj'],
  ['European Union', 'Regulation (EU) 2024/1689 laying down harmonised rules on artificial intelligence (AI Act)', 'Official Journal of the EU', '2024', 'Art. 5 prohibited practices', 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj'],
  ['Paul, L. A.', 'Transformative Experience', 'Oxford University Press', '2014', 'Vampire thought experiment, limits of imagination', ''],
  ['Boden, M. A.', 'The Creative Mind: Myths and Mechanisms', '2nd ed., Routledge, London', '2004', 'Conceptual spaces and transformational creativity', 'https://doi.org/10.4324/9780203508527']
];
