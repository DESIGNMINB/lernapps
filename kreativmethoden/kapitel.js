/* Kapitel „Kreativitäts- und Designmethoden“.
   Abschnitte: { h, p: [Absätze], list, fig: Diagrammschlüssel, demo, table }
   Kapitel ohne sections sind noch in Vorbereitung und zeigen nur Lead und Hinweis. */
export const chapters = [
  {
    id: 'einfuehrung', title: 'Warum Kreativitätsmethoden?', period: 'Einführung', icon: 'spark',
    lead: 'Gute Gestaltungsideen fallen selten vom Himmel. Sie entstehen, weil Gestalterinnen und Gestalter viele Möglichkeiten erzeugen, ordnen, auswählen und begründen. Kreativitätsmethoden machen diesen Weg planbar, auch dann, wenn die Deadline drängt.',
    sections: [
      { h: 'Was Kreativität ist', p: [
        'In der Forschung gilt eine Idee als <b>kreativ</b>, wenn sie zwei Bedingungen erfüllt: Sie ist <b>originell</b>, also neu oder ungewöhnlich, und sie ist <b>wirksam</b>, also passend und nützlich für die Aufgabe. Runco und Jaeger (2012) nennen das die Standarddefinition der Kreativität.',
        'Für die Mediengestaltung heißt das: Ein Plakat ist nicht schon kreativ, weil es ungewöhnlich aussieht. Es muss auch die Zielgruppe erreichen, die Botschaft transportieren und zum Briefing passen. Umgekehrt ist eine Lösung, die nur funktioniert, aber aussieht wie hundert andere, zwar brauchbar, aber nicht kreativ.',
        'Die Kognitionswissenschaftlerin Margaret Boden ergänzt ein drittes Merkmal: Eine kreative Idee ist neu, wertvoll und <b>überraschend</b>. Außerdem unterscheidet sie, ob eine Idee nur für die Person neu ist, die sie hat, oder für die gesamte Geschichte. Im Studium geht es fast immer um das Erste, und das ist völlig in Ordnung: Auch eine Idee, die es anderswo schon gibt, ist eine kreative Leistung, wenn Sie sie selbst entwickelt haben.'
      ] },
      { h: 'Drei verbreitete Mythen', table: {
        head: ['Mythos', 'Was dagegen spricht'],
        rows: [
          ['Kreativ ist man oder man ist es nicht.', 'Kreativität ist zu einem guten Teil erlernbar. Eine Meta-Analyse von Scott, Leritz und Mumford (2004) über rund 70 Studien zeigt, dass Kreativitätstrainings nachweisbar wirken. Margaret Boden (2004) argumentiert ähnlich: Kreativität ist keine Sondergabe weniger Menschen, sondern beruht auf alltäglichen Fähigkeiten wie Wahrnehmen, Erinnern, Begriffe bilden und dem kritischen Prüfen der eigenen Arbeit.'],
          ['Gute Ideen kommen als Geistesblitz.', 'Der Einfall wirkt plötzlich, hat aber eine Vorgeschichte: Recherche, Ausprobieren und Pausen. Kapitel 02 beschreibt diese Phasen.'],
          ['Methoden engen ein.', 'Methoden geben eine Struktur vor, nicht das Ergebnis. Sie helfen gerade dann, wenn man festhängt oder im Team arbeitet.']
        ] } },
      { h: 'Probieren Sie es aus: die erste Idee und die sechzehnte', p: ['Die Aufgabe lautet: ein Plakat für das Sommerfest der Hochschule. Die Reihe zeigt sechzehn Ideen in der Reihenfolge, in der sie typischerweise entstehen. Bewegen Sie den Regler und beobachten Sie, wann die ersten überraschenden Ideen auftauchen.'], demo: 'reihe' },
      { h: 'Warum die erste Idee selten die beste ist', p: [
        'Die ersten Einfälle sind meist die naheliegenden. Sie liegen nahe, weil sie allen einfallen: Sonne, Palmen, Cocktailglas. Studien zum divergenten Denken zeigen seit Langem, dass spätere Antworten im Schnitt origineller sind als frühe. Christensen, Guilford und Wilson beschrieben diesen <b>Serial-Order-Effekt</b> schon 1957, Beaty und Silvia (2012) erklären ihn damit, dass man sich mit der Zeit bewusst von den naheliegenden Antworten löst.',
        'Hinzu kommt die <b>Fixierung</b>. Jansson und Smith (1991) zeigten Studierenden der Ingenieurwissenschaften vor einer Entwurfsaufgabe ein Beispiel. Ihre Entwürfe übernahmen danach auffallend oft Merkmale dieses Beispiels, sogar dessen Fehler. Wer also früh eine Referenz oder die eigene erste Idee vor Augen hat, kommt schwerer von ihr los. Viele Methoden in diesem Modul sind deshalb Werkzeuge gegen die Fixierung.'
      ] },
      { h: 'Vier Aufgaben von Kreativitätsmethoden', p: ['Die Methoden in diesem Modul lassen sich nach ihrer Aufgabe im Prozess ordnen. Manche öffnen den Raum, andere schließen ihn wieder.'], table: {
        head: ['Aufgabe', 'Was passiert', 'Beispiele', 'Kapitel'],
        rows: [
          ['Öffnen', 'Viele und unterschiedliche Ideen erzeugen, ohne sie gleich zu bewerten', 'Brainwriting, Reizwort, Crazy 8s', '05, 06, 08'],
          ['Ordnen', 'Ideen gruppieren, kombinieren und systematisch variieren', 'Mindmap, Morphologischer Kasten, SCAMPER', '05, 07'],
          ['Auswählen', 'Ideen nach Kriterien vergleichen und eine Richtung festlegen', 'Dot-Voting, Aufwand-Wirkungs-Matrix, Nutzwertanalyse', '09'],
          ['Begründen', 'Die Entscheidung gegenüber Team, Kundschaft oder Lehrenden nachvollziehbar machen', 'Kriterien aus dem Briefing, Design-Kritik', '04, 09']
        ] } },
      { h: 'Methoden im Gestaltungsprozess', p: [
        'Die übrigen Grundlagenmodule liefern die <b>Mittel</b> der Gestaltung: <a href="../typografie/">Typografie</a>, <a href="../layout-raster/">Layout und Raster</a>, <a href="../farbgestaltung/">Farbgestaltung</a> und <a href="../logogestaltung/">Logogestaltung</a>. Dieses Modul beschreibt den <b>Weg</b> dorthin: vom Briefing über viele Ideen und Skizzen bis zu einem Entwurf, den Sie begründen können.',
        'Kapitel 02 und 03 klären, wie kreative Prozesse ablaufen. Kapitel 04 bis 08 stellen Methoden zum Verstehen, Ideenfinden und Entwerfen vor. Kapitel 09 und 10 zeigen, wie Sie auswählen, im Team arbeiten und KI sinnvoll einbeziehen.'
      ] }
    ],
    task: { title: 'Ihre Ausgangslage', text: 'Stellen Sie eine Stoppuhr auf zwei Minuten und notieren Sie so viele Ideen wie möglich für ein Plakat zum Sommerfest Ihrer Hochschule.', fields: ['Ihre Ideen, eine pro Zeile', 'Wie viele Ideen sind es geworden, und an welcher Stelle der Reihe steht die, die Sie selbst am originellsten finden?', 'Wie gehen Sie bisher vor, wenn Sie eine Gestaltungsidee brauchen?'] },
    merke: [
      'Eine kreative Idee ist originell und wirksam zugleich (Runco und Jaeger 2012).',
      'Kreativität ist erlernbar: Trainings wirken nachweisbar (Scott, Leritz und Mumford 2004).',
      'Spätere Ideen sind im Schnitt origineller als frühe (Serial-Order-Effekt). Sammeln Sie deshalb mehr als die ersten drei.',
      'Fixierung hält an Beispielen und ersten Ideen fest (Jansson und Smith 1991). Methoden helfen, sich davon zu lösen.',
      'Methoden haben vier Aufgaben: öffnen, ordnen, auswählen und begründen.'
    ]
  },
  {
    id: 'kreativitaet', title: 'Kreativität verstehen', period: 'Grundlagen', icon: 'brain',
    lead: 'Divergentes und konvergentes Denken, die vier Phasen nach Wallas und das 4-P-Modell erklären, was in einem kreativen Prozess passiert und wovon er abhängt. Wer diese Grundlagen kennt, versteht, warum die Methoden in den folgenden Kapiteln so aufgebaut sind, wie sie es sind.',
    sections: [
      { h: 'Divergentes und konvergentes Denken', p: [
        'Der Psychologe J. P. Guilford machte Kreativität 1950 in seiner Antrittsrede als Präsident der American Psychological Association zum Forschungsthema. Später unterschied er zwei Denkweisen. Beim <b>divergenten Denken</b> geht es darum, zu einer Aufgabe möglichst viele und unterschiedliche Lösungen zu finden. Beim <b>konvergenten Denken</b> geht es darum, aus vielen Möglichkeiten die eine passende herauszuarbeiten.',
        'Beide sind nötig. Wer nur divergent denkt, hat am Ende hundert Ideen und keinen Entwurf. Wer nur konvergent denkt, entscheidet sich schnell für die erste brauchbare Lösung, meist eine naheliegende. Entscheidend ist, die beiden Denkweisen <b>nacheinander</b> einzusetzen und nicht gleichzeitig: Wer schon beim Sammeln jede Idee bewertet, sammelt weniger und vorsichtiger. Alex F. Osborn machte dieses Aufschieben des Urteils deshalb zur ersten Regel des Brainstormings (Kapitel 05).'
      ] },
      { h: 'Probieren Sie es aus: sammeln, ordnen, entscheiden', p: ['Die Aufgabe lautet: Name und Bildidee für ein neues Café im Hochschulgebäude. Wechseln Sie zwischen den drei Schritten und beobachten Sie, wie sich der Ideenraum erst öffnet und dann schließt.'], demo: 'denken' },
      { h: 'Woran man divergentes Denken misst', p: ['Tests zum divergenten Denken, etwa die Torrance Tests of Creative Thinking, bewerten Ideen nach vier Kriterien. Sie eignen sich auch, um die eigene Ideensammlung einzuschätzen.'], table: {
        head: ['Kriterium', 'Frage', 'Beispiel Café'],
        rows: [
          ['Flüssigkeit', 'Wie viele Ideen sind es?', 'Zwölf Namen statt drei'],
          ['Flexibilität', 'Aus wie vielen verschiedenen Richtungen kommen sie?', 'Wortspiele, Ort, Tageszeit: drei Richtungen'],
          ['Originalität', 'Wie selten ist eine Idee im Vergleich zu anderen?', '„Akademisches Viertel“ statt „Campus-Café“'],
          ['Ausarbeitung', 'Wie detailliert ist eine Idee ausgeführt?', 'Name plus Bildidee plus Farbwelt']
        ] } },
      { h: 'Die vier Phasen nach Wallas', p: [
        'Graham Wallas beschrieb 1926 in „The Art of Thought“ vier Phasen, die er in Berichten von Forschenden und Kunstschaffenden wiederfand. Das Modell ist fast hundert Jahre alt und stark vereinfacht, beschreibt aber gut, was viele bei der Gestaltungsarbeit erleben.'
      ], fig: 'wallas', table: {
        head: ['Phase', 'Was passiert', 'In der Mediengestaltung'],
        rows: [
          ['Vorbereitung', 'Man setzt sich bewusst und gründlich mit der Aufgabe auseinander.', 'Briefing lesen, Zielgruppe und Wettbewerb recherchieren, erste Skizzen'],
          ['Inkubation', 'Man lässt die Aufgabe liegen und beschäftigt sich mit etwas anderem.', 'Pause, Spaziergang, an einem anderen Projekt arbeiten, eine Nacht darüber schlafen'],
          ['Erleuchtung', 'Eine Lösung taucht scheinbar plötzlich auf, der Aha-Moment.', 'Die Bildidee, die alles zusammenbringt'],
          ['Überprüfung', 'Die Idee wird ausgearbeitet und geprüft.', 'Entwurf am Briefing messen, Feedback einholen, verbessern oder verwerfen']
        ] } },
      { h: 'Was die Inkubation bringt', p: [
        'Dass Pausen beim Problemlösen helfen können, ist gut belegt. Eine Meta-Analyse von Sio und Ormerod (2009) über mehr als hundert Studien fand einen positiven Effekt der Inkubation, der bei Aufgaben mit vielen möglichen Lösungen, also bei divergenten Aufgaben, am deutlichsten war. Die Pause wirkt aber nur nach einer gründlichen Vorbereitung. Wer sich nie ernsthaft mit der Aufgabe befasst hat, dem fällt auch beim Spaziergang nichts ein.',
        'Für die Praxis heißt das: Planen Sie Pausen ein, statt Ideen bis zur letzten Minute zu erzwingen. Und beginnen Sie früh mit der Vorbereitung, damit Zeit für die Inkubation bleibt. In der Realität verlaufen die Phasen selten so geordnet wie im Modell. Oft springt man zurück, etwa wenn die Überprüfung zeigt, dass die Idee nicht trägt.'
      ] },
      { h: 'Das 4-P-Modell: wovon Kreativität abhängt', p: [
        'Mel Rhodes sichtete 1961 zahlreiche Definitionen von Kreativität und ordnete sie vier Bereichen zu, die sich alle mit P beginnen. Das Modell zeigt, dass Kreativität nicht nur eine Eigenschaft einzelner Menschen ist.'
      ], fig: 'vierp', table: {
        head: ['Bereich', 'Frage', 'Ansatzpunkt im Gestaltungsalltag'],
        rows: [
          ['Person', 'Wer ist kreativ, mit welchem Wissen und welcher Haltung?', 'Fachwissen in Typografie, Farbe und Layout, Neugier, Ausdauer'],
          ['Prozess', 'Wie entstehen Ideen?', 'Phasen und Methoden, wie sie dieses Modul vorstellt'],
          ['Umfeld (Press)', 'Welche Umgebung fördert oder hemmt Kreativität?', 'Zeitdruck, Teamklima, Feedbackkultur, Arbeitsraum'],
          ['Produkt', 'Woran erkennt man das kreative Ergebnis?', 'Originell und wirksam, gemessen am Briefing']
        ] } },
      { h: 'Komponenten und System', p: [
        'Zwei spätere Modelle schärfen den Blick auf Person und Umfeld. Teresa Amabile (1983) nennt drei Komponenten, die zusammenkommen müssen: <b>Fachwissen</b> im jeweiligen Gebiet, <b>kreativitätsbezogene Fähigkeiten</b> wie das Lösen von gewohnten Denkmustern und <b>innere Motivation</b>, also Interesse an der Aufgabe selbst. Druck von außen, etwa durch ständige Bewertung, kann diese Motivation schwächen.',
        'Mihaly Csikszentmihalyi (1988, 1996) betrachtet Kreativität als <b>System</b> aus drei Teilen: einer Person, die etwas Neues hervorbringt, einer <b>Domäne</b> mit ihren Regeln und ihrem Wissen, etwa der Typografie, und einem <b>Feld</b> aus Fachleuten, die entscheiden, was als kreativ anerkannt wird, etwa Jurys, Kundschaft oder Lehrende. Ein Entwurf ist in diesem Modell erst dann kreativ, wenn das Feld ihn als Beitrag zur Domäne aufnimmt.'
      ] },
      { h: 'Wie groß muss Kreativität sein?', p: [
        'Kaufman und Beghetto (2009) unterscheiden vier Stufen. <b>Mini-c</b> ist die persönliche Einsicht beim Lernen, etwa wenn Ihnen zum ersten Mal klar wird, warum ein Raster Ordnung schafft. <b>Little-c</b> ist Alltagskreativität. <b>Pro-c</b> ist die professionelle Kreativität von Fachleuten, die ihr Gebiet beherrschen. <b>Big-C</b> sind Werke, die ein Fach langfristig verändern.',
        'Im Studium bewegen Sie sich vor allem zwischen mini-c und Pro-c. Das Ziel ist nicht das Jahrhundertwerk, sondern verlässlich gute, begründete Ideen für reale Aufgaben. Genau dafür sind Methoden da.'
      ] }
    ],
    task: { title: 'Ihr eigener Prozess', text: 'Denken Sie an Ihre letzte Gestaltungsaufgabe, im Studium oder privat.', fields: ['Wie sahen bei Ihnen Vorbereitung, Inkubation, Erleuchtung und Überprüfung aus? Welche Phase kam zu kurz?', 'Wann haben Sie gesammelt und wann bewertet? Haben Sie beides vermischt?', 'Was hat Ihre Kreativität im Umfeld gefördert oder gehemmt?'] },
    merke: [
      'Divergentes Denken öffnet den Ideenraum, konvergentes Denken schließt ihn. Setzen Sie beide nacheinander ein, nicht gleichzeitig.',
      'Flüssigkeit, Flexibilität, Originalität und Ausarbeitung beschreiben die Qualität einer Ideensammlung.',
      'Wallas (1926): Vorbereitung, Inkubation, Erleuchtung, Überprüfung. Pausen wirken nachweisbar, aber nur nach gründlicher Vorbereitung (Sio und Ormerod 2009).',
      '4-P-Modell (Rhodes 1961): Person, Prozess, Umfeld (Press) und Produkt.',
      'Amabile: Fachwissen, kreative Fähigkeiten und innere Motivation. Csikszentmihalyi: Person, Domäne und Feld.',
      'Ziel im Studium ist Pro-c: verlässlich gute, begründete Ideen, nicht das Geniewerk.'
    ]
  },
  {
    id: 'prozess', title: 'Prozessmodelle', period: 'Prozess', icon: 'diamond',
    lead: 'Double Diamond, Design Thinking und Design Sprint im Vergleich: wann sich welches Modell eignet und wo seine Grenzen liegen. Prozessmodelle geben Orientierung, aber sie ersetzen weder Fachwissen noch Urteilskraft.',
    sections: [
      { h: 'Wozu Prozessmodelle?', p: [
        'Ein Prozessmodell beschreibt, in welchen Schritten eine Gestaltungsaufgabe bearbeitet wird. Es hilft, die Zeit zu planen, im Team eine gemeinsame Sprache zu finden und zu erkennen, in welcher Phase man gerade steckt: Wird noch gesammelt oder schon entschieden?',
        'Viele Gestaltungsaufgaben sind keine sauber definierten Probleme. Horst Rittel und Melvin Webber nannten solche Aufgaben 1973 <b>Wicked Problems</b>, „vertrackte Probleme“: Man versteht sie erst richtig, während man an Lösungen arbeitet, und es gibt keine eindeutig richtige Lösung, nur bessere und schlechtere. Moderne Prozessmodelle sind deshalb <b>iterativ</b>. Sie sehen vor, dass man Schritte wiederholt und zurückspringt, wenn man etwas Neues lernt.'
      ] },
      { h: 'Der Double Diamond', p: [
        'Der britische <b>Design Council</b> stellte den Double Diamond 2005 vor, nachdem er untersucht hatte, wie Gestaltungsteams in großen Unternehmen arbeiten. Das Modell besteht aus zwei Rauten. Jede Raute öffnet sich erst (divergent) und schließt sich dann (konvergent), so wie Sie es aus Kapitel 02 kennen.',
        'Die erste Raute ist der <b>Problemraum</b>: Hier geht es darum, das Richtige zu gestalten. Die zweite Raute ist der <b>Lösungsraum</b>: Hier geht es darum, es richtig zu gestalten. Dazwischen liegt eine klar formulierte Aufgabe. 2019 erweiterte der Design Council das Modell zum „Framework for Innovation“ mit Grundsätzen und Methoden, die vier Phasen blieben gleich.'
      ] },
      { h: 'Probieren Sie es aus: der Doppeldiamant', p: ['Wählen Sie eine Phase in der Grafik oder über die Schaltflächen, um zu sehen, was in ihr passiert und welche Methoden aus diesem Modul passen. Mit dem Modellwechsel darunter sehen Sie, wie andere Prozessmodelle sich ungefähr auf die vier Phasen verteilen.'], demo: 'diamant' },
      { h: 'Design Thinking', p: [
        'Design Thinking wurde vor allem durch die Agentur IDEO und die Stanford d.school bekannt. Tim Brown, damals Chef von IDEO, beschrieb es 2008 in der Harvard Business Review als Vorgehen, das Methoden der Gestaltung auf Innovation in Unternehmen überträgt. Gute Lösungen verbinden danach drei Anforderungen: Sie sind für Menschen <b>wünschenswert</b>, technisch <b>machbar</b> und wirtschaftlich <b>tragfähig</b>.',
        'Im deutschsprachigen Raum verbreitete sich vor allem das Modell der HPI School of Design Thinking in Potsdam mit sechs Phasen. Die Stanford d.school arbeitet mit fünf Phasen: Empathize, Define, Ideate, Prototype, Test. Typisch für beide sind interdisziplinäre Teams, ein Fokus auf die Menschen, die die Lösung nutzen, und frühe, einfache Prototypen.'
      ], table: {
        head: ['Phase (HPI)', 'Was passiert', 'Kapitel'],
        rows: [
          ['Verstehen', 'Die Aufgabe und ihren Kontext erfassen, Fachwissen aufbauen', '04'],
          ['Beobachten', 'Menschen in ihrem Alltag beobachten und befragen', '04'],
          ['Sichtweise definieren', 'Erkenntnisse verdichten und als Aufgabe formulieren', '04'],
          ['Ideen finden', 'Viele Lösungsideen erzeugen und auswählen', '05 bis 09'],
          ['Prototypen entwickeln', 'Ideen schnell und einfach greifbar machen', '08'],
          ['Testen', 'Prototypen mit Nutzenden ausprobieren und daraus lernen', 'Modul UX &amp; Evaluation']
        ] } },
      { h: 'Der Design Sprint', p: [
        'Jake Knapp entwickelte den Design Sprint bei Google Ventures und beschrieb ihn 2016 mit John Zeratsky und Braden Kowitz im Buch „Sprint“. Ein kleines Team beantwortet in fünf Tagen eine konkrete Frage, vom Verstehen bis zum Test eines Prototyps mit fünf Personen aus der Zielgruppe. Der Sprint ist streng getaktet. Er setzt voraus, dass die Herausforderung schon grob bekannt ist, und eignet sich vor allem für digitale Produkte und Dienstleistungen.'
      ], table: {
        head: ['Tag', 'Ziel', 'Typische Methoden'],
        rows: [
          ['Montag', 'Verstehen und Ziel festlegen', 'Expertengespräche, Karte des Ablaufs, „Wie könnten wir …?“-Fragen'],
          ['Dienstag', 'Lösungen skizzieren', 'Crazy 8s, Lösungsskizze in Einzelarbeit'],
          ['Mittwoch', 'Entscheiden', 'Punktabstimmung, Storyboard'],
          ['Donnerstag', 'Prototyp bauen', 'Realistisch wirkender Klickdummy'],
          ['Freitag', 'Testen', 'Fünf Einzelinterviews mit Nutzenden']
        ] } },
      { h: 'Und der klassische Agenturablauf?', p: [
        'In der Mediengestaltung ist ein linearer Ablauf verbreitet: Briefing, Konzept, Entwurf, Reinzeichnung, Produktion. Er passt gut zu klar umrissenen Aufträgen mit festem Budget, etwa einem Flyer oder einer Anzeige. Auch hier steckt der Doppeldiamant drin, nur verdichtet: Das Re-Briefing schließt den Problemraum, die Scribbles öffnen den Lösungsraum, die Präsentation der Entwürfe schließt ihn wieder.'
      ] },
      { h: 'Modelle im Vergleich', table: {
        head: ['Modell', 'Dauer', 'Stärke', 'Grenze', 'Passt für'],
        rows: [
          ['Double Diamond', 'offen', 'Einfach, gut zu merken, trennt Problem und Lösung', 'Sehr abstrakt, sagt nichts über Methoden', 'Orientierung in jedem Projekt'],
          ['Design Thinking', 'Tage bis Monate', 'Fokus auf Menschen, interdisziplinär, Prototypen', 'Wird leicht zum Workshop-Ritual', 'Offene Aufgaben, neue Produkte und Dienste'],
          ['Design Sprint', 'fünf Tage', 'Schnell, konkret, endet mit Testergebnis', 'Braucht eine klare Frage und ein festes Team', 'Eine Produktidee schnell prüfen'],
          ['Agenturablauf', 'Tage bis Wochen', 'Planbar, kalkulierbar, vertraut für Kundschaft', 'Wenig Raum für Rücksprünge', 'Klar umrissene Aufträge']
        ] } },
      { h: 'Grenzen und Kritik', p: [
        'Alle Modelle sind Idealisierungen. In echten Projekten überlappen die Phasen, und man springt zurück, wenn ein Test zeigt, dass eine Annahme falsch war. Ein Modell ist eine Landkarte, kein Fahrplan.',
        'An Design Thinking gibt es auch grundsätzliche Kritik. Die Designerin Natasha Jen (Pentagram) bemängelte 2017 in einem viel beachteten Vortrag, Design Thinking werde oft auf Haftnotizen und Workshop-Formate reduziert. Dabei fehle, was gute Gestaltung ausmacht: die kritische Auseinandersetzung mit dem Entwurf und handwerkliches Können. Das deckt sich mit dem Komponentenmodell aus Kapitel 02: Ohne Fachwissen hilft auch der beste Prozess wenig. Die Module zu Typografie, Layout und Farbe bleiben also unverzichtbar.'
      ] }
    ],
    task: { title: 'Ihr nächstes Projekt', text: 'Denken Sie an ein Projekt, das Sie demnächst bearbeiten, im Studium oder außerhalb.', fields: ['Welches Prozessmodell passt dazu, und warum?', 'In welcher Phase des Doppeldiamanten verbringen Sie erfahrungsgemäß die meiste Zeit, in welcher die wenigste?', 'Wo planen Sie Rücksprünge oder Tests ein?'] },
    merke: [
      'Viele Gestaltungsaufgaben sind Wicked Problems (Rittel und Webber 1973). Deshalb arbeiten moderne Prozessmodelle iterativ.',
      'Double Diamond (Design Council 2005): Discover, Define, Develop, Deliver. Erste Raute Problemraum, zweite Raute Lösungsraum.',
      'Jede Raute öffnet sich divergent und schließt sich konvergent.',
      'Design Thinking (IDEO, d.school, HPI): Fokus auf Menschen, interdisziplinäre Teams, frühe Prototypen. Gute Lösungen sind wünschenswert, machbar und tragfähig.',
      'Design Sprint (Knapp, Zeratsky und Kowitz 2016): fünf Tage von der Frage bis zum getesteten Prototyp.',
      'Modelle sind Landkarten, keine Fahrpläne. Sie ersetzen kein Fachwissen und keine Kritik am Entwurf.'
    ]
  },
  {
    id: 'briefing', title: 'Briefing und Problem verstehen', period: 'Prozess', icon: 'search',
    lead: 'Mit W-Fragen, Re-Briefing und „Wie könnten wir …?“-Fragen wird aus einem Auftrag eine Aufgabe, an der sich gut arbeiten lässt. Diese Arbeit gehört zur ersten Raute des Doppeldiamanten und entscheidet oft mehr über das Ergebnis als die spätere Ideenfindung.',
    sections: [
      { h: 'Was ein Briefing ist', p: [
        'Ein <b>Briefing</b> ist die Aufgabenbeschreibung, mit der ein Auftrag beginnt. Es kommt von der Kundschaft, aus dem eigenen Unternehmen oder im Studium von Lehrenden. Ein gutes Briefing beantwortet, was erreicht werden soll, für wen und unter welchen Bedingungen. Es schreibt aber nicht vor, wie die Lösung aussieht. Das ist Ihre Aufgabe.',
        'In der Praxis sind Briefings oft lückenhaft, widersprüchlich oder nennen schon eine Lösung („Wir brauchen ein Plakat“), wo eigentlich ein Ziel stehen sollte („Mehr Studierende sollen das Angebot kennen“). Deshalb lohnt es sich, jedes Briefing systematisch zu prüfen.'
      ], table: {
        head: ['Baustein', 'Frage', 'Beispiel'],
        rows: [
          ['Ausgangslage', 'Was ist der Anlass, was ist bisher passiert?', 'Das neue Tagesgericht wird seit zwei Monaten kaum gewählt.'],
          ['Ziel', 'Was soll sich ändern, und woran merkt man es?', 'Doppelt so viele Bestellungen bis Semesterende'],
          ['Zielgruppe', 'Wen soll die Gestaltung erreichen?', 'Studierende im ersten Studienjahr, die mittags in der Mensa essen'],
          ['Kernbotschaft', 'Was sollen die Menschen mitnehmen?', '„Vegetarisch ist hier die schnelle und günstige Wahl.“'],
          ['Tonalität', 'Wie soll die Gestaltung wirken?', 'Locker, appetitlich, nicht belehrend'],
          ['Pflichtelemente', 'Was muss unbedingt enthalten sein?', 'Logo, Preis, Hinweis auf Allergene'],
          ['Format und Medien', 'Wo und in welcher Form erscheint die Gestaltung?', 'Plakat A1 am Eingang, Bildschirm über der Ausgabe, Instagram'],
          ['Budget', 'Welche Mittel stehen zur Verfügung?', 'Druckkosten bis 400 Euro, keine Fotoproduktion'],
          ['Termine', 'Wann ist was fällig?', 'Entwürfe in einer Woche, Druck in drei Wochen'],
          ['Ansprechperson', 'Wer gibt frei und beantwortet Rückfragen?', 'Leitung Marketing des Studierendenwerks']
        ] } },
      { h: 'Ein Briefing mit W-Fragen lesen', p: [
        'Eine einfache Prüfmethode sind die <b>W-Fragen</b>: Wer? Was? Warum? Für wen? Wo? Wann? Wie? Wie viel? Für Kommunikationsaufgaben eignet sich auch die Formel des Kommunikationsforschers Harold D. Lasswell (1948): Wer sagt was über welchen Kanal zu wem mit welcher Wirkung? Jede unbeantwortete Frage ist ein Kandidat für das Re-Briefing.'
      ] },
      { h: 'Probieren Sie es aus: Was steht im Briefing?', p: ['Lesen Sie das kurze Briefing und prüfen Sie für jeden Baustein, ob er drinsteht, zu vage ist oder fehlt. Schwierig wird es bei den vagen Angaben: Sie wirken vollständig, helfen beim Gestalten aber kaum.'], demo: 'check' },
      { h: 'Das Re-Briefing', p: [
        'Im <b>Re-Briefing</b> geben Sie Ihr Verständnis der Aufgabe an die Auftraggebenden zurück, am besten schriftlich. Sie fassen zusammen, was Sie verstanden haben, stellen Rückfragen zu Lücken und Widersprüchen und machen Annahmen sichtbar. Erst wenn beide Seiten zustimmen, beginnt die Ideenfindung. Das schützt vor teuren Missverständnissen, etwa wenn nach zwei Entwurfsrunden klar wird, dass die Zielgruppe eine andere war.',
        'Gute Rückfragen sind offen und konkret. Statt „Ist die Zielgruppe klar?“ fragen Sie besser: „Welche Studierenden essen heute schon vegetarisch, und welche wollen Sie zusätzlich gewinnen?“'
      ], list: [
        '<b>Zusammenfassen:</b> „Wir haben verstanden, dass …“',
        '<b>Lücken schließen:</b> „Welches Budget steht für den Druck zur Verfügung?“',
        '<b>Widersprüche klären:</b> „Das Plakat soll alle Studierenden ansprechen, die Tonalität aber jung und frech sein. Wer hat Vorrang?“',
        '<b>Lösungen in Ziele übersetzen:</b> „Sie wünschen ein Plakat. Geht es darum, das Gericht bekannter zu machen, oder darum, dass mehr Menschen es probieren?“',
        '<b>Annahmen offenlegen:</b> „Wir gehen davon aus, dass die Allergenkennzeichnung vom Studierendenwerk geliefert wird.“'
      ] },
      { h: 'Recherche und Moodboard', p: [
        'Bevor Ideen entstehen, braucht es Wissen über das Umfeld. Bei der <b>Desk Research</b> sammeln Sie vorhandene Informationen: Wie kommunizieren andere Mensen und Cafés? Welche Bildsprache ist bei vegetarischem Essen üblich? Welche Daten gibt es zur Zielgruppe?',
        'Ein <b>Moodboard</b> stellt Bilder, Farben, Schriften und Materialien zusammen, die die gewünschte Stimmung zeigen. Es eignet sich gut, um die Tonalität mit der Kundschaft abzustimmen, bevor viel Arbeit in Entwürfe fließt. Denken Sie aber an die Fixierung aus Kapitel 01: Wer ein Moodboard aus fertigen Gestaltungen anderer baut, übernimmt leicht deren Lösungen. Sammeln Sie deshalb lieber Stimmungen, Farben, Texturen und Bilder aus anderen Bereichen als fertige Plakate.'
      ] },
      { h: 'Die Menschen verstehen', p: [
        'Zahlen und Briefings sagen wenig darüber, wie Menschen tatsächlich denken und handeln. Kurze Gespräche oder Beobachtungen vor Ort helfen: Wie entscheiden Studierende an der Ausgabe? Wie lange schauen sie auf die Tafel? Aus solchen Erkenntnissen lassen sich <b>Personas</b> verdichten, fiktive, aber auf Beobachtungen gestützte Steckbriefe typischer Nutzender. Alan Cooper machte sie 1999 in der Interaktionsgestaltung bekannt.',
        'Interviews, Beobachtung und Personas vertiefen Sie in den Modulen <a href="../ux-grundlagen/">UX Grundlagen</a> und <a href="../ux-evaluation/">UX &amp; Evaluation</a>. Für dieses Modul reicht die Haltung: Erst verstehen, dann gestalten.'
      ] },
      { h: 'Die Aufgabe formulieren: „Wie könnten wir …?“', p: [
        'Am Ende der ersten Raute steht eine klar formulierte Aufgabe. Bewährt hat sich die Frageform <b>„Wie könnten wir …?“</b> (englisch „How might we …?“). Sie geht auf Min Basadur zurück, der sie in den 1970er-Jahren bei Procter &amp; Gamble einsetzte. Bekannt wurde sie über IDEO und die Stanford d.school. Jedes Wort hat eine Aufgabe: „Wie“ unterstellt, dass es eine Lösung gibt. „Könnten“ erlaubt, dass es viele sind und manche scheitern. „Wir“ macht es zur gemeinsamen Aufgabe.',
        'Die Kunst liegt in der richtigen Weite. Eine zu enge Frage nimmt die Lösung schon vorweg. Eine zu weite Frage gibt keine Richtung. Eine gute Frage lässt viele Lösungen zu, aber alle zielen auf dasselbe Problem. Die d.school empfiehlt, die Frage aus einem <b>Point of View</b> abzuleiten: einer Aussage über eine Nutzergruppe, ihr Bedürfnis und eine überraschende Erkenntnis.'
      ] },
      { h: 'Probieren Sie es aus: zu eng oder zu weit?', p: ['Bewegen Sie den Regler von eng nach weit und beobachten Sie, wie sich der Lösungsraum verändert. Die Ausgangslage ist dieselbe wie oben: Das vegetarische Tagesgericht der Mensa wird kaum gewählt.'], demo: 'weite' }
    ],
    task: { title: 'Ihre Aufgabe in einer Frage', text: 'Nehmen Sie das Mensa-Beispiel oder ein Briefing aus Ihrem Studium.', fields: ['Drei Rückfragen für das Re-Briefing', 'Ein Point of View: Nutzergruppe, Bedürfnis, Erkenntnis', 'Drei „Wie könnten wir …?“-Fragen: eine zu enge, eine zu weite und eine, mit der Sie arbeiten würden'] },
    merke: [
      'Ein Briefing beschreibt Ziel, Zielgruppe und Rahmen, aber nicht die Lösung.',
      'Prüfen Sie jedes Briefing mit W-Fragen oder der Lasswell-Formel. Vage Angaben sind so problematisch wie fehlende.',
      'Im Re-Briefing fassen Sie zusammen, schließen Lücken, klären Widersprüche und legen Annahmen offen.',
      'Moodboards stimmen die Tonalität ab. Sammeln Sie Stimmungen statt fertiger Lösungen, um Fixierung zu vermeiden.',
      '„Wie könnten wir …?“-Fragen formulieren die Aufgabe. Sie sollen weder die Lösung vorwegnehmen noch die Richtung verlieren.'
    ]
  },
  {
    id: 'intuitiv', title: 'Intuitive Methoden', period: 'Ideen finden', icon: 'cloud',
    lead: 'Brainstorming und seine Grenzen, Brainwriting 6-3-5, Mindmap, Reizwort und Kopfstand: Methoden, die viele Ideen in kurzer Zeit erzeugen. Sie arbeiten mit Assoziationen und Zufall statt mit Systematik und eignen sich für den Beginn der zweiten Raute.',
    sections: [
      { h: 'Was intuitive Methoden gemeinsam haben', p: [
        'Intuitive Methoden setzen auf Menge und Assoziation. Sie folgen zwei Grundsätzen, die Sie aus den ersten Kapiteln kennen: Das Urteil wird aufgeschoben, solange gesammelt wird (Kapitel 02), und spätere Ideen sind oft origineller als frühe (Kapitel 01). Deshalb geben fast alle diese Methoden eine feste Zeit oder eine Mindestzahl von Ideen vor.',
        'Als Ausgangspunkt dient in diesem Kapitel die Frage aus Kapitel 04: <i>Wie könnten wir Studierende in der Mittagspause neugierig auf das vegetarische Gericht machen?</i>'
      ] },
      { h: 'Brainstorming', p: [
        'Alex F. Osborn entwickelte das Brainstorming ab Ende der 1930er-Jahre in seiner Werbeagentur BBDO und machte es unter anderem mit dem Buch „Applied Imagination“ (1953) bekannt. Eine Gruppe sammelt mündlich Ideen zu einer Frage, eine Person schreibt mit. Osborn stellte vier Regeln auf:'
      ], list: [
        '<b>Keine Kritik.</b> Bewertet wird später.',
        '<b>Wilde Ideen sind willkommen.</b> Aus einer verrückten Idee kann eine brauchbare werden.',
        '<b>Menge vor Qualität.</b> In der Sammelphase gilt: Je mehr Ideen, desto größer die Chance auf gute. Bewertet wird erst danach.',
        '<b>Ideen aufgreifen und kombinieren.</b> Die Ideen anderer weiterzudenken ist ausdrücklich erwünscht.'
      ] },
      { h: 'Was die Forschung zum Brainstorming sagt', p: [
        'So bekannt das Brainstorming ist, so gut belegt ist seine Schwäche. Michael Diehl und Wolfgang Stroebe (1987) verglichen echte Gruppen mit gleich vielen Personen, die allein arbeiteten und deren Ideen danach zusammengelegt wurden. Die Einzelnen brachten zusammen deutlich mehr Ideen hervor. Als Hauptursache fanden sie die <b>Produktionsblockade</b>: In der Gruppe kann immer nur eine Person sprechen, die anderen warten, vergessen ihre Idee oder halten sie zurück. Hinzu kommen <b>Bewertungsangst</b>, also die Sorge, sich vor anderen zu blamieren, und <b>Trittbrettfahren</b>, wenn sich Einzelne auf die Gruppe verlassen.',
        'Brainstorming ist deshalb nicht nutzlos. Es stärkt den Zusammenhalt und hilft, Ideen anderer weiterzudenken. Wirksamer wird es mit einem einfachen Ablauf: zuerst einige Minuten allein und schriftlich sammeln, dann die Ideen reihum vorstellen und gemeinsam weiterentwickeln. Eine Moderation achtet auf die Regeln und die Zeit.'
      ] },
      { h: 'Brainwriting: die Methode 6-3-5', p: [
        'Bernd Rohrbach stellte die Methode 6-3-5 im Jahr 1969 vor. Sie umgeht die Produktionsblockade, weil alle gleichzeitig schreiben. <b>Sechs</b> Personen schreiben je <b>drei</b> Ideen in eine Zeile eines Formulars und haben dafür <b>fünf</b> Minuten Zeit. Dann wandert das Blatt zur nächsten Person, die die Ideen liest und in der nächsten Zeile drei weitere ergänzt, gern als Weiterentwicklung. Nach sechs Runden und 30 Minuten stehen bis zu 108 Ideen auf den Blättern.',
        'Die Zahlen lassen sich anpassen, etwa auf vier Personen und vier Minuten. Wichtig ist der Grundgedanke: Alle schreiben gleichzeitig, und jede Idee wird von mehreren Köpfen weitergedacht. In der Übung „Ideen-Sprint“ verwenden Sie eine Einzelvariante mit Timer.'
      ] },
      { h: 'Mindmap', p: [
        'Die <b>Mindmap</b> machte Tony Buzan in den 1970er-Jahren bekannt. In die Mitte eines quer liegenden Blatts kommt das Thema, am besten als kleine Zeichnung. Davon gehen Hauptäste mit einzelnen Schlüsselwörtern ab, von diesen wieder feinere Äste. Farben und Bilder helfen, Zusammenhänge zu erkennen.',
        'In der Gestaltung eignet sich die Mindmap besonders, um ein Thema aufzufächern, bevor nach Bildideen gesucht wird: Welche Begriffe, Gefühle, Orte und Gegenstände gehören zu „vegetarisch“, zu „Mittagspause“, zu „neugierig“? Je weiter außen ein Ast, desto ungewöhnlicher die Assoziation, und desto eher entsteht dort eine eigenständige Bildidee.'
      ] },
      { h: 'Reizwortmethode', p: [
        'Wenn die Ideen ausgehen, hilft ein Anstoß von außen. Edward de Bono beschrieb in „Lateral Thinking“ (1970) die Arbeit mit einem <b>zufälligen Wort</b>. Man zieht ein Wort, das nichts mit der Aufgabe zu tun hat, sammelt seine Merkmale und überträgt sie auf die Aufgabe. Gerade weil die Verbindung erzwungen ist, führt sie weg von den naheliegenden Ideen. Statt Wörtern eignen sich auch Bilder, Gegenstände oder Fotos aus einem Stapel Zeitschriften.',
        'Warum erzwungene Verbindungen funktionieren, beschrieb Arthur Koestler schon 1964 in „The Act of Creation“. Er nannte es <b>Bisoziation</b>: Zwei Bezugsrahmen, die bisher nichts miteinander zu tun hatten, werden verknüpft. Der italienische Kinderbuchautor Gianni Rodari machte daraus in „Grammatik der Phantasie“ (1973) eine Schreibübung, das <b>fantastische Binom</b>: Zwei Wörter, die weit genug voneinander entfernt sind, ergeben zusammen eine Geschichte. Margaret Boden nennt diese Art kombinatorische Kreativität und betont, dass eine Verbindung erst dann kreativ ist, wenn sie nachvollziehbar und wertvoll ist. Die Reizwortmethode liefert die Verbindung, die Auswahl bleibt Ihre Aufgabe.'
      ] },
      { h: 'Probieren Sie es aus: ein Reizwort ziehen', p: ['Ziehen Sie ein Wort, lesen Sie seine Merkmale und überlegen Sie, wie eines davon zur Mensa-Aufgabe passen könnte. Erst danach lohnt sich der Blick auf das Beispiel.'], demo: 'reizwort' },
      { h: 'Kopfstandmethode', p: [
        'Die <b>Kopfstandmethode</b>, auch Umkehrmethode, dreht die Frage um: Statt zu fragen, wie etwas gelingt, fragt man, wie man es garantiert zum Scheitern bringt. Solche Ideen fallen leicht und machen Spaß. Anschließend wird jede negative Idee wieder umgedreht. Oft entstehen dabei Lösungen, die man auf direktem Weg übersehen hätte, weil die Umkehrung typische Fehler sichtbar macht.'
      ] },
      { h: 'Probieren Sie es aus: auf den Kopf gestellt', p: ['Die umgedrehte Frage lautet: <i>Wie könnten wir erreichen, dass niemand das vegetarische Gericht wählt?</i> Wählen Sie eine Karte, um die negative Idee wieder umzudrehen.'], demo: 'kopfstand' },
      { h: 'Ideen ordnen: Clustern', p: [
        'Nach jeder intuitiven Methode liegen viele ungeordnete Ideen vor. Beim <b>Clustern</b> werden sie nach Ähnlichkeit gruppiert, etwa auf Haftnotizen an einer Wand. Das Verfahren geht auf das Affinitätsdiagramm von Jiro Kawakita zurück, das auch als KJ-Methode bekannt ist. Die Gruppen erhalten Überschriften, und es wird sichtbar, aus wie vielen Richtungen die Ideen kommen. Das ist die Flexibilität aus Kapitel 02, und es ist der Übergang vom divergenten zum konvergenten Denken.'
      ] },
      { h: 'Die Methoden im Vergleich', table: {
        head: ['Methode', 'Personen', 'Dauer', 'Stärke', 'Achtung'],
        rows: [
          ['Brainstorming', '4 bis 8', '15 bis 30 Min.', 'Ideen anderer aufgreifen, Teamgefühl', 'Produktionsblockade, Bewertungsangst'],
          ['Brainwriting 6-3-5', '6 (anpassbar)', '30 Min.', 'Alle schreiben gleichzeitig, viele Ideen', 'Starres Format, wenig Austausch'],
          ['Mindmap', '1 bis 4', '10 bis 20 Min.', 'Thema auffächern, Zusammenhänge zeigen', 'Bleibt leicht bei naheliegenden Begriffen'],
          ['Reizwort', '1 bis 8', '10 Min. je Wort', 'Bricht gewohnte Denkwege auf', 'Manche Wörter führen ins Leere, dann neu ziehen'],
          ['Kopfstand', '1 bis 8', '15 Min.', 'Leichter Einstieg, zeigt typische Fehler', 'Die Umkehrung nicht vergessen']
        ] } }
    ],
    task: { title: 'Ihre Ideen', text: 'Arbeiten Sie an der Mensa-Aufgabe oder an einer eigenen „Wie könnten wir …?“-Frage.', fields: ['Mindmap in Stichworten: Thema in der Mitte, drei Hauptäste, je drei Unteräste', 'Zwei Ideen aus Reizwörtern, jeweils mit Wort und Merkmal', 'Drei Kopfstand-Ideen und ihre Umkehrung'] },
    merke: [
      'Intuitive Methoden setzen auf Menge, Assoziation und aufgeschobenes Urteil.',
      'Brainstorming nach Osborn: keine Kritik, wilde Ideen, Menge, Ideen kombinieren.',
      'Gruppen-Brainstorming bringt weniger Ideen als gleich viele Einzelne (Diehl und Stroebe 1987). Hauptgrund ist die Produktionsblockade. Besser: erst allein sammeln, dann gemeinsam weiterdenken.',
      'Methode 6-3-5 (Rohrbach 1969): sechs Personen, drei Ideen, fünf Minuten, bis zu 108 Ideen in 30 Minuten.',
      'Reizwort (de Bono) und Kopfstand führen weg von naheliegenden Ideen.',
      'Clustern ordnet die Ideen und leitet zum konvergenten Denken über.'
    ]
  },
  {
    id: 'perspektive', title: 'Perspektivwechsel', period: 'Ideen finden', icon: 'eye',
    lead: 'Die Walt-Disney-Methode und die Sechs Denkhüte trennen Träumen, Planen und Kritisieren, damit sich die Rollen nicht gegenseitig ausbremsen. Fremde Perspektiven helfen außerdem, eine Aufgabe mit anderen Augen zu sehen.',
    sections: [
      { h: 'Warum die Perspektive wechseln?', p: [
        'In einer Besprechung passiert oft alles gleichzeitig: Eine Person schlägt etwas vor, die nächste rechnet die Kosten durch, die dritte sagt, warum es nicht geht. Die Idee hat kaum eine Chance, sich zu entwickeln. Das ist dasselbe Problem wie in Kapitel 02: Wer sammelt und bewertet zugleich, sammelt weniger.',
        'Die Methoden in diesem Kapitel lösen das, indem sie <b>Rollen trennen</b>. Alle nehmen für eine Weile dieselbe Sichtweise ein, dann wechseln alle gemeinsam zur nächsten. So bekommt jede Sichtweise ihren Platz, auch die Kritik, aber erst dann, wenn sie hilft. Als Beispiel dienen Ideen aus Kapitel 05 für die Mensa-Aufgabe.'
      ] },
      { h: 'Die Walt-Disney-Methode', p: [
        'Robert Dilts beschrieb die Methode 1994 im Buch „Strategies of Genius“. Er leitete sie aus Berichten über die Arbeitsweise von Walt Disney ab, der Ideen offenbar in drei Rollen durchdachte: als <b>Träumer</b>, als <b>Realist</b> und als <b>Kritiker</b>. Dilts kommt aus dem Neurolinguistischen Programmieren (NLP), einem Ansatz, der wissenschaftlich umstritten ist. Die Methode selbst ist dennoch als einfache Struktur für Teams verbreitet.',
        'Für jede Rolle gibt es einen eigenen Ort, etwa drei Stühle oder drei Ecken im Raum. Alle wechseln gemeinsam. Der Ablauf beginnt beim Träumer, geht über den Realisten zum Kritiker und von dort zurück zum Träumer, der die Einwände in neue Ideen übersetzt. Nach zwei oder drei Runden ist aus einer vagen Idee ein tragfähiges Konzept geworden. Wichtig: Der Kritiker kritisiert die Idee, nicht die Person, und er formuliert seine Einwände möglichst als Fragen.'
      ] },
      { h: 'Probieren Sie es aus: drei Stühle', p: ['Die Idee aus Kapitel 05 lautet: <i>Probierhäppchen an der Ausgabe anbieten.</i> Wechseln Sie zwischen den drei Rollen und lesen Sie, wie die Idee sich dabei verändert.'], demo: 'disney' },
      { h: 'Die Sechs Denkhüte', p: [
        'Edward de Bono, den Sie schon von der Reizwortmethode kennen, stellte 1985 die <b>Sechs Denkhüte</b> vor. Jeder Hut steht für eine Denkweise und hat eine Farbe, damit man sie sich leicht merkt. Der Kern ist das <b>parallele Denken</b>: Alle tragen zur gleichen Zeit denselben Hut. Statt gegeneinander zu argumentieren, schauen alle gemeinsam aus derselben Richtung auf die Idee.',
        'In der verbreiteten moderierten Variante legt eine Moderation, die selbst den blauen Hut trägt, die Reihenfolge fest. Eine häufige Folge für die Bewertung einer Idee ist Blau, Weiß, Gelb, Schwarz, Grün, Rot, Blau: erst den Rahmen klären und Fakten sammeln, dann Vorteile vor Bedenken, aus den Bedenken neue Ideen entwickeln, das Bauchgefühl abfragen und zum Schluss das Ergebnis festhalten. Der schwarze Hut ist dabei nicht der „böse“, sondern ein notwendiger: Er schützt vor teuren Fehlern.'
      ], table: {
        head: ['Hut', 'Denkweise', 'Leitfrage'],
        rows: [
          ['Weiß', 'Fakten und Informationen', 'Was wissen wir, was fehlt uns noch?'],
          ['Rot', 'Gefühle und Intuition', 'Wie fühlt sich das an, ganz ohne Begründung?'],
          ['Schwarz', 'Risiken und Bedenken', 'Was spricht dagegen, was kann schiefgehen?'],
          ['Gelb', 'Vorteile und Chancen', 'Was spricht dafür, welchen Nutzen hat es?'],
          ['Grün', 'Neue Ideen und Alternativen', 'Wie lässt es sich weiterentwickeln oder anders lösen?'],
          ['Blau', 'Überblick und Steuerung', 'Wo stehen wir, und was ist der nächste Schritt?']
        ] } },
      { h: 'Probieren Sie es aus: Hüte aufsetzen', p: ['Diesmal geht es um die Idee <i>Bilderrätsel auf dem Tablett-Aufsteller, die Lösung ist eine Zutat des Gerichts.</i> Setzen Sie nacheinander die Hüte auf.'], demo: 'huete' },
      { h: 'Fremde Perspektiven', p: [
        'Eine dritte Gruppe von Methoden leiht sich den Blick von anderen. Bei der Frage <b>„Wie würde … das lösen?“</b> setzt man eine Person, eine Marke oder eine Branche ein: Wie würde ein Kindermuseum das Gericht präsentieren? Wie ein Sternekoch, ein Fußballverein, ein Möbelhaus? Jede Antwort bringt Gestaltungsmittel mit, die in der Mensa ungewohnt sind und gerade deshalb auffallen.',
        'Eine andere Möglichkeit ist der Blick durch die Augen der Zielgruppe. Nehmen Sie die Persona aus Kapitel 04 und fragen Sie: Was würde sie an der Ausgabe bemerken, was übersehen? Die Stanford d.school empfiehlt außerdem, mit <b>extremen Nutzenden</b> zu sprechen, also Menschen am Rand der Zielgruppe, etwa mit jemandem, der nie in die Mensa geht, und jemandem, der jeden Tag dort isst. Ihre Bedürfnisse sind deutlicher sichtbar und führen oft zu Ideen, die allen nutzen.'
      ] },
      { h: 'Was die Forschung sagt', p: [
        'Walt-Disney-Methode und Denkhüte sind in Agenturen, Unternehmen und Hochschulen weit verbreitet, wurden aber kaum in kontrollierten Studien untersucht. Ihre Wirkung lässt sich vor allem mit Mechanismen erklären, die gut belegt sind: Das Urteil wird aufgeschoben (Kapitel 02), alle kommen gleichmäßig zu Wort, und die Kritik bekommt einen festen, begrenzten Platz. Nutzen Sie die Methoden deshalb als Struktur für Gespräche, nicht als Garantie für bessere Ideen.'
      ] },
      { h: 'Die Methoden im Vergleich', table: {
        head: ['Methode', 'Personen', 'Dauer', 'Stärke', 'Achtung'],
        rows: [
          ['Walt-Disney-Methode', '1 bis 8', '30 bis 60 Min.', 'Macht aus vagen Ideen umsetzbare Konzepte', 'Kritiker-Runde nicht zur Abrechnung werden lassen'],
          ['Sechs Denkhüte', '3 bis 10', '20 bis 60 Min.', 'Strukturiert Diskussionen, alle schauen in dieselbe Richtung', 'Braucht eine konsequente Moderation'],
          ['„Wie würde … das lösen?“', '1 bis 8', '10 bis 20 Min.', 'Bringt fremde Gestaltungsmittel ins Spiel', 'Nicht beim bloßen Kopieren stehen bleiben'],
          ['Extreme Nutzende', '1 bis 4', 'je Gespräch 30 Min.', 'Macht Bedürfnisse sichtbar', 'Erkenntnisse auf die ganze Zielgruppe übertragen']
        ] } }
    ],
    task: { title: 'Ihre Idee in drei Rollen', text: 'Nehmen Sie eine Idee aus Kapitel 05 oder aus Ihrem eigenen Projekt und gehen Sie die Walt-Disney-Methode einmal durch.', fields: ['Träumer: Wie sähe die Idee im Idealfall aus?', 'Realist: Was braucht es, wer macht was bis wann?', 'Kritiker: Welche Fragen und Einwände gibt es?', 'Zurück zum Träumer: Wie sieht die überarbeitete Idee aus?'] },
    merke: [
      'Perspektivmethoden trennen Rollen, damit Träumen, Planen und Kritisieren sich nicht gegenseitig blockieren.',
      'Walt-Disney-Methode (Dilts 1994): Träumer, Realist, Kritiker, dann zurück zum Träumer. Eigene Orte für jede Rolle.',
      'Sechs Denkhüte (de Bono 1985): Weiß Fakten, Rot Gefühle, Schwarz Risiken, Gelb Vorteile, Grün Ideen, Blau Steuerung. Alle tragen gleichzeitig denselben Hut.',
      '„Wie würde … das lösen?“ und extreme Nutzende bringen fremde Sichtweisen ein.',
      'Die Methoden sind kaum empirisch geprüft. Sie wirken als Struktur, weil sie das Urteil aufschieben und allen Raum geben.'
    ]
  },
  {
    id: 'systematisch', title: 'Systematische Methoden', period: 'Ideen finden', icon: 'table',
    lead: 'Der Morphologische Kasten, SCAMPER und Analogien zerlegen eine Aufgabe in Teile und setzen sie neu zusammen. Sie ergänzen die intuitiven Methoden, wenn die spontanen Einfälle ausgehen oder alle Ideen ähnlich aussehen.',
    sections: [
      { h: 'Was systematische Methoden ausmacht', p: [
        'Intuitive Methoden warten auf den Einfall. Systematische Methoden erzwingen ihn: Sie <b>zerlegen</b> eine Aufgabe in ihre Bestandteile, <b>variieren</b> jeden Teil und <b>kombinieren</b> die Teile neu. Dadurch kommen auch Möglichkeiten auf den Tisch, an die niemand von selbst gedacht hätte. Das ist ein wirksames Mittel gegen die Fixierung aus Kapitel 01.',
        'Für die Mediengestaltung eignen sich diese Methoden besonders gut, weil Gestaltung ohnehin aus Bausteinen besteht: Bild, Schrift, Farbe, Format, Text und Ort. Wer diese Bausteine bewusst variiert, kommt schnell zu vielen unterschiedlichen Entwürfen.'
      ] },
      { h: 'Attribute Listing', p: [
        'Die einfachste systematische Methode stammt von Robert P. Crawford (1954). Man listet die Merkmale eines Gegenstands auf und fragt bei jedem: Wie könnte es anders sein? Bei einem Plakat sind das etwa Format, Material, Bild, Schrift, Farbe, Text und Aufhängung. Schon die Frage „Muss ein Plakat rechteckig sein und an der Wand hängen?“ öffnet neue Möglichkeiten, vom Bodenaufkleber bis zum Aufsteller.'
      ] },
      { h: 'Der Morphologische Kasten', p: [
        'Der Schweizer Astrophysiker Fritz Zwicky entwickelte die morphologische Methode in den 1940er-Jahren am California Institute of Technology, zunächst für technische Probleme wie Antriebe. Er beschrieb sie später ausführlich in „Entdecken, Erfinden, Forschen im morphologischen Weltbild“ (1966).',
        'Das Vorgehen hat vier Schritte. Erstens bestimmt man die <b>Parameter</b> der Aufgabe, also die Merkmale, die jede Lösung haben muss. Sie sollen voneinander unabhängig sein. Zweitens sammelt man für jeden Parameter mehrere <b>Ausprägungen</b>. Drittens wählt man aus jeder Zeile eine Ausprägung und verbindet sie zu einer Kombination, oft als Linie durch die Tabelle gezeichnet. Viertens prüft man die Kombinationen und wählt die vielversprechendsten aus.',
        'Schon wenige Zeilen ergeben sehr viele Kombinationen: Fünf Parameter mit je vier Ausprägungen ergeben 4 × 4 × 4 × 4 × 4 = 1024 Möglichkeiten. Die Kunst liegt darin, bewusst auch ungewöhnliche Kombinationen zu prüfen und nicht nur die erste naheliegende Linie zu ziehen.'
      ] },
      { h: 'Probieren Sie es aus: ein Kasten für die Mensa', p: ['Wählen Sie in jeder Zeile eine Ausprägung oder lassen Sie den Zufall kombinieren. Prüfen Sie jede Kombination: Passt sie zur Aufgabe aus Kapitel 04? Wäre sie überraschend?'], demo: 'kasten' },
      { h: 'SCAMPER', p: [
        'Alex F. Osborn, den Sie vom Brainstorming kennen, sammelte in „Applied Imagination“ (1953) Fragen, mit denen sich ein bestehender Entwurf verändern lässt. Bob Eberle ordnete sie 1971 zu einer Merkhilfe: <b>SCAMPER</b>. Jeder Buchstabe steht für eine Frage, die man nacheinander an eine vorhandene Idee oder einen ersten Entwurf richtet.'
      ], table: {
        head: ['Buchstabe', 'Englisch', 'Deutsch', 'Frage'],
        rows: [
          ['S', 'Substitute', 'Ersetzen', 'Was lässt sich durch etwas anderes ersetzen?'],
          ['C', 'Combine', 'Kombinieren', 'Was lässt sich verbinden oder zusammenlegen?'],
          ['A', 'Adapt', 'Anpassen', 'Was lässt sich von anderswo übernehmen?'],
          ['M', 'Modify, Magnify, Minify', 'Verändern, vergrößern, verkleinern', 'Was wird anders, wenn es größer, kleiner oder anders geformt ist?'],
          ['P', 'Put to other uses', 'Zweckentfremden', 'Wofür lässt es sich noch verwenden?'],
          ['E', 'Eliminate', 'Weglassen', 'Was lässt sich weglassen oder vereinfachen?'],
          ['R', 'Reverse, Rearrange', 'Umkehren, umstellen', 'Was passiert, wenn man Reihenfolge oder Richtung ändert?']
        ] } },
      { h: 'Probieren Sie es aus: ein Plakat mit SCAMPER verändern', p: ['Ausgangspunkt ist ein solider, aber gewöhnlicher Entwurf: <i>ein Foto des Gerichts, darüber die Überschrift „Heute vegetarisch“, unten der Preis.</i> Wählen Sie einen Buchstaben, um zu sehen, wie die Frage den Entwurf verändert.'], demo: 'scamper' },
      { h: 'Analogien und Bionik', p: [
        'Eine <b>Analogie</b> überträgt eine Lösung aus einem anderen Bereich auf die eigene Aufgabe. Besonders ergiebig ist die Natur. Der Schweizer Ingenieur George de Mestral kam in den 1940er-Jahren auf die Idee des Klettverschlusses, als er die Kletten im Fell seines Hundes unter dem Mikroskop betrachtete. Der Botaniker Wilhelm Barthlott erforschte die selbstreinigende Oberfläche der Lotuspflanze, die heute in Fassadenfarben und Beschichtungen nachgeahmt wird. Diese Übertragung von Prinzipien aus der Natur heißt <b>Bionik</b>.',
        'In der Mediengestaltung sind Analogien oft visuell. Ein Leitsystem kann wie ein U-Bahn-Plan funktionieren, ein Speiseplan wie eine Abfahrtstafel, eine Infografik wie ein Rezept. Die Reizwortmethode aus Kapitel 05 ist eine zufällige Analogie. Systematisch wird sie, wenn man gezielt fragt: Wo gibt es ein ähnliches Problem, und wie wird es dort gelöst?'
      ] },
      { h: 'Synektik', p: [
        'William J. J. Gordon entwickelte die <b>Synektik</b> in den 1950er-Jahren mit George M. Prince und beschrieb sie 1961 im gleichnamigen Buch. Ihr Leitsatz lautet: das Fremde vertraut machen und das Vertraute fremd. Eine Gruppe entfernt sich über mehrere Analogien schrittweise von der Aufgabe und kehrt dann mit dem fremden Blick zu ihr zurück.',
        'Gordon unterschied vier Arten von Analogien. Bei der <b>persönlichen Analogie</b> versetzt man sich in den Gegenstand selbst: Wie fühlt sich das Tablett an, auf dem das Gericht liegt? Die <b>direkte Analogie</b> sucht ähnliche Lösungen in anderen Bereichen, die <b>symbolische Analogie</b> verdichtet das Problem in ein paradoxes Bild, etwa „sättigende Leichtigkeit“. Die <b>Fantasie-Analogie</b> fragt, wie man das Problem lösen würde, wenn alles möglich wäre. Synektik braucht Übung und eine erfahrene Moderation. Für den Einstieg reichen einzelne Analogien.'
      ] },
      { h: 'Ausblick: TRIZ', p: [
        'Der sowjetische Ingenieur Genrich Altschuller wertete ab den 1940er-Jahren Tausende Patente aus und fand wiederkehrende Lösungsprinzipien. Daraus entstand <b>TRIZ</b>, die russische Abkürzung für „Theorie des erfinderischen Problemlösens“. Kern sind 40 Innovationsprinzipien und der Gedanke, dass gute Erfindungen einen Widerspruch auflösen, statt einen Kompromiss zu schließen, etwa „leicht und trotzdem stabil“. TRIZ wird vor allem in Technik und Produktentwicklung eingesetzt. Für die Mediengestaltung ist der Grundgedanke nützlich: Benennen Sie den Widerspruch in Ihrer Aufgabe, etwa „viele Informationen und trotzdem auf einen Blick erfassbar“, und suchen Sie eine Lösung, die beides erfüllt.'
      ] },
      { h: 'Die Methoden im Vergleich', table: {
        head: ['Methode', 'Ausgangspunkt', 'Stärke', 'Achtung'],
        rows: [
          ['Attribute Listing', 'Ein Gegenstand oder Entwurf', 'Schnell, ohne Vorbereitung', 'Bleibt nah am Bestehenden'],
          ['Morphologischer Kasten', 'Eine zerlegbare Aufgabe', 'Sehr viele, auch ungewöhnliche Kombinationen', 'Parameter müssen unabhängig sein, Auswahl kostet Zeit'],
          ['SCAMPER', 'Ein vorhandener Entwurf', 'Gezielte Varianten eines Entwurfs', 'Verbessert eher, als dass es Neues erfindet'],
          ['Analogie und Bionik', 'Ein Funktionsprinzip', 'Überträgt bewährte Lösungen', 'Übertragung prüfen, nicht nur Optik kopieren'],
          ['Synektik', 'Ein festgefahrenes Problem', 'Radikal neue Sichtweisen', 'Braucht Übung und Moderation']
        ] } }
    ],
    task: { title: 'Ihr eigener Kasten', text: 'Nehmen Sie Ihr eigenes Projekt oder die Mensa-Aufgabe.', fields: ['Drei Parameter mit je drei Ausprägungen', 'Zwei Kombinationen daraus: eine naheliegende und eine überraschende', 'Drei SCAMPER-Fragen an Ihren aktuellen Entwurf und die Antworten'] },
    merke: [
      'Systematische Methoden zerlegen, variieren und kombinieren. Sie helfen gegen Fixierung und wenn die Einfälle ausgehen.',
      'Attribute Listing (Crawford 1954): Merkmale auflisten und jedes variieren.',
      'Morphologischer Kasten (Zwicky): unabhängige Parameter, Ausprägungen, Kombinationen. Wenige Zeilen ergeben sehr viele Möglichkeiten.',
      'SCAMPER (Eberle 1971, nach Osborn): Ersetzen, Kombinieren, Anpassen, Verändern, Zweckentfremden, Weglassen, Umkehren.',
      'Analogien und Bionik übertragen Lösungen aus anderen Bereichen. Synektik (Gordon 1961) macht das Vertraute fremd.',
      'TRIZ (Altschuller) sucht Lösungen, die Widersprüche auflösen statt Kompromisse zu schließen.'
    ]
  },
  {
    id: 'visuell', title: 'Visuelles Denken', period: 'Entwerfen', icon: 'pen',
    lead: 'Vom Thumbnail über das Scribble bis zur Reinzeichnung: Skizzen sind ein Denkwerkzeug, und viele Varianten führen zu besseren Entwürfen. In diesem Kapitel wird aus Ideen zum ersten Mal etwas Sichtbares.',
    sections: [
      { h: 'Denken mit dem Stift', p: [
        'Gestalterinnen und Gestalter skizzieren nicht nur, um eine fertige Idee festzuhalten. Sie skizzieren, um eine Idee zu <b>finden</b>. Donald Schön beschrieb das Entwerfen als Gespräch mit dem Material: Man zeichnet etwas, betrachtet es, sieht darin etwas Unerwartetes und zeichnet weiter (Schön und Wiggins 1992). Gabriela Goldschmidt (1991) zeigte in Protokollen von Entwurfssitzungen, wie Gestaltende beim Betrachten ihrer eigenen Skizzen ständig neue Eigenschaften entdecken, die sie beim Zeichnen nicht geplant hatten.',
        'Eine Skizze ist deshalb absichtlich unscharf. Gerade die offenen Stellen laden dazu ein, etwas hineinzusehen. Ein ausgearbeiteter Entwurf am Bildschirm wirkt dagegen schon fertig und verleitet dazu, Details zu polieren, bevor die Grundidee steht.'
      ] },
      { h: 'Skizze und Prototyp', p: [
        'Bill Buxton unterscheidet in „Sketching User Experiences“ (2007) zwischen Skizze und Prototyp. Beide sind vorläufig, haben aber verschiedene Aufgaben. Skizzen sind schnell, billig, zahlreich und wegwerfbar. Prototypen sind aufwendiger und dienen dazu, eine Lösung zu prüfen.'
      ], table: {
        head: ['Skizze', 'Prototyp'],
        rows: [
          ['regt an', 'beschreibt'],
          ['schlägt vor', 'legt fest'],
          ['erkundet', 'verfeinert'],
          ['stellt Fragen', 'beantwortet Fragen'],
          ['provoziert', 'prüft'],
          ['unverbindlich', 'konkret']
        ] } },
      { h: '„Ich kann nicht zeichnen“', p: [
        'Für Denkskizzen braucht es kein Zeichentalent. Es braucht ein kleines Repertoire aus einfachen Formen, das sich in jeder Situation abrufen lässt. Wichtig ist nicht, dass die Skizze schön ist, sondern dass Sie und Ihr Team erkennen, was gemeint ist.'
      ], list: [
        '<b>Grundformen:</b> Rechteck, Kreis, Dreieck und Linie reichen für fast jedes Layout.',
        '<b>Bilder:</b> ein Rechteck mit einem Kreuz steht für ein Foto, ein Rechteck mit Wellenlinie für eine Landschaft.',
        '<b>Text:</b> dicke Striche für Überschriften, dünne Wellenlinien für Fließtext.',
        '<b>Menschen:</b> Strichfiguren oder Sternmännchen mit Kopf und vier Strichen.',
        '<b>Hervorhebung:</b> Pfeile, Rahmen, Schatten und eine einzige Akzentfarbe.'
      ] },
      { h: 'Die Entwurfsstufen', p: [
        'In der Mediengestaltung durchläuft ein Entwurf typischerweise vier Stufen. Mit jeder Stufe steigt der Detailgrad und damit der Aufwand. Entsprechend sinkt die Bereitschaft, etwas grundlegend zu ändern. Deshalb lohnt es sich, in den frühen, billigen Stufen möglichst viele Möglichkeiten durchzuspielen.'
      ] },
      { h: 'Probieren Sie es aus: von der Idee zur Reinzeichnung', p: ['Bewegen Sie den Regler und sehen Sie, wie sich derselbe Entwurf für das Mensa-Plakat von Stufe zu Stufe verändert.'], demo: 'stufen' },
      { h: 'Varianten statt Perfektion', p: [
        'Viele Studierende entwickeln eine einzige Idee immer weiter. Eine Studie von Steven Dow und Kollegen (2010) spricht dafür, mehrere Ideen parallel zu verfolgen. Die Teilnehmenden gestalteten Werbebanner für eine Website. Eine Gruppe entwickelte ihre Entwürfe nacheinander und erhielt jeweils Feedback zu einem. Die andere Gruppe entwickelte mehrere Entwürfe gleichzeitig und erhielt Feedback zu allen. Die Banner der parallel arbeitenden Gruppe wurden häufiger angeklickt, von Fachleuten besser bewertet und unterschieden sich stärker voneinander. Die Teilnehmenden trauten sich danach auch mehr zu.',
        'Ein einfaches Werkzeug dafür sind <b>Thumbnails</b>: kleine Skizzen im Seitenverhältnis des späteren Formats, etwa sechs bis zwölf auf einem Blatt. Sie zwingen dazu, sich auf die Komposition zu konzentrieren, also auf die Verteilung von Bild, Schrift und Fläche. Details passen gar nicht hinein.'
      ] },
      { h: 'Probieren Sie es aus: acht Thumbnails', p: ['Der Generator setzt dieselben Bausteine des Mensa-Plakats immer neu zusammen: Bild, Überschrift, Text und Preis. Erzeugen Sie neue Varianten und wählen Sie die zwei, die Sie weiterentwickeln würden.'], demo: 'varianten' },
      { h: 'Crazy 8s', p: [
        'Crazy 8s stammt aus dem Design Sprint (Kapitel 03). Ein Blatt A4 wird dreimal gefaltet, sodass acht Felder entstehen. In acht Minuten wird in jedes Feld eine Skizze gezeichnet, also eine Minute pro Idee. Der Zeitdruck verhindert, dass man an einer Idee hängen bleibt, und zwingt dazu, nach den naheliegenden Ideen weiterzudenken. Die Übung „Ideen-Sprint“ in diesem Modul begleitet Sie mit einem Timer.'
      ] },
      { h: 'Storyboard', p: [
        'Wenn eine Gestaltung einen Ablauf hat, reicht ein einzelnes Bild nicht. Ein <b>Storyboard</b> zeigt die wichtigsten Momente in einer Folge von Feldern, ähnlich einem Comic. Es stammt aus dem Film, wird aber auch für Animationen, Social-Media-Clips, Scrollytelling und Interaktionen genutzt: Was sieht eine Person zuerst, was passiert, wenn sie scrollt oder tippt? Im Mensa-Beispiel könnte ein Storyboard zeigen, wie jemand am Eingang den Aufsteller sieht, an der Theke probiert und am Tisch das Rätsel löst. Dramaturgie und Storyboards vertiefen Sie in <a href="../storytelling/">Storytelling</a> und <a href="../scrollytelling/">Scrollytelling mit Figma</a>.'
      ] },
      { h: 'Wireframe, Mockup und Style Tiles', p: [
        'Für digitale Medien gibt es eigene Stufen. Ein <b>Wireframe</b> zeigt Aufbau und Inhalte einer Seite in Graustufen, ohne Farben und Bilder. Ein <b>Mockup</b> zeigt das visuelle Erscheinungsbild, oft eingesetzt in ein Gerät oder eine Umgebung. Samantha Warren schlug um 2012 <b>Style Tiles</b> vor: eine Tafel mit Farben, Schriften, Bildstil und Bedienelementen, mit der sich die Gestaltungsrichtung abstimmen lässt, bevor ganze Seiten entworfen werden. Sie stehen zwischen Moodboard und Mockup. Raster und Komponenten vertiefen Sie in <a href="../layout-raster/">Layout und Raster</a> und <a href="../designsysteme/">Designsysteme &amp; Styleguides</a>.'
      ] },
      { h: 'Sketchnotes', p: [
        'Visuelles Denken hilft nicht nur beim Entwerfen. <b>Sketchnotes</b> sind Mitschriften aus Text, Symbolen, Rahmen und Pfeilen, wie sie Mike Rohde (2013) beschrieben hat. Sie eignen sich für Vorlesungen, Briefinggespräche und Workshops. Wer Inhalte beim Zuhören in Bilder übersetzt, muss sie verdichten und versteht sie dadurch oft besser. Dasselbe Repertoire aus Grundformen trägt also durch das ganze Studium.'
      ] }
    ],
    task: { title: 'Ihre Thumbnails', text: 'Nehmen Sie ein Blatt Papier und einen Stift. Wählen Sie eine Idee aus den Kapiteln 05 bis 07 oder aus Ihrem eigenen Projekt.', fields: ['Zeichnen Sie acht Thumbnails im richtigen Seitenverhältnis. Beschreiben Sie hier kurz die zwei, die Sie weiterverfolgen, und warum.', 'Was haben Sie beim Zeichnen entdeckt, das Sie vorher nicht geplant hatten?', 'Welche Stufe kommt als Nächstes, und wer soll sie sehen?'] },
    merke: [
      'Skizzieren ist Denken: Beim Betrachten der eigenen Skizze entdeckt man Neues (Schön und Wiggins 1992, Goldschmidt 1991).',
      'Skizzen regen an und erkunden, Prototypen beschreiben und prüfen (Buxton 2007).',
      'Entwurfsstufen: Thumbnail, Scribble, Rough, Reinzeichnung. Je früher die Stufe, desto billiger sind Änderungen.',
      'Mehrere Entwürfe parallel führen zu besseren und vielfältigeren Ergebnissen als ein Entwurf nacheinander (Dow und andere 2010).',
      'Crazy 8s: acht Skizzen in acht Minuten. Storyboards zeigen Abläufe, Wireframes und Style Tiles strukturieren digitale Entwürfe.'
    ]
  },
  {
    id: 'bewerten', title: 'Bewerten und Auswählen', period: 'Auswählen', icon: 'scale',
    lead: 'Dot-Voting, Aufwand-Wirkungs-Matrix und Nutzwertanalyse helfen, sich begründet für eine Idee zu entscheiden, statt nach Geschmack. Dazu gehört auch, gutes Feedback zu geben und typische Denkfehler bei der Auswahl zu kennen.',
    sections: [
      { h: 'Vom Sammeln zum Entscheiden', p: [
        'Nach den Kapiteln 05 bis 08 liegen viele Ideen und Skizzen auf dem Tisch. Jetzt beginnt das konvergente Denken aus Kapitel 02: Die Auswahl wird enger, bis eine Richtung feststeht. Diese Phase wird oft unterschätzt. Wer gut sammelt, aber schlecht auswählt, verschenkt die beste Idee.',
        'Die wichtigste Grundlage sind <b>Kriterien</b>. Sie stammen aus dem Briefing und dem Re-Briefing (Kapitel 04): Zielgruppe, Ziel, Kernbotschaft, Budget, Termine. Legen Sie die Kriterien fest, <b>bevor</b> Sie die Ideen bewerten. Sonst passt man die Kriterien unbewusst an die Lieblingsidee an.'
      ] },
      { h: 'Vorauswahl mit Dot-Voting', p: [
        'Beim <b>Dot-Voting</b>, der Punktabstimmung, bekommt jede Person einige Klebepunkte, etwa drei, und verteilt sie auf die Ideen an der Wand. Es lassen sich auch mehrere Punkte auf eine Idee kleben. Nach wenigen Minuten ist sichtbar, wo die Gruppe Potenzial sieht. Im Design Sprint (Kapitel 03) entsteht so eine „Heatmap“, und eine entscheidende Person setzt am Ende einen Sonderpunkt.',
        'Damit niemand dem Vorbild anderer folgt, wird still und gleichzeitig abgestimmt. Wichtig ist außerdem: Dot-Voting zeigt Vorlieben, keine Begründungen. Es eignet sich für die Vorauswahl aus vielen Ideen, nicht für die endgültige Entscheidung.'
      ] },
      { h: 'Die Aufwand-Wirkungs-Matrix', p: [
        'Die Matrix ordnet Ideen nach zwei Fragen: Wie groß ist der <b>Aufwand</b>, und wie groß ist die erwartete <b>Wirkung</b>? Es entstehen vier Felder. <b>Schnelle Gewinne</b> haben viel Wirkung bei wenig Aufwand und bieten sich oft für den Anfang an. Vorrang vor strategisch wichtigen Vorhaben haben sie damit nicht automatisch. <b>Große Vorhaben</b> wirken stark, brauchen aber Planung. <b>Kleinigkeiten</b> kosten wenig und bringen wenig, sie können nebenbei passieren. <b>Zeitfresser</b> kosten viel und bringen wenig und werden meist verworfen.'
      ] },
      { h: 'Probieren Sie es aus: Ideen in der Matrix', p: ['Fünf Ideen aus den bisherigen Kapiteln sind schon eingeordnet. Verschieben Sie Aufwand und Wirkung, wenn Sie sie anders einschätzen, und beobachten Sie, in welches Feld eine Idee wandert.'], demo: 'matrix' },
      { h: 'Die Nutzwertanalyse', p: [
        'Für die endgültige Entscheidung zwischen wenigen Ideen eignet sich die <b>Nutzwertanalyse</b>, im deutschsprachigen Raum vor allem durch Christof Zangemeister (1970) bekannt. Sie läuft in vier Schritten ab:'
      ], list: [
        '<b>Kriterien festlegen</b>, etwa Aufmerksamkeit, Passung zur Zielgruppe, Kosten und Originalität.',
        '<b>Kriterien gewichten</b>, sodass die Gewichte zusammen 100 Prozent ergeben.',
        '<b>Jede Idee je Kriterium bewerten</b>, etwa auf einer Skala von 1 bis 5.',
        '<b>Gewichtete Summe bilden</b>: Bewertung mal Gewicht, über alle Kriterien addiert. Die Idee mit dem höchsten Nutzwert liegt vorn.'
      ] },
      { h: 'Probieren Sie es aus: Gewichte verschieben', p: ['Drei Ideen sind schon bewertet. Verändern Sie nur die Gewichte und beobachten Sie, wie sich die Rangfolge ändert. Daran sehen Sie, wie stark die Gewichtung das Ergebnis prägt; Bewertungsskala und Bewertungen wirken mit ihr zusammen. Sie gehört deshalb offen auf den Tisch und sollte mit dem Briefing begründet werden.'], demo: 'nutzwert' },
      { h: 'Plus, Minus, Interessant', p: [
        'Eine schnelle Alternative ist <b>PMI</b> von Edward de Bono. Zu einer Idee notiert man in drei Spalten, was dafür spricht (Plus), was dagegen spricht (Minus) und was interessant ist, also weder gut noch schlecht, aber bemerkenswert. Die dritte Spalte ist der eigentliche Gewinn: Sie hält Gedanken fest, die bei einem schnellen Ja oder Nein verloren gingen, und führt oft zu Weiterentwicklungen.'
      ] },
      { h: 'Feedback und Design-Kritik', p: [
        'In Agentur und Studium wird über Entwürfe gemeinsam gesprochen, in der Design-Kritik oder einfach „Crit“. Gutes Feedback bezieht sich auf die Kriterien der Aufgabe, nicht auf den persönlichen Geschmack. Statt „gefällt mir nicht“ heißt es dann etwa: „Die Überschrift ist aus drei Metern Entfernung schwer lesbar, die Zielgruppe läuft aber mit dem Tablett vorbei.“',
        'Ein bewährtes Format aus der Stanford d.school sind drei Satzanfänge: <b>Ich mag …</b> (was funktioniert), <b>Ich wünsche mir …</b> (was fehlt oder stört) und <b>Was wäre, wenn …</b> (eine neue Möglichkeit). Hilfreich ist auch eine feste Reihenfolge, wie sie Edmund Feldman für die Betrachtung von Kunstwerken vorschlug: erst beschreiben, was zu sehen ist, dann analysieren, wie es gemacht ist, dann deuten, was es aussagt, und erst zum Schluss bewerten.'
      ], list: [
        'Die Person, die den Entwurf zeigt, hört zuerst zu und erklärt erst danach.',
        'Kritik gilt dem Entwurf, nicht der Person.',
        'Fragen sind oft hilfreicher als Urteile: „Was soll man zuerst sehen?“',
        'Notieren statt verteidigen: Was mit dem Feedback passiert, wird später entschieden.'
      ] },
      { h: 'Typische Fehler bei der Auswahl', p: ['Auch mit guten Methoden urteilen Menschen nicht neutral. Einige Verzerrungen sind bei der Auswahl von Ideen besonders häufig. Rietzschel, Nijstad und Stroebe (2006) zeigten zum Beispiel, dass Menschen beim Auswählen oft nicht die originellsten Ideen wählen, sondern eher vertraute und sicher machbare.'], table: {
        head: ['Fehler', 'Was passiert', 'Gegenmittel'],
        rows: [
          ['Vorliebe für das Vertraute', 'Originelle Ideen fallen durch, weil sie riskanter wirken.', 'Originalität als eigenes Kriterium gewichten, mindestens eine mutige Variante weiterverfolgen'],
          ['Ankereffekt', 'Die erste genannte Idee oder Zahl prägt alle weiteren Urteile (Tversky und Kahneman 1974).', 'Still und unabhängig bewerten, bevor diskutiert wird'],
          ['IKEA-Effekt', 'Was man selbst gemacht hat, schätzt man höher ein (Norton, Mochon und Ariely 2012).', 'Ideen anonym oder von anderen bewerten lassen'],
          ['Halo-Effekt', 'Ein auffälliges Merkmal überstrahlt alles andere, etwa eine schöne Darstellung (Thorndike 1920).', 'Alle Ideen im gleichen Detailgrad zeigen, Kriterien einzeln bewerten'],
          ['Gruppendenken', 'Die Gruppe sucht Einigkeit und unterdrückt Zweifel (Janis 1972).', 'Eine Person übernimmt bewusst die Gegenrolle, etwa mit dem schwarzen Hut aus Kapitel 06']
        ] } },
      { h: 'Die Entscheidung begründen', p: [
        'Am Ende steht eine Begründung, die auch Menschen überzeugt, die nicht dabei waren. Ein einfacher Aufbau ist: <i>Wir empfehlen Idee X, weil sie Kriterium A und B aus dem Briefing am besten erfüllt. Ihre Schwäche bei C lösen wir durch D.</i> In der Präsentation zeigen viele Agenturen zwei oder drei Varianten mit einer klaren Empfehlung. So hat die Kundschaft eine echte Wahl, und die Empfehlung bleibt nachvollziehbar.'
      ] }
    ],
    task: { title: 'Ihre Auswahl', text: 'Nehmen Sie drei Ideen aus Ihrem Projekt oder aus den Kapiteln 05 bis 08.', fields: ['Vier Kriterien aus dem Briefing und ihre Gewichtung in Prozent', 'Bewertung der drei Ideen von 1 bis 5 je Kriterium und die gewichteten Summen', 'Ihre Begründung in zwei Sätzen: Wir empfehlen …, weil …'] },
    merke: [
      'Kriterien kommen aus dem Briefing und werden vor der Bewertung festgelegt.',
      'Dot-Voting eignet sich für die Vorauswahl, nicht für die Begründung. Still und gleichzeitig abstimmen.',
      'Aufwand-Wirkungs-Matrix: schnelle Gewinne, große Vorhaben, Kleinigkeiten, Zeitfresser.',
      'Nutzwertanalyse: Kriterien, Gewichte, Bewertung, gewichtete Summe. Gewichte, Skalen und Bewertungen wirken zusammen; die Gewichtung prägt das Ergebnis besonders.',
      'Feedback bezieht sich auf Kriterien: Ich mag, ich wünsche mir, was wäre, wenn. Erst beschreiben, dann bewerten.',
      'Menschen wählen gern das Vertraute und das Eigene. Bewerten Sie still, anonym und mit Originalität als Kriterium.'
    ]
  },
  {
    id: 'team', title: 'Team, Workshop und KI', period: 'Praxis', icon: 'people',
    lead: 'Wie Sie einen Kreativworkshop moderieren, mit Blockaden umgehen und KI als Sparringspartner nutzen, ohne dass alle Ideen gleich aussehen. Das letzte Kapitel bringt die Methoden aus dem ganzen Modul in die Praxis.',
    sections: [
      { h: 'Kreativität im Team', p: [
        'Gestaltung entsteht selten allein. Teams bringen unterschiedliches Wissen und unterschiedliche Blickwinkel zusammen, und genau daraus entstehen oft die überraschenden Verbindungen. Damit das gelingt, müssen sich alle trauen, auch unfertige Ideen auszusprechen. Amy Edmondson (1999) nannte diese Voraussetzung <b>psychologische Sicherheit</b>: das gemeinsame Gefühl, dass man im Team Fragen stellen, Fehler zugeben und ungewöhnliche Vorschläge machen kann, ohne bloßgestellt zu werden. In ihren Studien lernten Teams mit hoher psychologischer Sicherheit mehr und arbeiteten besser.',
        'Viele Methoden aus diesem Modul schaffen genau diese Sicherheit durch Struktur: stilles Schreiben vor dem Sprechen (Kapitel 05), getrennte Rollen (Kapitel 06), anonyme oder gleichzeitige Bewertung (Kapitel 09). Die Moderation sorgt dafür, dass die Regeln gelten.'
      ] },
      { h: 'Einen Kreativworkshop moderieren', p: [
        'Ein Kreativworkshop folgt im Kleinen dem Doppeldiamanten: erst die Aufgabe klären, dann öffnen, dann schließen. Die <b>Moderation</b> plant den Ablauf, erklärt die Methoden, achtet auf die Zeit und sorgt dafür, dass alle zu Wort kommen. Sie bringt selbst keine Ideen ein und bewertet nicht. Das ist schwer, wenn man selbst Teil des Projekts ist, und deshalb oft eine eigene Rolle.'
      ], list: [
        '<b>Moderation:</b> leitet durch den Ablauf, bleibt inhaltlich neutral.',
        '<b>Zeitwache:</b> achtet auf das <b>Timeboxing</b>, also feste Zeiten für jeden Schritt.',
        '<b>Protokoll:</b> hält Ergebnisse fest, am einfachsten mit Fotos der Wände.',
        '<b>Entscheidungsperson:</b> trifft am Ende die Wahl, etwa die Kundschaft oder die Projektleitung.',
        '<b>Teilnehmende:</b> möglichst gemischt, ideal sind vier bis acht Personen.'
      ] },
      { h: 'Probieren Sie es aus: ein Workshop in 90 Minuten', p: ['Die Leiste zeigt einen typischen Ablauf für die Mensa-Aufgabe. Die Kurve darüber zeigt, wann sich der Ideenraum öffnet und wann er sich schließt. Wählen Sie einen Block für die Details. In der Übung „Workshop planen“ bauen Sie später Ihren eigenen Ablauf.'], demo: 'workshop' },
      { h: 'Kreative Blockaden lösen', p: [
        'Jede Person kennt Momente, in denen nichts mehr geht. Die Ursachen sind verschieden, und deshalb helfen verschiedene Mittel. Ein überraschendes Gegenmittel sind <b>Einschränkungen</b>. Die Psychologin Patricia Stokes (2005) zeigte an Beispielen aus Kunst und Wissenschaft, wie gezielte Beschränkungen zu neuen Lösungen führen. Bekannt ist die Anekdote, dass Dr. Seuss „Green Eggs and Ham“ schrieb, nachdem sein Verleger mit ihm gewettet hatte, er schaffe kein Buch mit nur 50 verschiedenen Wörtern. Eine Vorgabe wie „nur Typografie“ oder „nur zwei Farben“ kann deshalb befreien.'
      ], table: {
        head: ['Blockade', 'Woran man sie erkennt', 'Was hilft'],
        rows: [
          ['Leeres Blatt', 'Man weiß nicht, wo man anfangen soll.', 'Reizwort ziehen, mit einer schlechten Idee beginnen, Kopfstandmethode'],
          ['Perfektionismus', 'Jede Skizze wird sofort verworfen, weil sie nicht gut genug ist.', 'Thumbnails mit Zeitlimit, Crazy 8s, bewusst „hässlich“ skizzieren'],
          ['Fixierung', 'Alle Ideen ähneln der ersten oder einem Vorbild.', 'Morphologischer Kasten, SCAMPER, Referenzen weglegen'],
          ['Angst vor Bewertung', 'Ideen werden zurückgehalten.', 'Brainwriting statt Brainstorming, anonym sammeln'],
          ['Erschöpfung', 'Es fällt nichts mehr ein, obwohl man lange daran sitzt.', 'Pause und Inkubation, Ortswechsel, eine Nacht darüber schlafen'],
          ['Zu viel Freiheit', 'Alles ist möglich, nichts wird konkret.', 'Einschränkung setzen: Format, Farbe, Material, Zeit']
        ] } },
      { h: 'KI als Sparringspartner', p: [
        'Generative KI kann in jeder Phase des Gestaltungsprozesses helfen. Sie fasst Recherchen zusammen, schlägt Fragen vor, erzeugt in Sekunden Dutzende Ideenvarianten, simuliert Perspektiven wie die Denkhüte oder eine Persona und liefert Bildideen für ein Moodboard. Damit ist sie ein starkes Werkzeug für das divergente Denken.',
        'Die Forschung zeigt aber auch Risiken. Anil Doshi und Oliver Hauser (2024) ließen Menschen kurze Geschichten schreiben, ein Teil durfte Ideen einer KI nutzen. Die Geschichten mit KI-Hilfe wurden im Einzelnen als kreativer bewertet, besonders bei weniger geübten Schreibenden. Sie ähnelten einander aber stärker: Die Vielfalt der Gruppe insgesamt nahm ab. Eine Studie von Wadinambiarachchi und Kollegen (2024) fand bei Entwurfsaufgaben, dass die Arbeit mit einem KI-Bildgenerator die Fixierung auf Beispiele verstärken und zu weniger, ähnlicheren Ideen führen kann. Das ist die Fixierung aus Kapitel 01 in neuer Form.',
        'Wann KI den Lösungsraum erweitert und wann sie ihn verengt, wie belastbar die Studien dazu sind und wie Sie gestalterisch eigenständig bleiben, vertieft das Modul <a href="../kreativitaet-ki/">02 · Kreativität &amp; KI</a> mit acht Laboren.',
      ] },
      { h: 'Probieren Sie es aus: Mensch und KI im Prozess', p: ['Wählen Sie eine Phase des Doppeldiamanten und sehen Sie, wobei KI helfen kann, was beim Menschen bleibt und worauf Sie achten sollten.'], demo: 'ki' },
      { h: 'Regeln für die Arbeit mit KI', list: [
        '<b>Erst selbst, dann KI.</b> Sammeln Sie zuerst eigene Ideen, wie beim Brainwriting. So bleibt Ihre Perspektive erhalten, und die KI ergänzt statt zu ersetzen.',
        '<b>Kontext geben.</b> Ein guter Prompt enthält das Briefing: Zielgruppe, Ziel, Tonalität, Einschränkungen. Wie Sie Prompts aufbauen, zeigt das Modul <a href="../ux-ki/">UX &amp; KI</a>.',
        '<b>Menge nutzen, Auswahl behalten.</b> KI eignet sich zum Öffnen. Auswählen, Begründen und Verantworten bleiben Ihre Aufgaben.',
        '<b>Gegen Gleichförmigkeit arbeiten.</b> Fragen Sie gezielt nach ungewöhnlichen Varianten, kombinieren Sie KI-Ideen mit Reizwörtern oder dem Morphologischen Kasten.',
        '<b>Prüfen.</b> KI erfindet Fakten, Zahlen und Quellen. Alles, was in die Gestaltung oder die Begründung einfließt, muss stimmen.',
        '<b>Offenlegen.</b> Halten Sie fest, wo und wie Sie KI eingesetzt haben, wie es die Regeln Ihrer Hochschule und Ihrer Auftraggebenden verlangen.'
      ] },
      { h: 'Recht und Kennzeichnung', p: [
        'Das deutsche Urheberrecht schützt nur „persönliche geistige Schöpfungen“ (§ 2 Abs. 2 UrhG). Was eine KI ohne nennenswerten menschlichen Gestaltungsanteil erzeugt, ist deshalb nach überwiegender Auffassung nicht urheberrechtlich geschützt. Das heißt auch: Andere dürfen es unter Umständen ebenfalls nutzen. Wie viel eigener Anteil nötig ist, damit ein Werk mit KI-Unterstützung geschützt ist, wird noch diskutiert. Prüfen Sie außerdem die Nutzungsbedingungen des Werkzeugs, besonders für kommerzielle Aufträge.',
        'Die europäische KI-Verordnung (AI Act) regelt in Art. 50 zweierlei: Anbieter generativer KI-Systeme müssen Ausgaben maschinenlesbar als künstlich markieren, und wer Deepfakes veröffentlicht, also KI-Bilder, -Videos oder -Töne, die realen Personen, Orten oder Ereignissen ähneln und fälschlich echt wirken würden, muss sie offenlegen. Eine sichtbare Kennzeichnung jedes KI-Bildes schreibt das Gesetz nicht vor. Viele Hochschulen und Agenturen verlangen darüber hinaus, jede KI-Nutzung offenzulegen. Die Lern-Apps dieser Reihe kennzeichnen KI-Bilder deshalb mit einem Hinweis. Rechtliche Hinweise in diesem Modul sind eine Lernhilfe, keine Rechtsberatung.'
      ] },
      { h: 'Rückblick: der Weg durch das Modul', p: [
        'Sie kennen jetzt den ganzen Weg: Kreativität verstehen (Kapitel 01 und 02), einen Prozess wählen (03), die Aufgabe klären (04), Ideen intuitiv, aus anderen Perspektiven und systematisch finden (05 bis 07), sie sichtbar machen (08), begründet auswählen (09) und all das im Team und mit KI organisieren (10). In den Übungen wenden Sie die Methoden selbst an. Keine Methode garantiert eine gute Idee. Aber wer viele Methoden kennt, findet aus fast jeder Sackgasse wieder heraus.'
      ] }
    ],
    task: { title: 'Ihr Werkzeugkasten', text: 'Denken Sie an Ihr nächstes Projekt mit einem Team.', fields: ['Skizzieren Sie einen Workshop von 60 Minuten: Blöcke, Methoden, Zeiten', 'Welche Rolle übernehmen Sie, und wer entscheidet am Ende?', 'Ihre drei persönlichen Regeln für die Arbeit mit KI'] },
    merke: [
      'Psychologische Sicherheit (Edmondson 1999) ist die Grundlage für Kreativität im Team. Struktur schafft Sicherheit.',
      'Ein Workshop folgt im Kleinen dem Doppeldiamanten. Die Moderation leitet, bleibt neutral und hält die Zeit.',
      'Blockaden haben verschiedene Ursachen. Einschränkungen können befreien (Stokes 2005).',
      'KI steigert oft die einzelne Idee, kann aber die Vielfalt verringern und Fixierung verstärken (Doshi und Hauser 2024, Wadinambiarachchi und andere 2024).',
      'Erst selbst, dann KI. KI öffnet, der Mensch wählt aus, begründet und trägt die Verantwortung.',
      'Rein KI-erzeugte Inhalte sind meist nicht urheberrechtlich geschützt. Der AI Act verlangt die Kennzeichnung täuschend echter KI-Inhalte.'
    ]
  }
];

