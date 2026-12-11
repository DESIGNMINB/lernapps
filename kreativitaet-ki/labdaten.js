/* Kreativität & KI · Lernmodul 02 – Daten der Auswahl-Labore, Schreiblabore und des Wissenstests (Deutsch) */
export const choiceLabs = {
  typen: {
    intro: 'Margaret Boden unterscheidet drei Formen von Kreativität. Ordnen Sie acht Entwürfe aus dem Campus-Kontext zu. Manche Entwürfe haben Anteile mehrerer Formen: Wählen Sie die prägende.',
    cats: ['Kombinatorisch', 'Explorativ', 'Transformational'], pass: 6,
    items: [
      { t: 'Die Campus-App verbindet Wegbeschreibung und Bibliotheksausleihe: Auf dem Weg zum Raum zeigt sie, an welchem Ausgabeautomaten das bestellte Buch liegt.', a: 0, e: 'Zwei bekannte Dienste werden neu verknüpft. Die Regeln beider Dienste bleiben unverändert.' },
      { t: 'Ein Team zeichnet zwölf Varianten der Kartenansicht im bestehenden Designsystem: andere Zoomstufen, Legenden und Markierungen.', a: 1, e: 'Die Varianten schöpfen Möglichkeiten innerhalb eines festen Regelsystems aus.' },
      { t: 'Die App verzichtet auf eine Karte und führt per Vibration und kurzen Sprachansagen, sodass niemand auf das Display schauen muss.', a: 2, e: 'Eine Grundannahme der Navigation (Orientierung über eine visuelle Karte) wird aufgegeben. Damit ändern sich die Regeln des Lösungsraums.' },
      { t: 'Der Speiseplan der Mensa erscheint im Stil einer Abfahrtstafel: Gerichte „fahren ab“, wenn sie ausverkauft sind.', a: 0, e: 'Ein Muster aus einer fremden Domäne wird mit einem bekannten Inhalt kombiniert.' },
      { t: 'Innerhalb der Regeln von Material Design werden alle sinnvollen Kombinationen aus Navigation Bar und Navigation Rail für Tablets durchgespielt.', a: 1, e: 'Systematisches Ausloten innerhalb eines vorgegebenen Systems ist explorative Kreativität.' },
      { t: 'Statt Räume suchen zu lassen, verlegt die Hochschule Veranstaltungen bei Ausfall automatisch in einen freien Raum desselben Gebäudes. Die App informiert nur noch.', a: 2, e: 'Das Problem selbst wird neu definiert: Nicht die Suche wird verbessert, sondern ihr Anlass verschwindet.' },
      { t: 'Ein Bildgenerator erzeugt 40 Plakatvarianten im vorgegebenen Layoutraster der Hochschule.', a: 1, e: 'Viele Varianten in einem festen Raster: explorativ. Menge allein verändert die Regeln nicht.' },
      { t: 'Der Fahrradverleih nutzt Wetterdaten und schlägt bei Regen automatisch den überdachten Weg zur Station vor.', a: 0, e: 'Zwei Datenquellen werden zu einem neuen Nutzen verbunden.' }
    ],
    eval: 'Generative Modelle sind besonders stark in kombinatorischer und explorativer Kreativität. Transformationale Ideen verlangen meist, eine Annahme bewusst infrage zu stellen. Diese Entscheidung bleibt eine Aufgabe für Menschen (Boden 1998).'
  },
  raum: {
    intro: 'Aufgabe: Eine ortsunkundige Person soll bei einem kurzfristigen Raumwechsel in fünf Minuten den Ersatzraum erreichen. Wie weit öffnet jede Variante den Lösungsraum?',
    cats: ['Gleiche Lösung, andere Gestaltung', 'Andere Lösung, gleiches Problem', 'Neues Problemverständnis'], pass: 6,
    items: [
      { t: 'Die Karte wird von Blau auf Violett umgefärbt.', a: 0, e: 'Eine rein visuelle Variante. Der Lösungsraum bleibt gleich.' },
      { t: 'Größere Schrift und höherer Kontrast in der Kartenansicht.', a: 0, e: 'Wichtig für die Lesbarkeit, aber dieselbe Lösung in anderer Gestaltung.' },
      { t: 'Sprachgeführte Wegbeschreibung statt Karte.', a: 1, e: 'Ein anderes Interaktionsprinzip löst dasselbe Problem.' },
      { t: 'Ein Farbleitsystem auf dem Boden im Gebäude.', a: 1, e: 'Eine räumliche statt einer digitalen Lösung für dieselbe Aufgabe.' },
      { t: 'Eine Offline-Wegbeschreibung als nummerierte Schrittliste.', a: 1, e: 'Andere Form der Führung, das Problem bleibt die Wegfindung.' },
      { t: 'Die Raumplanung legt Ersatzräume grundsätzlich im selben Gebäude fest.', a: 2, e: 'Statt Wegfindung zu verbessern, wird der weite Wechsel vermieden. Das Problem wird neu gefasst.' },
      { t: 'Alle Teilnehmenden treffen sich am alten Raum und gehen gemeinsam mit der Lehrperson.', a: 2, e: 'Die Aufgabe wird von individueller Orientierung zu einer sozialen Lösung umgedeutet.' },
      { t: 'Ein animierter statt eines statischen Richtungspfeils.', a: 0, e: 'Visuelle Variation desselben Prinzips.' }
    ],
    eval: 'In Studien zur Design Fixation übernahmen Teilnehmende nach KI-Bildern häufiger das gezeigte Grundprinzip (Wadinambiarachchi et al. 2024). Prüfen Sie deshalb bei KI-Vorschlägen, ob sie nur die Gestaltung variieren oder tatsächlich andere Lösungen oder Problemverständnisse anbieten.'
  },
  claim: {
    intro: 'Forschung wird oft verkürzt zitiert. Prüfen Sie acht Aussagen: Werden sie von der genannten Studie gestützt, oder gehen sie über deren Befund hinaus? Details finden Sie in der Studienbibliothek.',
    cats: ['Durch die Studie gestützt', 'Geht über den Befund hinaus'], pass: 7,
    items: [
      { t: 'Bei Doshi und Hauser (2024) wurden Geschichten, für die KI-Ideen genutzt werden konnten, im Mittel als kreativer bewertet.', a: 0, e: 'So berichtet es die Studie für kurze fiktionale Texte.' },
      { t: 'Doshi und Hauser zeigen, dass KI die Kreativität von Designteams dauerhaft steigert.', a: 1, e: 'Untersucht wurden einmalige Schreibaufgaben, keine Designteams und keine langfristigen Effekte.' },
      { t: 'In derselben Studie ähnelten sich die KI-gestützten Geschichten untereinander stärker.', a: 0, e: 'Genau das ist der zweite Kernbefund: höhere Einzelbewertung, geringere kollektive Vielfalt.' },
      { t: 'Wadinambiarachchi et al. (2024) fanden in der Bedingung mit Bildgenerator mehr Fixierung als in der Bedingung ohne Hilfe.', a: 0, e: 'Die Studie berichtet stärkere Fixierung sowie weniger und weniger unterschiedliche Ideen.' },
      { t: 'Nach Wadinambiarachchi et al. sollte man Bildgeneratoren in Designprojekten nie einsetzen.', a: 1, e: 'Die Studie untersucht eine frühe Ideenphase in einem bestimmten Setting. Eine Empfehlung für alle Projektphasen folgt daraus nicht.' },
      { t: 'Noy und Zhang (2023) beobachteten bei professionellen Schreibaufgaben mit ChatGPT kürzere Bearbeitungszeiten.', a: 0, e: 'Die Bearbeitungszeit sank im Mittel deutlich.' },
      { t: 'Noy und Zhang belegen, dass ChatGPT UX-Prototypen nutzerfreundlicher macht.', a: 1, e: 'Untersucht wurden Schreibaufgaben. Über Nutzungsqualität von Prototypen sagt die Studie nichts.' },
      { t: 'Bei Kumar et al. (2025) übertrugen sich Vorteile während der LLM-Unterstützung nicht auf die anschließende Bearbeitung ohne Hilfe.', a: 0, e: 'So lautet ein zentraler Befund der beiden Experimente.' }
    ],
    eval: 'Achten Sie bei jeder Aussage auf vier Fragen: Welche Aufgabe? Welche Personen? Welche Messgröße? Welcher Zeitraum? Viele Übertreibungen entstehen, wenn eine dieser Angaben stillschweigend erweitert wird.'
  },
  vergleich: {
    intro: 'Zwei ähnlich weit ausgearbeitete Prototypen für denselben Raumwechsel wurden mit je acht Personen getestet (fiktive Daten). Welche Schlussfolgerungen sind zulässig?',
    table: `<div class="kk-table"><table><caption>Fiktiver Test, je 8 Personen, dieselbe Aufgabe</caption><thead><tr><th>Messgröße</th><th>Campus-Karte (KI-gestützt entworfen)</th><th>Farbleitsystem (ohne KI entworfen)</th></tr></thead><tbody>
      <tr><td>Ziel in 5 Minuten erreicht</td><td>6 von 8</td><td>7 von 8</td></tr>
      <tr><td>Bearbeitungszeit (Median)</td><td>4:10 min</td><td>3:20 min</td></tr>
      <tr><td>Fehlabbiegungen (gesamt)</td><td>9</td><td>4</td></tr>
      <tr><td>Rückfragen</td><td>5</td><td>2</td></tr>
      <tr><td>Zufriedenheit (1–7, Mittel)</td><td>5,4</td><td>5,1</td></tr>
      <tr><td>Ziel erreicht, Personen mit Sehbeeinträchtigung</td><td>1 von 2</td><td>0 von 2</td></tr></tbody></table></div>`,
    cats: ['Zulässig', 'Nicht zulässig'], pass: 6,
    items: [
      { t: 'Mit dem Farbleitsystem gab es in diesem Test weniger Fehlabbiegungen.', a: 0, e: 'Eine direkte Beschreibung der Daten.' },
      { t: 'Das Farbleitsystem ist für alle Nutzenden die bessere Lösung.', a: 1, e: 'Beide Personen mit Sehbeeinträchtigung erreichten das Ziel mit dem Leitsystem nicht. „Für alle“ ist nicht gedeckt.' },
      { t: 'Die Zufriedenheit war mit der Karte etwas höher, obwohl die Leistung schlechter war.', a: 0, e: 'Selbstauskunft und beobachtete Leistung können auseinanderfallen. Beides gehört getrennt berichtet.' },
      { t: 'Der Zeitunterschied beweist, dass das Leitsystem an jeder Hochschule schneller ist.', a: 1, e: 'Acht Personen in einem Gebäude erlauben keine Verallgemeinerung auf andere Orte.' },
      { t: 'Für Menschen mit Sehbeeinträchtigung braucht das Leitsystem eine Ergänzung, etwa eine Sprachführung. Das sollte gezielt getestet werden.', a: 0, e: 'Eine begründete Hypothese mit klarer nächster Prüfung.' },
      { t: 'Weil die Karte mit KI entworfen wurde, ist sie weniger kreativ.', a: 1, e: 'Die Daten messen Wegfindung, nicht Kreativität. Die Herkunft eines Entwurfs ist kein Qualitätskriterium.' },
      { t: 'Mit acht Personen je Entwurf lassen sich Tendenzen erkennen, aber keine sicheren Effektgrößen.', a: 0, e: 'Eine angemessene Einschätzung der Aussagekraft.' },
      { t: 'Weil beide Entwürfe ähnlich weit ausgearbeitet und mit derselben Aufgabe getestet wurden, ist der Vergleich fairer als Skizze gegen fertigen Prototyp.', a: 0, e: 'Gleiche Ausarbeitung und gleiche Aufgabe reduzieren alternative Erklärungen.' }
    ],
    eval: 'Gestaltungsqualität zeigt sich im Nutzungskontext. Trennen Sie Beobachtung, Selbstauskunft und Interpretation, nennen Sie die Grenzen des Tests und leiten Sie daraus die nächste Entscheidung ab.'
  }
};