/* Demo Kapitel 01: [Idee, Stufe] in typischer Entstehungsreihenfolge. Stufe: 0 naheliegend, 1 variiert, 2 überraschend */
export const ideenReihe = [
  ['Sonne, Palmen und ein Cocktailglas', 0],
  ['Ein Liegestuhl am Strand', 0],
  ['Fröhliche Menschen tanzen vor einer Bühne', 0],
  ['Das Datum groß in Gelb auf Blau', 0],
  ['Ein Eis am Stiel mit dem Hochschullogo', 1],
  ['Ein Scheinwerferkegel, in dem das Programm steht', 0],
  ['Konfetti aus den Buchstaben des Hochschulnamens', 1],
  ['Der Campusplan als Schatzkarte zum Fest', 1],
  ['Hörsaalbänke, die sich in eine Liegewiese verwandeln', 1],
  ['Das Plakat schmilzt nach unten weg wie Eis in der Sonne', 2],
  ['Ein Stundenplan, in dem jedes Feld „Sommerfest“ heißt', 2],
  ['Ein Thermometer, das statt Grad die Uhrzeiten des Programms zeigt', 1],
  ['Eine Klausur mit nur einer Frage: „Kommen Sie?“', 2],
  ['Ein Mensatablett als Bühne, Besteck als Mikrofone', 2],
  ['Ein leeres Plakat, auf dem der Text nur als Sonnenbrand-Abdruck erscheint', 2],
  ['Ein QR-Code aus Liegestühlen, von oben fotografiert', 2]
];
export const stufen = ['naheliegend', 'variiert', 'überraschend'];

/* Demo Kapitel 02: sammeln, ordnen, entscheiden. Ideen mit Gruppenindex, in der Reihenfolge des Sammelns */
export const denkGruppen = ['Wortspiele mit dem Studium', 'Ort und Architektur', 'Zeit und Rhythmus'];
export const denkIdeen = [
  ['Credit Point', 0], ['Der Lichthof', 1], ['Pause 10:15', 2], ['Kaffee Klausur', 0],
  ['Fensterbank', 1], ['Akademisches Viertel', 2], ['Das Repetitorium', 0], ['Erdgeschoss Süd', 1],
  ['Semesterferien', 2], ['Café Prüfungsamt', 0], ['Treppenhaus', 1], ['Nachtschicht', 2]
];
export const denkKriterien = ['kurz und merkbar', 'passt zur Hochschule', 'lässt sich gut bebildern'];
/* [Name, erfüllte Kriterien, Bildidee] */
export const denkAuswahl = [
  ['Credit Point', [true, true, false], 'Ein Kaffeebecher als Punkt auf einer Notenskala'],
  ['Der Lichthof', [true, false, true], 'Sonnenlicht fällt durch ein Glasdach auf eine Tasse'],
  ['Akademisches Viertel', [true, true, true], 'Eine Uhr, auf der die Viertelstunde nach der vollen Stunde als Kaffeefleck markiert ist']
];