/* Schreib- und Experimentlabore: [Notiz-ID, Bezeichnung, 'lines' | 'chars', Mindestwert] */
export const writeLabs = {
  matrix: [['matrix-idee', 'Eigene Idee mit Begründung der Bewertung', 'chars', 80]],
  ideen: [['divergent', 'Runde ohne KI', 'lines', 4], ['divergent-ai', 'Runde mit KI', 'lines', 4], ['konvergent', 'Ausgewählte Ansätze mit Begründung', 'chars', 80]],
  experiment: [['ohne', 'Aufgabe A ohne Vorlage', 'lines', 3], ['mit', 'Aufgabe B mit Vorlage', 'lines', 3], ['vergleich-ab', 'Vergleich von Kategorien und Nähe zur Vorlage', 'chars', 80]],
  abschluss: [['plan', 'Aufgabe und Messkriterien', 'chars', 80], ['ergebnisse', 'Befunde', 'chars', 80], ['transfer', 'Grenzen und nächste Entscheidung', 'chars', 80]],
  konvention: [['konv-regeln', 'Regeln der Gattung', 'lines', 5], ['konv-bruch', 'Gebrochene Regel und Entwurf', 'chars', 80], ['konv-wert', 'Bewertung des Entwurfs', 'chars', 80]]
};
export const ideaStats = (s) => {
  const n = (k) => (s[k] || '').split('\n').filter((l) => l.trim()).length;
  return `<p>Runde ohne KI: <strong>${n('divergent')}</strong> Einträge · Runde mit KI: <strong>${n('divergent-ai')}</strong> Einträge. Vergleichen Sie nicht nur die Anzahl, sondern auch, wie viele unterschiedliche Lösungsprinzipien entstanden sind.</p>`;
};