/* Demo Kapitel 03: Phasen des Double Diamond */
export const ddPhasen = [
  { id: 'discover', en: 'Discover', de: 'Entdecken', modus: 'divergent', raum: 'Problemraum',
    frage: 'Worum geht es wirklich, und wen betrifft es?',
    tun: 'Briefing lesen, Zielgruppe befragen und beobachten, Wettbewerb und Trends recherchieren, Moodboards sammeln.',
    methoden: [['W-Fragen und Re-Briefing', 'briefing'], ['Moodboard', 'briefing'], ['Mindmap', 'intuitiv']] },
  { id: 'define', en: 'Define', de: 'Definieren', modus: 'konvergent', raum: 'Problemraum',
    frage: 'Welche Aufgabe lösen wir genau?',
    tun: 'Erkenntnisse ordnen, Zielgruppe schärfen, die Aufgabe als „Wie könnten wir …?“-Frage formulieren, Kriterien für die spätere Auswahl festlegen.',
    methoden: [['„Wie könnten wir …?“-Fragen', 'briefing'], ['Clustern', 'intuitiv']] },
  { id: 'develop', en: 'Develop', de: 'Entwickeln', modus: 'divergent', raum: 'Lösungsraum',
    frage: 'Welche Lösungen sind denkbar?',
    tun: 'Viele Ideen sammeln, Perspektiven wechseln, systematisch variieren, Thumbnails und Scribbles zeichnen.',
    methoden: [['Brainwriting 6-3-5', 'intuitiv'], ['Walt-Disney-Methode', 'perspektive'], ['Morphologischer Kasten', 'systematisch'], ['Crazy 8s', 'visuell']] },
  { id: 'deliver', en: 'Deliver', de: 'Umsetzen', modus: 'konvergent', raum: 'Lösungsraum',
    frage: 'Welche Lösung setzen wir um, und funktioniert sie?',
    tun: 'Ideen bewerten und auswählen, Entwürfe ausarbeiten, testen, Feedback einarbeiten, Reinzeichnung und Übergabe.',
    methoden: [['Dot-Voting', 'bewerten'], ['Nutzwertanalyse', 'bewerten'], ['Entwurfsstufen', 'visuell']] }
];
/* Modelle mit Phasen als [Name, erste Spalte, letzte Spalte] im Raster der vier Diamant-Phasen (1 bis 4). Zuordnung ungefähr. */
export const ddModelle = [
  { id: 'dd', name: 'Double Diamond', phasen: [['Discover', 1, 1], ['Define', 2, 2], ['Develop', 3, 3], ['Deliver', 4, 4]] },
  { id: 'hpi', name: 'Design Thinking (HPI)', phasen: [['Verstehen', 1, 1], ['Beobachten', 1, 1], ['Sichtweise definieren', 2, 2], ['Ideen finden', 3, 3], ['Prototypen entwickeln', 3, 4], ['Testen', 4, 4]] },
  { id: 'sprint', name: 'Design Sprint', phasen: [['Mo · Verstehen, Ziel', 1, 2], ['Di · Skizzieren', 3, 3], ['Mi · Entscheiden', 4, 4], ['Do · Prototyp', 4, 4], ['Fr · Testen', 4, 4]] },
  { id: 'agentur', name: 'Agenturablauf', phasen: [['Briefing und Recherche', 1, 1], ['Re-Briefing, Konzept', 2, 2], ['Scribbles, Entwürfe', 3, 3], ['Präsentation, Reinzeichnung', 4, 4]] }
];

/* Demo Kapitel 04: Briefing-Check. Bewertung: drin, vage, fehlt */
export const briefingText = 'Das Studierendenwerk möchte das neue vegetarische Tagesgericht bekannter machen. Zielgruppe sind die Studierenden. Das Plakat soll modern und frisch wirken. Das Logo des Studierendenwerks muss enthalten sein. Abgabe der Druckdaten in zwei Wochen.';
export const briefingUrteile = [['drin', 'steht drin'], ['vage', 'zu vage'], ['fehlt', 'fehlt']];
/* [Baustein, richtiges Urteil, Erklärung] */
export const briefingCheck = [
  ['Ausgangslage', 'fehlt', 'Warum ist das Gericht unbekannt, seit wann gibt es es, was wurde schon versucht? Dazu steht nichts im Text.'],
  ['Ziel', 'vage', '„Bekannter machen“ ist eine Richtung, aber kein prüfbares Ziel. Bekannter bei wem, und um wie viel?'],
  ['Zielgruppe', 'vage', '„Die Studierenden“ sind fast alle. Wer isst schon vegetarisch, wen will man zusätzlich gewinnen?'],
  ['Kernbotschaft', 'fehlt', 'Was sollen die Menschen über das Gericht denken? Günstig, schnell, lecker, nachhaltig? Das bleibt offen.'],
  ['Tonalität', 'drin', '„Modern und frisch“ ist knapp, gibt aber eine Richtung vor. Im Re-Briefing lässt sie sich mit einem Moodboard schärfen.'],
  ['Pflichtelemente', 'drin', 'Das Logo ist genannt. Fragen Sie trotzdem nach, ob weitere Pflichtangaben dazugehören, etwa Preis oder Allergene.'],
  ['Format und Medien', 'vage', 'Ein Plakat ist genannt, aber nicht Größe, Anzahl und Ort. Und ist ein Plakat überhaupt das richtige Mittel?'],
  ['Budget', 'fehlt', 'Ohne Budget wissen Sie nicht, ob Fotoproduktion, Sonderfarben oder viele Plakate möglich sind.'],
  ['Termine', 'drin', 'Der Abgabetermin steht fest. Zwischentermine für Entwürfe und Freigabe fehlen allerdings.'],
  ['Ansprechperson', 'fehlt', 'Wer beantwortet Rückfragen, und wer gibt die Entwürfe frei? Das sollte vor dem Start geklärt sein.']
];