/* Wissenstest: 20 Fragen, je vier Antworten, Index a der richtigen Antwort, Erklärung e, Thema */
export const quizTopics = { 'Kreativität verstehen': 'kreativitaet', 'KI als Verstärker und Bremse': 'fixierung', 'Forschung lesen': 'forschung', 'Vielfalt und Ko-Kreation': 'kokreation' };
export const quiz = [
  { topic: 'Kreativität verstehen', q: 'Welche zwei Kriterien gehören nach dem Standardverständnis zur Bewertung einer kreativen Idee?', opts: ['Originalität und Angemessenheit', 'Geschwindigkeit und Menge', 'Neuheit und Schönheit', 'Aufwand und Detailgrad'], a: 0, e: 'Eine Idee gilt als kreativ, wenn sie neu und zugleich für die Aufgabe geeignet ist. Menge oder Tempo sind andere Größen.' },
  { topic: 'Kreativität verstehen', q: 'Wofür steht „Press“ in den vier P nach Mel Rhodes?', opts: ['Das Umfeld, in dem Kreativität entsteht', 'Das fertige Produkt', 'Der Zeitdruck im Projekt', 'Die Veröffentlichung der Idee'], a: 0, e: 'Person, Process, Product und Press: Press meint das Umfeld mit seinen Bedingungen und Einflüssen. Die Grundlagen behandelt Modul 01.' },
  { topic: 'Kreativität verstehen', q: 'Welcher Schritt ist divergent?', opts: ['Unterschiedliche Lösungsprinzipien skizzieren', 'Eine Lösung nach festen Kriterien auswählen', 'Einen Prototyp testen', 'Eine Idee im Detail ausarbeiten'], a: 0, e: 'Divergentes Denken öffnet den Raum für viele und unterschiedliche Möglichkeiten.' },
  { topic: 'Kreativität verstehen', q: 'Was beschreibt konvergentes Denken?', opts: ['Ideen anhand von Kriterien verdichten', 'Möglichst viele neue Kategorien öffnen', 'Ohne Bewertung frei assoziieren', 'Eine Aufgabe in eine andere Domäne übertragen'], a: 0, e: 'Konvergent wird ausgewählt, kombiniert und begründet entschieden.' },
  { topic: 'Kreativität verstehen', q: 'Was ist kombinatorische Kreativität nach Boden?', opts: ['Bekannte Elemente neu verknüpfen', 'Ein Regelsystem grundsätzlich verändern', 'Alle Varianten eines Rasters durchspielen', 'Eine Idee ohne Vorbild erfinden'], a: 0, e: 'Kombinatorisch heißt: Bekanntes wird auf neue Weise verbunden, etwa Wegbeschreibung und Bibliotheksausleihe.' },
  { topic: 'Kreativität verstehen', q: 'Was kennzeichnet transformationale Kreativität?', opts: ['Die Regeln des Lösungsraums werden verändert', 'Varianten innerhalb desselben Rasters entstehen', 'Zwei bekannte Dienste werden verbunden', 'Eine Idee wird schneller umgesetzt'], a: 0, e: 'Transformational wird eine Grundannahme aufgegeben, etwa Navigation ohne Blick auf eine Karte.' },
  { topic: 'KI als Verstärker und Bremse', q: 'Was lässt sich aus einem originellen KI-Ergebnis ableiten?', opts: ['Das Ergebnis kann als originell bewertet werden', 'Das System erlebt den Prozess subjektiv', 'Das System hatte eine kreative Absicht', 'Das Ergebnis ist automatisch angemessen'], a: 0, e: 'Bewertet wird das Produkt. Aussagen über Absicht oder Erleben eines Systems folgen daraus nicht.' },
  { topic: 'KI als Verstärker und Bremse', q: 'Was erweitert einen Lösungsraum am ehesten?', opts: ['Eine alternative Problemdefinition entwickeln', 'Eine weitere Farbe für denselben Entwurf wählen', 'Den Entwurf im Detail ausarbeiten', 'Mehr Varianten derselben Kartenansicht erzeugen'], a: 0, e: 'Ein neues Problemverständnis eröffnet andere Lösungen. Mehr Varianten derselben Lösung vergrößern den Raum kaum.' },
  { topic: 'KI als Verstärker und Bremse', q: 'Was ist ein Anzeichen für Design Fixation?', opts: ['Mehrere Entwürfe übernehmen unverändert das gezeigte Grundprinzip', 'Mehrere Entwürfe lösen dieselbe Aufgabe mit verschiedenen Prinzipien', 'Ein Entwurf wird nach einem Test verbessert', 'Ein Team arbeitet ohne Beispiele'], a: 0, e: 'Fixierung zeigt sich, wenn ein gesehenes Beispiel spätere Ideen festlegt.' },
  { topic: 'KI als Verstärker und Bremse', q: 'Was beschreibt Automation Bias?', opts: ['Einer automatischen Empfehlung zu viel Gewicht geben', 'Eine Empfehlung mit Beobachtungen überprüfen', 'Automatisierte Tests in den Prozess einbauen', 'Eine KI absichtlich falsche Vorschläge machen lassen'], a: 0, e: 'Automation Bias ist die Neigung, Systemvorschläge unkritisch zu übernehmen.' },
  { topic: 'Vielfalt und Ko-Kreation', q: 'Wie vergleichen Sie kollektive Vielfalt?', opts: ['Lösungsprinzipien über mehrere Ergebnisse hinweg vergleichen', 'Nur den am besten bewerteten Entwurf betrachten', 'Die Zahl der Ideen pro Person addieren', 'Die Zufriedenheit des Teams abfragen'], a: 0, e: 'Kollektive Vielfalt betrifft die Unterschiedlichkeit aller Ergebnisse zusammen, nicht die Qualität eines einzelnen.' },
  { topic: 'Forschung lesen', q: 'Welche Aussage stützt eine Messung der Bearbeitungszeit?', opts: ['Wie lange die gemessene Aufgabe dauerte', 'Wie stark die kreative Kompetenz langfristig zunahm', 'Wie gut die Lösung im Alltag funktioniert', 'Wie originell das Ergebnis ist'], a: 0, e: 'Eine Messgröße stützt nur Aussagen über das, was sie misst.' },
  { topic: 'Forschung lesen', q: 'Wofür ist eine Kontrollgruppe nützlich?', opts: ['Sie bietet eine Vergleichsbedingung für die untersuchte Intervention', 'Sie macht den Befund auf jede Disziplin übertragbar', 'Sie ersetzt eine größere Stichprobe', 'Sie verhindert jeden Übungseffekt'], a: 0, e: 'Ohne Vergleichsbedingung lässt sich ein Effekt nicht der Intervention zuschreiben.' },
  { topic: 'Forschung lesen', q: 'Was misst eine Befragung zur Zufriedenheit?', opts: ['Die berichtete Zufriedenheit', 'Die tatsächlich erreichte Effektivität und Effizienz bei einer konkreten Aufgabe', 'Die Fehlerrate bei der Aufgabe', 'Die Originalität des Entwurfs'], a: 0, e: 'Zufriedenstellung ist nach ISO 9241-11 ein Bestandteil der Gebrauchstauglichkeit, wird aber als Selbstauskunft erhoben. Effektivität und Effizienz werden am Verhalten bei der Aufgabe gemessen. Beide Datenarten können auseinanderfallen.' },
  { topic: 'Forschung lesen', q: 'Wie lässt sich langfristige Kompetenzentwicklung untersuchen?', opts: ['Mit wiederholten Aufgaben über mehrere Zeitpunkte', 'Mit einer einzigen Bewertung eines fertigen Entwurfs', 'Mit einer Befragung direkt nach der Aufgabe', 'Mit der Anzahl erzeugter Ideen in einer Sitzung'], a: 0, e: 'Entwicklung braucht Messungen zu mehreren Zeitpunkten, idealerweise auch ohne Unterstützung.' },
  { topic: 'Forschung lesen', q: 'Woran erkennen Sie ein gutes Kriterium für einen Orientierungstest?', opts: ['Es ist in der Aufgabe beobachtbar', 'Es beschreibt die gewünschte Stimmung', 'Es ist möglichst allgemein formuliert', 'Es ergibt sich erst nach dem Test'], a: 0, e: 'Etwa: Ziel in fünf Minuten erreicht, Zahl der Fehlabbiegungen, Rückfragen.' },
  { topic: 'Vielfalt und Ko-Kreation', q: 'Welche Rolle kann KI in einer Kritikphase sinnvoll übernehmen?', opts: ['Gegenannahmen für eine eigene Prüfung vorschlagen', 'Die Beobachtung in Nutzungstests ersetzen', 'Die finale Entscheidung treffen', 'Die Bewertungskriterien festlegen'], a: 0, e: 'KI kann Annahmen herausfordern. Prüfung und Entscheidung bleiben menschliche Aufgaben.' },
  { topic: 'Vielfalt und Ko-Kreation', q: 'Was unterscheidet einen Prototyp von einer Innovation?', opts: ['Eine Innovation ist neu oder verbessert und wurde eingeführt oder zur Nutzung bereitgestellt', 'Jeder schnell fertige Prototyp ist eine Innovation', 'Innovation braucht immer KI', 'Ein Prototyp muss originell sein, eine Innovation nicht'], a: 0, e: 'Nach dem Oslo Manual (OECD/Eurostat 2018) ist eine Innovation ein neues oder verbessertes Produkt oder Verfahren, das sich wesentlich vom Bisherigen unterscheidet und eingeführt oder für Nutzende bereitgestellt wurde. Ein nachgewiesener Erfolg ist keine Voraussetzung.' },
  { topic: 'Vielfalt und Ko-Kreation', q: 'Welche Notiz macht menschliche Entscheidungen in der Ko-Kreation nachvollziehbar?', opts: ['Warum ein Vorschlag anhand eines Kriteriums verworfen wurde', 'Wie viele Vorschläge das System ausgegeben hat', 'Welches Modell verwendet wurde', 'Wie lange die Sitzung dauerte'], a: 0, e: 'Begründete Entscheidungen zeigen, welchen Anteil der Mensch am Ergebnis hat.' },
  { topic: 'Forschung lesen', q: 'Warum sollten zwei Versuchsbedingungen gleich lange dauern?', opts: ['Zeit wäre sonst eine alternative Erklärung für Unterschiede', 'Damit beide Bedingungen dieselben Ergebnisse liefern', 'Weil Teilnehmende sonst abbrechen', 'Damit die KI genug Zeit hat'], a: 0, e: 'Unterschiedliche Dauer kann Unterschiede erklären, die man fälschlich der KI zuschreibt.' },
  { topic: 'KI als Verstärker und Bremse', q: 'Was beschreibt die „Jagged Frontier“ nach Dell’Acqua, Mollick u. a.?', opts: ['KI ist bei manchen schwer wirkenden Aufgaben stark und bei manchen einfach wirkenden schwach', 'KI wird mit steigender Schwierigkeit gleichmäßig schlechter', 'KI ist bei kreativen Aufgaben immer schwächer als bei analytischen', 'Die Leistung hängt nur von der Länge des Prompts ab'], a: 0, e: 'Wo die Grenze verläuft, hängt von Aufgabe und Modell ab. Jenseits der Grenze kamen Beratende mit KI seltener zur richtigen Lösung als ohne.' },
  { topic: 'KI als Verstärker und Bremse', q: 'Wann beziehen Sie bei SCAMPER oder einem Brainwriting Pool die KI ein?', opts: ['Nachdem Sie eigene Erstideen gesammelt haben', 'Vor jeder eigenen Überlegung, damit keine Zeit verloren geht', 'Erst bei der Reinzeichnung', 'Gar nicht, weil die Methoden KI ausschließen'], a: 0, e: 'Eigene Erstideen schützen davor, dass der erste KI-Vorschlag zur Vorlage wird.' },
  { topic: 'Vielfalt und Ko-Kreation', q: 'Worin sieht Jon Kolko den künftigen Kernbeitrag professioneller Gestaltung?', opts: ['Im Urteil: Probleme definieren, Kontext verstehen, Verantwortung übernehmen', 'In der schnelleren Produktion von Artefakten', 'In der Bedienung möglichst vieler KI-Werkzeuge', 'Im Verzicht auf generative KI'], a: 0, e: 'Wenn Herstellen für viele zugänglich wird, zählt das begründete Urteil. Es entsteht durch eigenes Gestalten.' },
  { topic: 'Kreativität verstehen', q: 'Welche Art von Überraschung kennzeichnet nach Margaret Boden transformationale Kreativität?', opts: ['Eine Idee zeigt, dass etwas möglich ist, das man für unmöglich hielt', 'Ein seltenes, aber bekanntes Ergebnis tritt ein', 'Eine Variante weicht farblich vom Gewohnten ab', 'Ein Entwurf ist schneller fertig als erwartet'], a: 0, e: 'Transformationale Ideen überraschen nicht, weil sie unwahrscheinlich sind, sondern weil sie verschieben, was überhaupt denkbar ist.' },
  { topic: 'Kreativität verstehen', q: 'Warum werden transformationale Ideen oft zunächst unterschätzt?', opts: ['Die Bewertungsmaßstäbe stammen aus dem Begriffsraum, den die Idee verändert', 'Sie sind meist schlechter ausgearbeitet', 'Fachleute lehnen Neues grundsätzlich ab', 'Sie entstehen nur durch Zufall'], a: 0, e: 'Wer mit alten Maßstäben misst, erkennt den Wert einer neuen Regel schwer. Nennen Sie deshalb Ihre Kriterien ausdrücklich.' },
  { topic: 'Vielfalt und Ko-Kreation', q: 'Was meint Boden mit „implementiert, nicht verkörpert“?', opts: ['Einem System ist nichts wichtig, für Menschen steht etwas auf dem Spiel', 'KI-Ergebnisse lassen sich nicht ausdrucken', 'Computer können keine Bilder erzeugen', 'Menschen denken langsamer als Computer'], a: 0, e: 'Menschen haben Bedürfnisse wie Zugehörigkeit und Anerkennung. Ob ein Ergebnis zählt, entscheiden deshalb Menschen.' }
];