/* Demo Kapitel 04: Weite der „Wie könnten wir …?“-Frage. [Frage, Einschätzung, Erklärung, Lösungsbeispiele, Breite des Lösungsraums 0 bis 1] */
export const weiteStufen = [
  ['Wie könnten wir ein grünes Plakat mit dem Wort „Veggie“ neben die Kasse hängen?', 'zu eng', 'Die Lösung steht schon fest: Medium, Farbe, Wort und Ort. Es bleibt nur noch die Ausführung.', ['das grüne Plakat'], 0.08],
  ['Wie könnten wir ein Plakat für das vegetarische Tagesgericht gestalten?', 'eng', 'Das Ziel fehlt, das Medium ist vorgegeben. Vielleicht wäre ein Hinweis direkt an der Ausgabe wirksamer als ein Plakat.', ['Plakat mit Foto', 'Plakat mit Illustration', 'Typoplakat'], 0.25],
  ['Wie könnten wir Studierende in der Mittagspause neugierig auf das vegetarische Gericht machen?', 'passend', 'Nutzergruppe, Situation und Wirkung sind klar, die Lösung ist offen. Damit lässt sich gut arbeiten.', ['Probierhäppchen an der Ausgabe', 'Tablett-Aufsteller mit Frage', 'Duft und Licht an der Theke', 'Plakat mit Rätsel', 'Story auf Instagram'], 0.55],
  ['Wie könnten wir die Ernährung der Studierenden gesünder machen?', 'weit', 'Ein wichtiges Thema, aber größer als der Auftrag. Das Tagesgericht ist nur noch ein Baustein unter vielen.', ['Kochkurse', 'Neue Speisekarte', 'Ernährungs-App', 'Obst in Hörsälen', 'Kampagne', 'Preissenkung'], 0.8],
  ['Wie könnten wir die Welt nachhaltiger machen?', 'zu weit', 'Keine Richtung, kein Bezug zur Mensa. Alles und nichts ist eine Lösung.', ['…'], 1]
];

/* Demo Kapitel 05: Reizwörter [Wort, Merkmale, Beispielidee für die Mensa-Aufgabe] */
export const reizwoerter = [
  ['Leuchtturm', ['weithin sichtbar', 'gibt Orientierung', 'dreht sich'], 'Ein drehendes Licht über der Ausgabe markiert jeden Tag das vegetarische Gericht.'],
  ['Bahnhof', ['Anzeigetafel', 'Abfahrtszeiten', 'Gleise'], 'Eine Anzeige wie am Bahnsteig: „Nächste Abfahrt Veggie: 11:30 Uhr, Ausgabe 2“.'],
  ['Schatzkiste', ['verborgen', 'Schlüssel', 'Überraschung'], 'Das Gericht wird als Überraschung angekündigt. Was drin ist, verrät erst die Ausgabe.'],
  ['Wetterbericht', ['Vorhersage', 'Symbole', 'jeden Tag'], 'Eine Speiseplan-Vorhersage mit Wettersymbolen: heute sonnig-würzig, morgen mild.'],
  ['Fußball', ['Mannschaften', 'Tabelle', 'Fans'], 'Eine Tabelle, in der die Fachschaften um die meisten vegetarischen Bestellungen spielen.'],
  ['Museum', ['Exponat', 'Schild', 'Führung'], 'Das Gericht steht wie ein Kunstwerk auf einem Sockel, mit Museumsschild zu den Zutaten.'],
  ['Kino', ['Trailer', 'Vorpremiere', 'Popcorn'], 'Ein Trailer von 15 Sekunden auf dem Bildschirm über der Ausgabe, jeden Morgen neu.'],
  ['Garten', ['wachsen', 'Jahreszeiten', 'Erde'], 'Ein Kärtchen auf jedem Tablett erzählt, woher das Gemüse kommt und wann es geerntet wurde.'],
  ['Ampel', ['Rot, Gelb, Grün', 'Signal', 'warten'], 'Eine kleine Ampel an der Theke zeigt, wie viele Portionen noch übrig sind.'],
  ['Postkarte', ['Grüße', 'Motiv', 'verschicken'], 'Zum Gericht gibt es eine Postkarte mit dem Rezept zum Mitnehmen und Weiterschicken.'],
  ['Rätsel', ['Frage', 'Lösung', 'Belohnung'], 'Ein Bilderrätsel auf dem Tablett-Aufsteller. Die Lösung ist eine Zutat des Gerichts.'],
  ['Konzert', ['Bühne', 'Zugabe', 'Setlist'], 'Die Zutaten des Tages werden wie die Setlist einer Band präsentiert, mit „Zugabe“ als Nachtisch.']
];

/* Demo Kapitel 05: Kopfstand [negative Idee, Umkehrung] */
export const kopfstand = [
  ['Das Gericht ganz hinten verstecken', 'Das Gericht als Erstes und auf Augenhöhe zeigen'],
  ['Die Zutaten nur auf Latein nennen', 'Kurz und appetitlich beschreiben, was drin ist'],
  ['Es teurer machen als das Fleischgericht', 'Den Preisvorteil sichtbar herausstellen'],
  ['Lange, belehrende Texte über Klimaschutz', 'Genuss in den Vordergrund, Nachhaltigkeit nur als Nebensatz'],
  ['Kein Bild, nur grauer Text auf grauem Grund', 'Ein appetitliches Foto oder eine Illustration'],
  ['Niemand darf vorher probieren', 'Probierhäppchen an der Ausgabe anbieten']
];

/* Demo Kapitel 06: Walt-Disney-Methode für die Idee „Probierhäppchen an der Ausgabe“ */
export const disneyRollen = [
  { id: 'traeumer', name: 'Träumer', ort: 'Stuhl 1 · offen, zurückgelehnt',
    fragen: ['Was wollen wir erreichen?', 'Wie sähe es im Idealfall aus?', 'Was wäre die größte, kühnste Version?'],
    aussage: 'Jeden Mittag steht eine Köchin an einem kleinen Stand und reicht Löffel mit dem Gericht. Es duftet, leise Musik läuft, und die Warteschlange wird zur Probierstation.' },
  { id: 'realist', name: 'Realist', ort: 'Stuhl 2 · aufrecht, am Tisch',
    fragen: ['Was brauchen wir dafür?', 'Wer macht was bis wann?', 'Was kostet es, und wie prüfen wir den Erfolg?'],
    aussage: 'Zwei Wochen lang von 11:30 bis 13 Uhr kleine Probierbecher an Ausgabe 2. Eine Aushilfe, etwa 30 Portionen am Tag. Wir zählen die Bestellungen vorher und nachher. Start am nächsten Montag.' },
  { id: 'kritiker', name: 'Kritiker', ort: 'Stuhl 3 · mit Abstand, Blick auf die beiden anderen',
    fragen: ['Was kann schiefgehen?', 'Was fehlt noch?', 'Erfüllt es das Ziel aus dem Briefing?'],
    aussage: 'Staut sich die Schlange an Ausgabe 2? Wie kennzeichnen wir Allergene? Und erreichen wir so auch die Studierenden, die nie an Ausgabe 2 vorbeikommen?',
    weiter: 'Zurück zum Träumer: Die Probierstation steht im Eingangsbereich, wo alle vorbeikommen, mit einem Schild zu den Allergenen. Neue Runde beim Realisten.' }
];

/* Demo Kapitel 06: Sechs Denkhüte für die Idee „Bilderrätsel auf dem Tablett-Aufsteller“ */
export const huete = [
  ['weiss', 'Weiß', 'Fakten und Informationen', 'Was wissen wir, was fehlt uns noch?', 'Es gibt 120 Tische mit Aufstellern. Wir wissen nicht, wie lange Studierende im Schnitt am Tisch sitzen.'],
  ['rot', 'Rot', 'Gefühle und Intuition', 'Wie fühlt sich das an, ganz ohne Begründung?', 'Macht mir Spaß. Ich fürchte aber, nach einer Woche ist es langweilig.'],
  ['schwarz', 'Schwarz', 'Risiken und Bedenken', 'Was spricht dagegen, was kann schiefgehen?', 'Wer das Rätsel nicht löst, fühlt sich vielleicht vorgeführt. Die Aufsteller werden schnell schmutzig.'],
  ['gelb', 'Gelb', 'Vorteile und Chancen', 'Was spricht dafür, welchen Nutzen hat es?', 'Es kostet wenig, gibt beim Essen Gesprächsstoff und macht neugierig auf das Gericht von morgen.'],
  ['gruen', 'Grün', 'Neue Ideen und Alternativen', 'Wie lässt es sich weiterentwickeln oder anders lösen?', 'Jede Woche ein neues Rätsel, die Lösung per QR-Code. Wer richtig rät, bekommt einen Nachtisch.'],
  ['blau', 'Blau', 'Überblick und Steuerung', 'Wo stehen wir, und was ist der nächste Schritt?', 'Wir testen zwei Wochen und zählen die Bestellungen. Als Nächstes sammeln wir mit dem grünen Hut Ideen gegen die Bedenken.']
];

/* Demo Kapitel 07: Morphologischer Kasten. Die erste Ausprägung jeder Zeile ist die naheliegende. */
export const kastenParameter = [
  ['Ort', ['Plakat am Eingang', 'Tablett-Aufsteller', 'Bildschirm über der Ausgabe', 'Bodenaufkleber vor der Theke']],
  ['Bildmotiv', ['das fertige Gericht', 'eine Zutat in Großaufnahme', 'Menschen beim Essen', 'ein Gegenstand aus der Mensa']],
  ['Bildstil', ['Foto', 'Illustration', 'Collage', 'nur Typografie']],
  ['Farbklima', ['frisches Grün', 'warme Erdtöne', 'knallige Komplementärfarben', 'Schwarz-Weiß mit einer Akzentfarbe']],
  ['Ansprache', ['Aufforderung', 'Frage', 'Wortspiel', 'Zahl oder Fakt']]
];

/* Demo Kapitel 07: SCAMPER am Plakat [Buchstabe, Begriff, Frage, Variante] */
export const scamper = [
  ['S', 'Ersetzen', 'Was lässt sich durch etwas anderes ersetzen?', 'Das Foto wird durch den echten Teller ersetzt: Das Gericht steht in einer beleuchteten Vitrine neben dem Eingang.'],
  ['C', 'Kombinieren', 'Was lässt sich verbinden?', 'Plakat und Wochenspeiseplan werden eins: Das Plakat zeigt die ganze Woche, das vegetarische Gericht ist jeden Tag hervorgehoben.'],
  ['A', 'Anpassen', 'Was lässt sich von anderswo übernehmen?', 'Das Prinzip des Filmplakats wird übernommen: Sterne und kurze Kritiken von Studierenden, „Der Überraschungserfolg des Semesters“.'],
  ['M', 'Verändern', 'Was wird anders, wenn es größer, kleiner oder anders geformt ist?', 'Eine einzige Kichererbse füllt das ganze Plakat. Das Gericht wird zum Denkmal.'],
  ['P', 'Zweckentfremden', 'Wofür lässt es sich noch verwenden?', 'Das Plakat wird zur Abstimmungswand: Wer das Gericht probiert hat, klebt einen Punkt auf „lecker“ oder „geht so“.'],
  ['E', 'Weglassen', 'Was lässt sich weglassen?', 'Kein Bild, keine Überschrift. Nur der Preis in riesiger Schrift: 3,20 €.'],
  ['R', 'Umkehren', 'Was passiert, wenn man Reihenfolge oder Richtung ändert?', 'Statt des vollen Tellers zeigt das Plakat den leeren Teller danach, dazu die Zeile „Schon wieder weg.“']
];

/* Demo Kapitel 08: Entwurfsstufen [Name, Zweck, Werkzeug, Zeit, Wer sieht es] */
export const entwurfsStufen = [
  ['Thumbnail', 'Viele Kompositionen in kurzer Zeit vergleichen', 'Bleistift oder Fineliner, kleine Rahmen im Seitenverhältnis', 'Sekunden bis eine Minute je Skizze', 'Sie selbst und Ihr Team'],
  ['Scribble', 'Eine ausgewählte Idee in Originalproportionen grob festhalten', 'Stift, Marker oder Tablet', 'Wenige Minuten', 'Das Team, erste Abstimmung'],
  ['Rough', 'Komposition, Hierarchie und Platzbedarf prüfen, auch Rohlayout genannt', 'Layoutprogramm mit Platzhaltern und echter Überschrift', '15 bis 60 Minuten', 'Kundschaft oder Lehrende bei der Präsentation'],
  ['Reinzeichnung', 'Die fertige Fassung für Druck oder Veröffentlichung', 'Layoutprogramm, echte Bilder und Texte, Farbprofile', 'Mehrere Stunden', 'Druckerei, Veröffentlichung, Publikum']
];

/* Demo Kapitel 09: Aufwand-Wirkungs-Matrix [Idee, Aufwand 1 bis 5, Wirkung 1 bis 5] */
export const matrixIdeen = [
  ['Probierstation im Eingang', 3, 5],
  ['Rätsel auf dem Tablett-Aufsteller', 2, 3],
  ['Trailer auf dem Bildschirm', 4, 3],
  ['Plakat mit großem Preis', 1, 2],
  ['Vitrine mit echtem Teller', 4, 2]
];
export const matrixFelder = { gewinn: 'Schnelle Gewinne', vorhaben: 'Große Vorhaben', klein: 'Kleinigkeiten', fresser: 'Zeitfresser' };

/* Demo Kapitel 09: Nutzwertanalyse. Kosten: 5 = sehr günstig */
export const nwKriterien = [['Aufmerksamkeit', 3], ['Passt zur Zielgruppe', 3], ['Kosten (günstig)', 2], ['Originalität', 2]];
export const nwIdeen = [
  ['Probierstation', [5, 4, 2, 3]],
  ['Rätsel-Aufsteller', [3, 3, 4, 4]],
  ['Plakat mit großem Preis', [3, 3, 5, 2]]
];

/* Demo Kapitel 10: Workshop-Ablauf [Block, Minuten, Weite 0 bis 1, Ziel, Methode, Moderation, Tipp] */
export const workshopAblauf = [
  ['Ankommen', 10, 0.25, 'Ankommen, Ziel und Regeln klären, Kopf frei machen', 'Warm-up „30 Kreise“: in drei Minuten möglichst viele Kreise in Gegenstände verwandeln', 'Begrüßt, erklärt Ziel und Ablauf, schreibt die Regeln sichtbar an', 'Das Warm-up nicht streichen: Es senkt die Hemmschwelle für wilde Ideen.'],
  ['Aufgabe klären', 15, 0.15, 'Alle haben dieselbe Frage vor Augen', 'Briefing kurz vorstellen, die „Wie könnten wir …?“-Frage gemeinsam schärfen', 'Fragt nach, fasst zusammen, notiert die Frage groß an der Wand', 'Ist die Frage zu eng oder zu weit, lohnt sich hier eine zusätzliche Runde.'],
  ['Ideen sammeln', 25, 1, 'Möglichst viele und unterschiedliche Ideen', 'Brainwriting 6-3-5, danach eine Runde mit Reizwörtern', 'Hält die Zeit, erinnert an „keine Kritik“, bringt neue Reizwörter ein', 'Erst allein schreiben, dann vorlesen: So wirkt keine Produktionsblockade.'],
  ['Ordnen', 10, 0.7, 'Überblick über die Richtungen gewinnen', 'Clustern an der Wand, Gruppen mit Überschriften versehen', 'Lässt die Gruppe sortieren, fragt nach Lücken', 'Lücken zwischen den Clustern sind oft Hinweise auf noch fehlende Ideen.'],
  ['Auswählen', 15, 0.3, 'Eine bis drei Ideen für die Weiterarbeit', 'Stilles Dot-Voting, dann Aufwand-Wirkungs-Matrix für die Favoriten', 'Erinnert an die Kriterien aus dem Briefing, achtet auf stille Stimmen', 'Mindestens eine mutige Idee weiterverfolgen, auch wenn sie wenige Punkte hat.'],
  ['Abschluss', 15, 0.1, 'Klare nächste Schritte', 'Wer macht was bis wann? Kurze Feedbackrunde, Fotos der Wände', 'Fasst zusammen, sichert die Ergebnisse, bedankt sich', 'Ohne konkrete nächste Schritte versanden auch gute Workshops.']
];

/* Demo Kapitel 10: Mensch und KI je Phase des Double Diamond */
export const kiPhasen = [
  ['Discover', ['Recherchen bündeln und zusammenfassen', 'Fragen für Interviews vorschlagen', 'Trends und Beispiele sammeln'], ['Echte Menschen befragen und beobachten', 'Quellen prüfen'], 'KI erfindet Quellen und Zahlen. Sie ersetzt keine Gespräche mit der Zielgruppe.'],
  ['Define', ['Erkenntnisse ordnen', 'Varianten der „Wie könnten wir …?“-Frage formulieren'], ['Entscheiden, welches Problem gelöst wird', 'Abgleich mit dem Briefing'], 'Glatte Formulierungen können am eigentlichen Problem vorbeigehen.'],
  ['Develop', ['Viele Ideenvarianten erzeugen', 'Perspektiven wie Denkhüte oder Personas simulieren', 'Bildideen für Moodboards'], ['Zuerst eigene Ideen sammeln', 'Ideen kombinieren und weiterdenken'], 'Fixierung auf KI-Beispiele und ähnliche Ideen bei allen, die dasselbe Werkzeug nutzen.'],
  ['Deliver', ['Bilder bearbeiten und Formate anpassen', 'Textvarianten', 'Hinweise zu Lesbarkeit und Kontrast'], ['Auswahl begründen', 'Qualität und Rechte prüfen', 'Verantwortung tragen'], 'Urheberrecht, Kennzeichnung und ein austauschbarer Stil.']
];
