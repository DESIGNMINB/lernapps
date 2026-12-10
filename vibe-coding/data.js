/* Lernmodul 14 · UX & Vibe Coding – Inhaltsdaten
   QUIZ, GL (Glossar), LIT (Quellen), TEMPLATES (Vorlagen), CHECKLISTS, BUILDER (Briefing Builder), PACKAGE (Project Lab) */
window.VC_DATA = (() => {
'use strict';

/* ---------------- Wissenstest: 20 Fragen ----------------
   opts: [Text, richtig?, Erklärung]; match: items [Text, Kategorie-Index, Erklärung] */
const QUIZ = [
  { type: 'single', topic: 'Grundlagen', q: 'Welche Beschreibung trifft Vibe Coding im ursprünglichen Sinn von Andrej Karpathy (2025) am besten?', opts: [
    ['Man beschreibt in natürlicher Sprache, was entstehen soll, übernimmt den generierten Code ohne ihn zu lesen und steuert nur über das sichtbare Ergebnis.', true, 'Genau das meinte Karpathy mit „forget that the code even exists“: Steuerung über Wirkung, nicht über Codeverständnis.'],
    ['Jede Programmierung, bei der eine KI Code vorschlägt.', false, 'Das ist AI-assisted Coding im weiten Sinn. Nicht jede KI-gestützte Programmierung ist Vibe Coding (Willison 2025).'],
    ['Programmieren mit visuellen Bausteinen ohne Code.', false, 'Das beschreibt No-Code-Werkzeuge. Vibe Coding erzeugt echten Quellcode.'],
    ['Ein Vorgehen, bei dem eine KI selbstständig Tests schreibt und Code reviewt.', false, 'Das gehört eher zu Agentic Coding mit kontrollierten Prüfschritten.']] },
  { type: 'match', topic: 'Grundlagen', q: 'Ordnen Sie die Situationen dem passenden Ansatz zu.', cats: ['Vibe Coding', 'AI-assisted Coding', 'Agentic Coding', 'Low-Code'], items: [
    ['Eine Designerin baut am Abend per Chat einen Wegwerf-Prototyp und prüft nur, ob er sich richtig anfühlt.', 0, 'Exploratives Ausprobieren ohne Codeprüfung: Vibe Coding im engeren Sinn.'],
    ['Ein Entwickler lässt sich Funktionen vervollständigen und prüft jede Zeile, bevor er sie übernimmt.', 1, 'Die KI assistiert, der Mensch liest und verantwortet jede Änderung.'],
    ['Ein Werkzeug plant mehrere Schritte, ändert Dateien, führt Tests aus und legt einen Pull Request zur Prüfung vor.', 2, 'Ein Agent arbeitet mehrschrittig mit Werkzeugen, ein Mensch prüft das Ergebnis.'],
    ['Ein Team konfiguriert Formulare und Workflows in einer Plattform mit wenig eigenem Code.', 3, 'Low-Code-Plattformen bieten vorgefertigte Bausteine und begrenzten eigenen Code.']] },
  { type: 'multi', topic: 'Rolle & Prozess', q: 'Welche Aufgaben bleiben auch bei KI-gestützter Implementierung in menschlicher Verantwortung?', opts: [
    ['Entscheiden, welches Problem für wen gelöst wird', true, 'Problemdefinition und Zielgruppe sind Wertentscheidungen, die KI nicht verantworten kann.'],
    ['Beurteilen, ob das Ergebnis den Design Intent erfüllt', true, 'Nur wer die Absicht kennt, kann prüfen, ob sie erreicht ist.'],
    ['Boilerplate-Code für ein Formular schreiben', false, 'Das kann KI zuverlässig beschleunigen. Prüfen müssen Sie das Ergebnis trotzdem.'],
    ['Entscheiden, ob ein Prototyp mit echten Nutzerdaten live gehen darf', true, 'Freigaben mit Folgen für Datenschutz und Sicherheit sind eine professionelle Verantwortung.']] },
  { type: 'situation', topic: 'Rolle & Prozess', ctx: 'Ihr Team ist in der Discover-Phase. Es gibt noch keine Interviews mit Studierenden, aber eine Idee für eine Fahrrad-App.', q: 'Was ist der sinnvollste nächste Schritt?', opts: [
    ['Sofort mit einem App-Builder eine voll funktionsfähige App generieren', false, 'Ein funktionierender Prototyp zu einem ungeprüften Problem beschleunigt nur die falsche Lösung.'],
    ['Nutzungskontext erforschen und das Problem schärfen, KI eventuell zur Auswertung von Notizen nutzen', true, 'Vibe Coding ergänzt den Designprozess, ersetzt aber nicht das Verstehen des Problemraums.'],
    ['Ein Designsystem mit allen Tokens anlegen', false, 'Gestaltungsentscheidungen kommen später, wenn klar ist, was gebaut wird.'],
    ['Die Werkzeugauswahl im Team abstimmen', false, 'Werkzeuge folgen der Aufgabe, nicht umgekehrt.']] },
  { type: 'single', topic: 'Werkzeuge & Technik', q: 'Ein Prototyp soll Reservierungen über einen Neustart des Browsers hinweg behalten. Was reicht dafür in einem Prototyp aus?', opts: [
    ['Local Storage im Browser', true, 'Für einen Einzelnutzer-Prototyp genügt localStorage. Ein Backend wird erst nötig, wenn mehrere Personen dieselben Daten teilen.'],
    ['Eine eigene Datenbank mit Server', false, 'Möglich, aber für einen Prototyp unnötig aufwendig und mit Datenschutzfragen verbunden.'],
    ['Eine CSS-Variable', false, 'CSS steuert Darstellung, keine Daten.'],
    ['Das DOM', false, 'Das DOM lebt nur, solange die Seite geöffnet ist.']] },
  { type: 'match', topic: 'Werkzeuge & Technik', q: 'Welche Schicht ist für die Beobachtung zuständig?', cats: ['HTML', 'CSS', 'JavaScript'], items: [
    ['Ein Screenreader kündigt „Reservieren“ nicht als Schaltfläche an.', 0, 'Semantik entsteht im HTML: ein echtes <button>-Element statt eines <div>.'],
    ['Auf dem Smartphone liegen zwei Karten zu eng nebeneinander.', 1, 'Layout und Abstände sind Aufgabe von CSS.'],
    ['Nach dem Tippen auf „Reservieren“ passiert nichts.', 2, 'Reaktionen auf Ereignisse programmiert JavaScript.'],
    ['Der Fokusrahmen ist unsichtbar.', 1, 'Der sichtbare Fokuszustand wird in CSS gestaltet (z. B. :focus-visible).']] },
  { type: 'situation', topic: 'Werkzeuge & Technik', ctx: 'Ihr Team will drei Varianten der Stationsliste nebeneinander vergleichen. Sie sollen aussehen wie die spätere App, echte Daten sind noch nicht nötig.', q: 'Welche Stufe des KI-Prototypings passt?', opts: [
    ['Design-Sandbox: die Liste mit den echten Komponenten nachbauen und Varianten abzweigen', true, 'Die Sandbox wirkt echt und macht Varianten vergleichbar. Platzhalter-Inhalte reichen für diese Frage (Saksina 2026).'],
    ['Schnelles Mockup aus einem Figma-Frame', false, 'Für eine einzelne Idee gut. Die Varianten wären aber nur ungefähr markengetreu und würden jeweils neu gebaut, das erschwert den Vergleich.'],
    ['Echter Code auf einem Design-Branch im Produkt', false, 'Echte Daten und Schnittstellen werden hier nicht gebraucht. Die aufwendige Einrichtung lohnt sich für diese Frage nicht.']] },
  { type: 'situation', topic: 'Werkzeuge & Technik', ctx: 'Sie möchten in zwei Stunden drei Varianten eines Onboardings in Figma-Gestaltung mit echten Übergängen testen. Code soll nicht weiterverwendet werden.', q: 'Welche Werkzeugkategorie passt am besten?', opts: [
    ['Design-to-Code, etwa Figma Make', true, 'Nah an vorhandenen Entwürfen, schnell, Ergebnis ist ein interaktiver Prototyp für Tests.'],
    ['Coding Agent im lokalen Repository', false, 'Mächtig für Weiterentwicklung, aber für Wegwerf-Varianten mehr Aufwand als nötig.'],
    ['Klassische Entwicklung im Team', false, 'Zu langsam und teuer für eine frühe Exploration.'],
    ['Chatbasierte Codegenerierung ohne Vorschau', false, 'Ohne Vorschau und Designbezug kommen Sie langsamer zu vergleichbaren Varianten.']] },
  { type: 'rate', topic: 'Spezifikation', ctx: '<code class="mono">„Die App soll schnell und intuitiv sein.“</code>', q: 'Wie bewerten Sie diese Anforderung?', opts: [
    ['Vage: weder „schnell“ noch „intuitiv“ ist prüfbar', true, 'Besser: „Die Stationsliste ist nach höchstens 1 Sekunde sichtbar“ und „5 von 6 Testpersonen reservieren ohne Hilfe in unter 60 Sekunden“.'],
    ['Präzise, weil sie zwei Qualitätsziele nennt', false, 'Ziele ohne Messgröße lassen sich nicht abnehmen. Eine KI füllt Lücken mit Annahmen.'],
    ['Funktional, weil sie das Verhalten beschreibt', false, 'Sie beschreibt Qualitätseigenschaften, also nichtfunktionale Anforderungen, nur eben unmessbar.'],
    ['Überflüssig, weil KI ohnehin schnelle Apps baut', false, 'Ohne Kriterium kann niemand prüfen, ob das stimmt.']] },
  { type: 'rate', topic: 'Spezifikation', ctx: '<code class="mono">„Gegeben eine aktive Reservierung, wenn die Person auf ‚Stornieren‘ tippt und bestätigt, dann wird die Reservierung gelöscht, das Fahrrad wieder als verfügbar angezeigt und eine Bestätigung eingeblendet.“</code>', q: 'Was ist das?', opts: [
    ['Ein prüfbares Akzeptanzkriterium im Given-When-Then-Format', true, 'Ausgangslage, Auslöser und erwartetes Ergebnis sind beobachtbar. Daraus lässt sich direkt ein Test ableiten.'],
    ['Eine User Story', false, 'Eine User Story beschreibt Rolle, Ziel und Nutzen („Als … möchte ich … damit …“). Das hier konkretisiert eine Story.'],
    ['Eine nichtfunktionale Anforderung', false, 'Es beschreibt Verhalten, ist also funktional.'],
    ['Eine Designentscheidung', false, 'Wie die Bestätigung aussieht, bleibt offen. Festgelegt ist, was passiert.']] },
  { type: 'multi', topic: 'Spezifikation', q: 'Was gehört in ein knappes PRD für einen KI-gestützten Prototyp?', opts: [
    ['Problem, Zielgruppe und Nutzungskontext', true, 'Ohne diesen Rahmen trifft die KI Annahmen über Zweck und Ton.'],
    ['Priorisierte Funktionen mit Akzeptanzkriterien', true, 'Priorisierung verhindert, dass alles gleichzeitig halb entsteht.'],
    ['Was ausdrücklich nicht gebaut wird', true, 'Abgrenzungen („kein Login, keine echte Karte“) verhindern ungefragte Erweiterungen.'],
    ['Der vollständige Quellcode', false, 'Das PRD beschreibt das Was und Warum, nicht die Umsetzung.']] },
  { type: 'prompt', topic: 'Prompting & Kontext', q: 'Welcher Prompt ist am problematischsten, wenn die App bereits funktioniert und nur der Button zu klein ist?', opts: [
    ['„Mach das Design schöner und moderner.“', true, 'Unbestimmt und ohne Abgrenzung: Die KI kann Layout, Farben und Logik verändern. Gezielte Korrekturen nennen Ort, Ziel, Kriterium und was gleich bleiben soll.'],
    ['„Vergrößere den Button ‚Reservieren‘ in StationDetail auf mindestens 44 × 44 px. Ändere sonst nichts.“', false, 'Präzise: Ort, Kriterium, Abgrenzung.'],
    ['„Erkläre zuerst, welche Dateien du ändern würdest, und warte auf meine Freigabe.“', false, 'Plan vor Umsetzung schützt vor unbeabsichtigten Änderungen.'],
    ['„Prüfe nach der Änderung, ob Stornieren weiterhin funktioniert.“', false, 'Ein Regressionstest ist sinnvoll.']] },
  { type: 'single', topic: 'Prompting & Kontext', q: 'Was unterscheidet Context Engineering vom Formulieren eines einzelnen Prompts?', opts: [
    ['Es gestaltet die gesamte Information, die ein Modell bei der Arbeit sieht: Spezifikation, Regeln, Designsystem, Beispiele, Projektdateien.', true, 'Anthropic (2025) beschreibt Context Engineering als Kuratieren der hilfreichsten Informationen im begrenzten Kontext.'],
    ['Es bedeutet, Prompts möglichst lang zu schreiben.', false, 'Mehr ist nicht besser: Irrelevanter Kontext verdrängt Wichtiges und verwässert die Aufmerksamkeit des Modells.'],
    ['Es ist ein anderer Name für Prompt Engineering.', false, 'Prompt Engineering optimiert die Anweisung, Context Engineering das ganze Informationsumfeld über viele Schritte.'],
    ['Es meint das Trainieren eines eigenen Modells.', false, 'Das wäre Fine-Tuning. Context Engineering verändert das Modell nicht.']] },
  { type: 'prompt', topic: 'Prompting & Kontext', q: 'Welche Zeile gehört NICHT in eine AGENTS.md oder CLAUDE.md eines Projekts?', opts: [
    ['Der API-Schlüssel für den Kartendienst', true, 'Geheimnisse gehören nie in Instruktionsdateien oder ins Repository. Sie landen sonst in der Versionsgeschichte und im Kontext von Werkzeugen.'],
    ['„Verwende ausschließlich die Tokens aus tokens.css.“', false, 'Eine typische, sinnvolle Projektregel.'],
    ['„Starte die App mit npx serve und prüfe sie bei 375 px Breite.“', false, 'Befehle zum Starten und Testen sind ein Kernzweck dieser Dateien.'],
    ['„Alle Bedienelemente sind per Tastatur erreichbar.“', false, 'Qualitätsregeln gehören dazu.']] },
  { type: 'multi', topic: 'Designsysteme', q: 'Warum verbessern semantische Design Tokens KI-generierte Interfaces?', opts: [
    ['Die KI verwendet benannte Entscheidungen statt beliebiger Werte', true, 'Ein Token wie color.action.primary trägt Bedeutung. Freie Hex-Werte laden zu Abweichungen ein.'],
    ['Änderungen wirken konsistent über alle Screens', true, 'Wird ein Token geändert, ändern sich alle Stellen, die es nutzen.'],
    ['Tokens ersetzen Usability-Tests', false, 'Konsistenz ist keine Benutzbarkeit. Testen bleibt nötig.'],
    ['Tokens machen jede Farbkombination barrierefrei', false, 'Nur wenn die Token-Paare auf Kontrast geprüft sind.']] },
  { type: 'single', topic: 'Designsysteme', q: 'Was hilft am wirksamsten gegen generisch wirkende KI-Interfaces?', opts: [
    ['Ein präzises Designsystem mit Tokens, Komponenten und Gestaltungsregeln plus Referenzen', true, 'Je genauer die Gestaltung als Kontext vorliegt, desto weniger greift das Modell auf Durchschnittsmuster zurück.'],
    ['Das Wort „einzigartig“ in den Prompt schreiben', false, 'Adjektive ohne Kriterien führen zu beliebigen Ergebnissen.'],
    ['Mehrfach neu generieren, bis es passt', false, 'Zufällige Varianten ersetzen keine Gestaltungsentscheidung.'],
    ['Nur Schwarz-Weiß verwenden', false, 'Das reduziert Farbe, nicht Austauschbarkeit.']] },
  { type: 'match', topic: 'Interaktion', q: 'Ordnen Sie die Situation dem Zustand der Reservierungskomponente zu.', cats: ['Loading', 'Empty', 'Error', 'Disabled'], items: [
    ['An der Station sind gerade keine Fahrräder verfügbar.', 1, 'Leerzustand: erklären und Alternative anbieten („Nächste Station mit Rädern: Bibliothek, 300 m“).'],
    ['Die Anfrage läuft, das Ergebnis steht noch aus.', 0, 'Ladezustand mit Rückmeldung, doppelte Auslösung verhindern.'],
    ['Die Reservierung ist fehlgeschlagen, weil jemand schneller war.', 2, 'Fehlerzustand mit verständlicher Ursache und nächstem Schritt.'],
    ['Es ist noch kein Fahrrad ausgewählt.', 3, 'Die Aktion ist noch nicht möglich. Ein Hinweis erklärt, was fehlt.']] },
  { type: 'situation', topic: 'Interaktion', ctx: 'Die KI hat den Happy Path der Reservierung sauber umgesetzt. Sie testen auf dem Smartphone im Funkloch.', q: 'Was sollte die Spezifikation für diesen Fall festlegen?', opts: [
    ['Einen Offline-Zustand: Hinweis, keine Reservierung ohne Verbindung, gespeicherte Daten bleiben sichtbar', true, 'Edge Cases wie Offline müssen spezifiziert werden, sonst entscheidet die KI zufällig oder gar nicht.'],
    ['Nichts, Offline ist ein Problem des Netzbetreibers', false, 'Nutzende erleben es als Problem der App.'],
    ['Einen Ladekreis, der so lange dreht, bis die Verbindung zurück ist', false, 'Endloses Laden ohne Erklärung ist ein bekanntes Usability-Problem.'],
    ['Eine technische Fehlermeldung mit Statuscode', false, 'Fehlermeldungen müssen verständlich sein und einen Ausweg nennen.']] },
  { type: 'single', topic: 'Iteration & Debugging', q: 'Welche Fehlerbeschreibung führt am ehesten zu einer gezielten Korrektur?', opts: [
    ['„Schritte: Filter ‚nur E-Bikes‘ aktivieren, Station Mensa öffnen. Erwartet: nur E-Bikes. Tatsächlich: auch Stadträder. Konsole: keine Fehler. Bitte nur die Filterlogik ändern.“', true, 'Reproduktionsschritte, erwartetes und tatsächliches Verhalten sowie eine Abgrenzung.'],
    ['„Der Filter ist kaputt, bitte reparieren.“', false, 'Ohne Reproduktion rät die KI und ändert womöglich Funktionierendes.'],
    ['„Schreib die ganze App neu, diesmal ohne Fehler.“', false, 'Neugenerierung erzeugt neue Fehler und verliert geprüfte Teile.'],
    ['Ein Screenshot ohne weiteren Text', false, 'Screenshots helfen, ersetzen aber nicht die Beschreibung des erwarteten Verhaltens.']] },
  { type: 'multi', topic: 'Qualität', q: 'Was können automatisierte Accessibility-Prüfungen NICHT zuverlässig feststellen?', opts: [
    ['Ob ein Alternativtext den Bildinhalt sinnvoll beschreibt', true, 'Ein Werkzeug sieht, dass ein alt-Attribut existiert, nicht ob es passt.'],
    ['Ob die Fokusreihenfolge logisch ist', true, 'Logik der Reihenfolge braucht menschliches Urteil und Tastaturtests.'],
    ['Ob ein Bild ein alt-Attribut hat', false, 'Das prüfen Werkzeuge zuverlässig.'],
    ['Ob eine Fehlermeldung verständlich ist', true, 'Verständlichkeit prüfen Menschen, idealerweise Nutzende.']] },
  { type: 'situation', topic: 'Verantwortung', ctx: 'Der Campus-Bike-Prototyp funktioniert im Test einwandfrei. Die Hochschulverwaltung fragt, ob man ihn ab nächster Woche für alle Studierenden freischalten kann.', q: 'Wie antworten Sie fachlich korrekt?', opts: [
    ['Nein: Für den Produktiveinsatz fehlen unter anderem Sicherheitsprüfung, Datenschutzkonzept, echtes Backend, Wartung und Verantwortliche', true, 'Ein funktionierender Prototyp ist nicht produktionsreif. Er belegt eine Idee, nicht Betriebssicherheit.'],
    ['Ja, weil alle Tests bestanden sind', false, 'Usability-Tests mit fiktiven Daten sagen nichts über Sicherheit, Last oder Datenschutz.'],
    ['Ja, wenn man vorher noch einmal neu generiert', false, 'Neugenerierung ändert nichts am Reifegrad.'],
    ['Ja, die KI hat den Code ja geprüft', false, 'Verantwortung lässt sich nicht an ein Werkzeug delegieren.']] }
];
const QUIZ_TOPICS = { 'Grundlagen': 'begriff', 'Rolle & Prozess': 'prozess', 'Werkzeuge & Technik': 'technik', 'Spezifikation': 'spezifikation', 'Prompting & Kontext': 'prompting', 'Designsysteme': 'designsystem', 'Interaktion': 'interaktion', 'Iteration & Debugging': 'iteration', 'Qualität': 'qualitaet', 'Verantwortung': 'verantwortung' };

/* ---------------- Glossar: [Begriff, Kategorie, Erklärung, Kapitel, Synonyme] ---------------- */
const GL = [
  ['Vibe Coding', 'Ansätze', 'Programmieren in natürlicher Sprache, bei dem man generierten Code nicht liest, sondern über das sichtbare Ergebnis steuert. Begriff von Andrej Karpathy (Februar 2025). Gut für Exploration, riskant für produktive Software.', 'begriff'],
  ['Agentic Coding', 'Ansätze', 'KI-Agenten planen mehrschrittige Aufgaben, lesen und ändern Dateien, führen Befehle und Tests aus. Der Mensch gibt Ziele vor und prüft Ergebnisse.', 'begriff', ['agentische Entwicklung']],
  ['Coding Agent', 'Werkzeuge', 'Werkzeug, das als Agent in einem Projekt arbeitet, etwa im Terminal oder in der Entwicklungsumgebung, z. B. Claude Code oder Codex.', 'werkzeuge', ['Coding Agents']],
  ['AI-assisted Coding', 'Ansätze', 'Oberbegriff für Programmieren mit KI-Unterstützung, von Codevervollständigung bis Chat. Der Mensch liest und verantwortet den Code.', 'begriff', ['KI-gestützte Programmierung']],
  ['No-Code', 'Ansätze', 'Anwendungen entstehen aus visuellen Bausteinen ohne eigenen Code. Schnell, aber auf die Möglichkeiten der Plattform beschränkt.', 'begriff'],
  ['Low-Code', 'Ansätze', 'Plattformen mit vorgefertigten Bausteinen, die sich mit wenig eigenem Code erweitern lassen.', 'begriff'],
  ['Design-Sandbox', 'Ansätze', 'Eigenes Projekt, in dem zentrale Screens eines Produkts mit denselben Bausteinen wie im echten Code nachgebaut werden, um mehrere Ideen nebeneinander zu prototypisieren. Mittlere Stufe im Modell von Saksina (2026).', 'begriff'],
  ['Design-Branch', 'Entwicklung', 'Eigener Git-Branch im Produktcode, auf dem Designerinnen und Designer mit KI Ideen direkt im echten Produkt umsetzen. Das Entwicklungsteam kann die Arbeit später übernehmen.', 'iteration'],
  ['Conversational Prototyping', 'Ansätze', 'Prototypen im Dialog mit einer KI entwickeln: beschreiben, ansehen, nachsteuern.', 'begriff'],
  ['Context Engineering', 'Prompting', 'Gestaltung der gesamten Information, die ein Modell bei einer Aufgabe sieht: Spezifikation, Projektregeln, Designsystem, Beispiele, Dateien, Verlauf.', 'prompting'],
  ['Zielmodus', 'Prompting', 'Arbeitsweise von Coding Agents (z. B. /goal in Codex und Claude Code): Der Agent arbeitet über viele Runden selbstständig weiter, bis eine prüfbare Bedingung erfüllt ist.', 'prompting', ['/goal', 'Goal-Modus']],
  ['Prompt Engineering', 'Prompting', 'Formulieren einzelner Anweisungen an ein Modell, um ein bestimmtes Ergebnis zu erhalten.', 'prompting', ['Prompting']],
  ['Design Intent', 'Gestaltung', 'Die gestalterische Absicht hinter einer Lösung: was erreicht werden soll und warum. Maßstab für die Prüfung jedes KI-Ergebnisses.', 'rolle'],
  ['Design-to-Code', 'Werkzeuge', 'Werkzeuge, die aus Entwürfen oder Prompts lauffähigen Interface-Code erzeugen, z. B. Figma Make.', 'werkzeuge'],
  ['Design Engineer', 'Rollen', 'Rolle zwischen Gestaltung und Frontend-Entwicklung, die Interfaces selbst im Code gestaltet und umsetzt.', 'rolle'],
  ['UX Engineer', 'Rollen', 'Rolle, die UX-Konzepte technisch prototypisch umsetzt und zwischen Design und Entwicklung übersetzt.', 'rolle'],
  ['Design Token', 'Designsystem', 'Benannte Gestaltungsentscheidung als Wert, z. B. color.action.primary = #5B2E90. Maschinenlesbar und werkzeugübergreifend nutzbar.', 'designsystem', ['Design Tokens', 'Tokens', 'Token']],
  ['Designsystem', 'Designsystem', 'Sammlung aus Grundlagen, Tokens, Komponenten, Mustern und Regeln samt Dokumentation, die eine konsistente Gestaltung ermöglicht.', 'designsystem', ['Designsysteme']],
  ['Komponente', 'Designsystem', 'Wiederverwendbarer Interface-Baustein mit festgelegtem Aufbau, Verhalten und Zuständen, z. B. Button oder Stationskarte.', 'designsystem', ['Komponenten']],
  ['Komponentenvariante', 'Designsystem', 'Ausprägung einer Komponente, etwa primärer und sekundärer Button oder kompakte und ausführliche Karte.', 'designsystem', ['Varianten']],
  ['Frontend', 'Technik', 'Der Teil einer Anwendung, der im Browser oder auf dem Gerät läuft und mit dem Menschen interagieren.', 'technik'],
  ['Backend', 'Technik', 'Der serverseitige Teil einer Anwendung: Geschäftslogik, Datenhaltung, Authentifizierung.', 'technik'],
  ['API', 'Technik', 'Programmierschnittstelle, über die Programme Daten oder Funktionen austauschen, etwa Frontend und Backend.', 'technik', ['Schnittstelle']],
  ['Framework', 'Technik', 'Vorgefertigte Struktur und Bibliothek für die Entwicklung, z. B. React oder Vue. Erleichtert Komponenten, bringt aber Abhängigkeiten mit.', 'technik', ['Frameworks']],
  ['State Management', 'Interaktion', 'Verwaltung des Anwendungszustands: welche Daten gerade gelten und wie Ereignisse sie verändern.', 'interaktion', ['Zustand', 'Anwendungszustand']],
  ['Local Storage', 'Technik', 'Speicher im Browser für kleine Datenmengen, der einen Neustart übersteht. Ausreichend für Einzelnutzer-Prototypen, ungeeignet für sensible Daten.', 'technik', ['localStorage']],
  ['User Story', 'Spezifikation', 'Anforderung aus Nutzersicht: „Als [Rolle] möchte ich [Ziel], damit [Nutzen].“', 'spezifikation', ['User Stories']],
  ['Akzeptanzkriterium', 'Spezifikation', 'Prüfbare Bedingung, wann eine Anforderung erfüllt ist, oft als „Gegeben – Wenn – Dann“.', 'spezifikation', ['Akzeptanzkriterien']],
  ['PRD', 'Spezifikation', 'Product Requirements Document: beschreibt Problem, Ziele, Zielgruppe, Funktionen, Anforderungen und Abgrenzungen eines Produkts.', 'spezifikation', ['Product Requirements Document']],
  ['MVP', 'Spezifikation', 'Minimum Viable Product: die kleinste Version, mit der sich der Kernnutzen prüfen lässt.', 'spezifikation', ['Minimum Viable Product']],
  ['Edge Case', 'Interaktion', 'Randfall abseits des üblichen Ablaufs, etwa keine Verbindung, leere Liste oder gleichzeitige Reservierung.', 'interaktion', ['Edge Cases', 'Randfall']],
  ['Happy Path', 'Interaktion', 'Der ideale Ablauf ohne Fehler und Umwege. KI setzt ihn meist gut um, Randfälle müssen spezifiziert werden.', 'interaktion'],
  ['Debugging', 'Entwicklung', 'Fehler systematisch finden, reproduzieren, eingrenzen und beheben.', 'iteration'],
  ['Regression', 'Entwicklung', 'Eine Änderung beschädigt eine Funktion, die vorher funktioniert hat.', 'iteration', ['Regressionen']],
  ['Refactoring', 'Entwicklung', 'Code umbauen, ohne sein sichtbares Verhalten zu ändern, um ihn verständlicher und wartbarer zu machen.', 'iteration'],
  ['Versionierung', 'Entwicklung', 'Änderungen nachvollziehbar speichern, damit man frühere Stände vergleichen und wiederherstellen kann.', 'iteration'],
  ['Git', 'Entwicklung', 'Verbreitetes Versionsverwaltungssystem. Commits sichern Zwischenstände, Branches trennen Experimente.', 'iteration', ['Commit']],
  ['Rollback', 'Entwicklung', 'Rückkehr zu einem früheren, funktionierenden Stand.', 'iteration'],
  ['Deployment', 'Technik', 'Bereitstellen einer Anwendung, sodass andere sie nutzen können, z. B. auf GitHub Pages.', 'technik', ['Hosting']],
  ['Accessibility', 'Qualität', 'Barrierefreiheit: Nutzbarkeit für alle Menschen, unabhängig von Behinderungen, Gerät oder Situation.', 'qualitaet', ['Barrierefreiheit']],
  ['WCAG', 'Qualität', 'Web Content Accessibility Guidelines des W3C, aktuell Version 2.2 (2023). Stufe AA ist üblicher Zielstandard.', 'qualitaet', ['WCAG 2.2']],
  ['Semantisches HTML', 'Technik', 'HTML-Elemente nach ihrer Bedeutung einsetzen (button, nav, h1, label), damit Browser und Hilfstechnik sie verstehen.', 'technik'],
  ['Technische Schulden', 'Verantwortung', 'Spätere Mehrkosten durch schnelle, unsaubere Lösungen. Bei unkontrolliertem Generieren wachsen sie schnell.', 'verantwortung'],
  ['Plattformabhängigkeit', 'Verantwortung', 'Abhängigkeit von einem Anbieter, dessen Preise, Funktionen oder Exportmöglichkeiten man nicht beeinflusst.', 'verantwortung', ['Lock-in']],
  ['Produktionsreife', 'Verantwortung', 'Eignung für den echten Betrieb: sicher, wartbar, getestet, dokumentiert, datenschutzkonform und mit klarer Verantwortung.', 'verantwortung', ['produktionsreif']]
];

/* ---------------- Quellen (alle im Dezember 2026 geprüft) ---------------- */
const LIT = [
  { g: 'Vibe Coding und KI-gestützte Gestaltung', id: 'hohn', y: '2026', t: 'Vibe Coding: Intention Instead of Implementation', a: 'Christian Hohn, Kurt Loydl', p: 'i-com – Journal of Interactive Media, De Gruyter', u: 'https://doi.org/10.1515/icom-2026-0018', d: 'Beschreibt die Verschiebung von der manuellen Implementierung hin zur Formulierung von Absichten, zur Steuerung über Kontext und zur fortlaufenden Qualitätsprüfung.' },
  { g: 'Vibe Coding und KI-gestützte Gestaltung', id: 'li', y: '2026', t: 'Vibe Coding in Product Teams: Reconfiguring AI-Assisted Workflows, Prototyping, and Collaboration', a: 'Jie Li, Youyang Hou, Laura Lin, Ruihao Zhu, Hancheng Cao, Abdallah El Ali', p: 'Proceedings of CHIWORK 2026, ACM', u: 'https://doi.org/10.1145/3808045.3808062', d: 'Interviewstudie mit Mitgliedern von Produktteams. Beschreibt einen Ablauf aus Ideenfindung, Generierung, Debugging und Review sowie Fragen zu Deskilling, Urheberschaft, Offenlegung und dem Schutz gestalterischer Eigenständigkeit. Preprint: arXiv 2509.10652.' },
  { g: 'Vibe Coding und KI-gestützte Gestaltung', id: 'li-pre', y: '2025', t: 'Vibe Coding for UX Design (Preprint, v2 2026: Vibe Coding for Product Design)', a: 'Jie Li et al.', p: 'arXiv 2509.10652', u: 'https://arxiv.org/abs/2509.10652', d: 'Vorabfassung der obigen Studie mit 20 interviewten UX-Fachleuten. Nicht als eigenständige zweite Studie zu werten.' },
  { g: 'Vibe Coding und KI-gestützte Gestaltung', id: 'kobiella', y: '2026', t: 'From Throw-Away to Takeaway: How GenAI and Vibe Coding Accelerate Prototyping Across Technical Skill Levels', a: 'Charlotte Kobiella, Daniela Breidenstein, Albrecht Schmidt', p: 'Proceedings of CHI 2026, ACM', u: 'https://doi.org/10.1145/3772318.3790757', d: 'Untersucht, wie generative KI und Vibe Coding das Prototyping bei Personen mit unterschiedlichem technischem Vorwissen beschleunigen.' },
  { g: 'Vibe Coding und KI-gestützte Gestaltung', id: 'nng', y: '2026', t: 'GenUI vs. Vibe Coding: Who’s Designing?', a: 'Kate Moran', p: 'Nielsen Norman Group, 27.03.2026', u: 'https://www.nngroup.com/articles/genui-vs-vibe/', d: 'Unterscheidet Generative UI, bei der das System selbst über ein Interface entscheidet, von Vibe Coding, bei dem ein Mensch es beauftragt.' },
  { g: 'Vibe Coding und KI-gestützte Gestaltung', id: 'msd', y: '2025', t: 'Vibe coding makes prototyping close to code, closer to users', a: 'Microsoft Design, Interview mit Quirine van Walt Meijer', p: 'microsoft.design, 21.08.2025', u: 'https://microsoft.design/articles/vibe-coding-makes-prototyping-close-to-code-closer-to-users/', d: 'Praxisbericht: Prototypen im Browser verlagern den Fokus vom Aussehen zum Verhalten, machen Randfälle früher sichtbar und holen Barrierefreiheit in den Gestaltungsprozess.' },
  { g: 'Vibe Coding und KI-gestützte Gestaltung', id: 'karpathy', y: '2025', t: 'Beitrag, in dem der Begriff „vibe coding“ geprägt wird', a: 'Andrej Karpathy', p: 'X (vormals Twitter), 02.02.2025', u: 'https://x.com/karpathy/status/1886192184808149383', d: 'Ursprung des Begriffs. Karpathy beschreibt ihn ausdrücklich für Wegwerfprojekte am Wochenende.' },
  { g: 'Vibe Coding und KI-gestützte Gestaltung', id: 'willison', y: '2025', t: 'Not all AI-assisted programming is vibe coding (but vibe coding rocks)', a: 'Simon Willison', p: 'simonwillison.net, 19.03.2025', u: 'https://simonwillison.net/2025/Mar/19/vibe-coding/', d: 'Grenzt Vibe Coding von verantwortungsvoller KI-gestützter Entwicklung ab: Code, den man nicht erklären kann, gehört nicht ins Repository.' },
  { g: 'Context Engineering und Werkzeuge', id: 'zheng', y: '2024', t: 'When “A Helpful Assistant” Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models', a: 'Mingqian Zheng, Jiaxin Pei, Lajanugen Logeswaran u. a.', p: 'Findings of EMNLP 2024, ACL', u: 'https://doi.org/10.18653/v1/2024.findings-emnlp.888', d: 'Test mit 2.410 Fragen: Rollen im Systemprompt verbessern die Leistung nicht verlässlich, ihr Effekt ist weitgehend zufällig.' },
  { g: 'Context Engineering und Werkzeuge', id: 'openai-prompting', y: 'Online', t: 'Prompting', a: 'OpenAI', p: 'learn.chatgpt.com, Stand 12/2026', u: 'https://learn.chatgpt.com/docs/prompting', d: 'Empfiehlt, mit dem gewünschten Ergebnis zu beginnen, nur ergebnisrelevanten Kontext zu geben und einen Ablauf nur vorzugeben, wenn er selbst wichtig ist.' },
  { g: 'Context Engineering und Werkzeuge', id: 'codex-goal', y: 'Online', t: 'Follow a goal (Codex /goal)', a: 'OpenAI', p: 'learn.chatgpt.com, Stand 12/2026', u: 'https://learn.chatgpt.com/use-cases/follow-goals', d: 'Zielmodus von Codex: arbeitet über viele Runden auf ein Ziel mit prüfbarer Abbruchbedingung hin.' },
  { g: 'Context Engineering und Werkzeuge', id: 'claude-goal', y: 'Online', t: 'Claude Code: /goal', a: 'Anthropic', p: 'code.claude.com, Stand 12/2026', u: 'https://code.claude.com/docs/en/goal', d: 'Zielmodus von Claude Code: Nach jeder Runde prüft ein kleines Modell, ob die Bedingung erfüllt ist. Ab Version 2.1.139.' },
  { g: 'Context Engineering und Werkzeuge', id: 'anthropic-ce', y: '2025', t: 'Effective context engineering for AI agents', a: 'Anthropic Applied AI Team', p: 'anthropic.com/engineering, 29.09.2025', u: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents', d: 'Beschreibt Context Engineering als Kuratieren einer möglichst kleinen Menge hochrelevanter Information für ein Modell mit begrenzter Aufmerksamkeit.' },
  { g: 'Context Engineering und Werkzeuge', id: 'agentsmd', y: '2025', t: 'AGENTS.md – ein offenes Format für Anweisungen an Coding Agents', a: 'Agentic AI Foundation (Linux Foundation)', p: 'agents.md', u: 'https://agents.md/', d: 'Markdown-Datei neben der README mit Projektregeln, Befehlen und Konventionen für Coding Agents. Seit Dezember 2025 von der Agentic AI Foundation betreut.' },
  { g: 'Context Engineering und Werkzeuge', id: 'claudemd', y: 'Online', t: 'Claude Code: Memory und CLAUDE.md', a: 'Anthropic', p: 'Dokumentation, Stand 12/2026', u: 'https://code.claude.com/docs/en/memory', d: 'Werkzeugspezifisches Beispiel für projektweite Instruktionen, die ein Coding Agent bei jeder Sitzung lädt.' },
  { g: 'Context Engineering und Werkzeuge', id: 'figmamake', y: 'Online', t: 'Figma Make', a: 'Figma', p: 'help.figma.com, Stand 12/2026', u: 'https://help.figma.com/hc/en-us/categories/31304285531543-Figma-Make', d: 'Offizielle Dokumentation: Prompt- und designbasierte Erzeugung interaktiver Prototypen und Web-Apps, Planmodus, Veröffentlichen und Codeexport je nach Tarif.' },
  { g: 'Designprozess und Designsysteme', id: 'iso', y: '2019', t: 'ISO 9241-210:2019 Menschzentrierte Gestaltung interaktiver Systeme', a: 'ISO', p: 'Genf: International Organization for Standardization', u: 'https://www.iso.org/standard/77520.html', d: 'Norm für den menschzentrierten Gestaltungsprozess: Nutzungskontext verstehen, Anforderungen festlegen, Lösungen gestalten, evaluieren.' },
  { g: 'Designprozess und Designsysteme', id: 'dc', y: '2019', t: 'Framework for Innovation (Double Diamond)', a: 'Design Council', p: 'designcouncil.org.uk, Double Diamond seit 2005', u: 'https://www.designcouncil.org.uk/our-resources/framework-for-innovation/', d: 'Die vier Phasen Discover, Define, Develop, Deliver mit dem Wechsel aus Öffnen und Fokussieren.' },
  { g: 'Designprozess und Designsysteme', id: 'saksina', y: '2026', t: '3 levels of AI prototyping. Climb only as high as you need', a: 'Mariia Saksina', p: 'LinkedIn-Beitrag mit Infografik, Dezember 2026', u: 'https://lnkd.in/p/eyWG-x4e', d: 'Stufenmodell für KI-Prototyping: schnelles Mockup, Design-Sandbox, echter Code. Jede Stufe braucht mehr Einrichtung und kommt dem Produkt näher.' },
  { g: 'Designprozess und Designsysteme', id: 'houde', y: '1997', t: 'What do Prototypes Prototype?', a: 'Stephanie Houde, Charles Hill', p: 'In: Handbook of Human-Computer Interaction, 2. Aufl., Elsevier', u: '', d: 'Klassiker: Prototypen prüfen Rolle, Look and Feel oder Implementierung. Hilft bei der Frage, welche Fidelity eine Frage braucht.' },
  { g: 'Designprozess und Designsysteme', id: 'frost', y: '2016', t: 'Atomic Design', a: 'Brad Frost', p: 'atomicdesign.bradfrost.com', u: 'https://atomicdesign.bradfrost.com/', d: 'Methode, Interfaces aus Atomen, Molekülen, Organismen, Templates und Seiten aufzubauen.' },
  { g: 'Designprozess und Designsysteme', id: 'dtcg', y: '2025', t: 'Design Tokens Format Module 2025.10', a: 'W3C Design Tokens Community Group', p: 'Final Community Group Report, 28.10.2025', u: 'https://www.designtokens.org/tr/2025.10/', d: 'Erste stabile Fassung eines werkzeugübergreifenden JSON-Formats für Design Tokens. Kein W3C-Standard, aber für den Produktiveinsatz als stabil erklärt.' },
  { g: 'Qualität, Sicherheit und Verantwortung', id: 'wcag', y: '2023', t: 'Web Content Accessibility Guidelines (WCAG) 2.2', a: 'W3C', p: 'W3C Recommendation, aktualisiert 2024', u: 'https://www.w3.org/TR/WCAG22/', d: 'Zielstandard AA, u. a. 1.4.3 Kontrast, 2.1.1 Tastatur, 2.4.7 Fokus sichtbar, 2.5.8 Zielgröße, 3.3.1 Fehlererkennung.' },
  { g: 'Qualität, Sicherheit und Verantwortung', id: 'nielsen', y: '1994', t: '10 Usability Heuristics for User Interface Design', a: 'Jakob Nielsen', p: 'Nielsen Norman Group, aktualisiert 2024', u: 'https://www.nngroup.com/articles/ten-usability-heuristics/', d: 'Grundlage der heuristischen Evaluation. Ausführlich in der Lern-App UX & Evaluation.' },
  { g: 'Qualität, Sicherheit und Verantwortung', id: 'iso25010', y: '2023', t: 'ISO/IEC 25010:2023 Produktqualitätsmodell', a: 'ISO/IEC', p: 'Systems and software Quality Requirements and Evaluation (SQuaRE)', u: 'https://www.iso.org/standard/78176.html', d: 'Qualitätsmerkmale von Software wie Funktionalität, Zuverlässigkeit, Sicherheit, Wartbarkeit und Interaktionsfähigkeit.' },
  { g: 'Qualität, Sicherheit und Verantwortung', id: 'veracode', y: '2025', t: '2025 GenAI Code Security Report (Herstellerstudie)', a: 'Veracode', p: 'veracode.com, 30.07.2025', u: 'https://www.veracode.com/blog/genai-code-security-report/', d: 'Herstellerstudie eines Sicherheitsanbieters: In 45 % von 80 Programmieraufgaben erzeugten über 100 Modelle Code mit Sicherheitslücken. Als Hinweis auf ein Risiko lesen, nicht als neutrale Messung.' },
  { g: 'Qualität, Sicherheit und Verantwortung', id: 'owasp', y: '2025', t: 'OWASP Top 10 for Large Language Model Applications', a: 'OWASP Foundation', p: 'genai.owasp.org', u: 'https://genai.owasp.org/llm-top-10/', d: 'Risiken beim Einsatz von Sprachmodellen, u. a. Prompt Injection, Offenlegung sensibler Daten und übermäßige Handlungsbefugnis.' },
  { g: 'Qualität, Sicherheit und Verantwortung', id: 'dsgvo', y: '2016', t: 'Datenschutz-Grundverordnung (DSGVO), Art. 5 und 25', a: 'Europäische Union', p: 'Verordnung (EU) 2016/679', u: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj', d: 'Grundsätze der Datenminimierung und Datenschutz durch Technikgestaltung. Relevant, sobald ein Prototyp echte personenbezogene Daten verarbeitet.' }
];

/* ---------------- Vorlagen ---------------- */
const T = (id, t, when, body, ex) => ({ id, t, when, body, ex });
const TEMPLATES = [
  T('init', 'Projekt initialisieren', 'Zu Beginn, bevor eine Zeile Code entsteht. Legt Ziel, Grenzen und Arbeitsweise fest.',
`# Projektstart: [Projektname]

## Ziel
[Ein Satz: Welches Problem löst die Anwendung für wen?]

## Rahmen
- Plattform: [z. B. Web-App, mobil zuerst, ab 375 px]
- Technik: [z. B. HTML, CSS, JavaScript ohne Framework, kein Backend]
- Datenhaltung: [z. B. localStorage, nur fiktive Daten]
- Nicht im Umfang: [z. B. Login, Zahlung, echte Karten-API]

## Arbeitsweise
1. Lies die beigefügte Spezifikation vollständig.
2. Stelle offene Fragen, bevor du implementierst.
3. Schlage eine Dateistruktur und einen Plan in nummerierten Teilschritten vor. Warte auf meine Freigabe.
4. Setze danach jeweils einen Teilschritt um und beschreibe, wie ich ihn prüfen kann.`,
`# Projektstart: Campus Bike
## Ziel
Studierende finden auf dem Campus in unter einer Minute ein freies Fahrrad und reservieren es für 15 Minuten.
## Rahmen
- Web-App, mobil zuerst, ab 375 px · HTML, CSS, JS ohne Framework · localStorage, fiktive Stationen
- Nicht im Umfang: Login, Bezahlung, echte Karte`),
  T('prd', 'PRD erstellen lassen', 'Wenn Konzept und Flussdiagramm stehen und daraus ein strukturiertes Anforderungsdokument werden soll.',
`Erstelle aus meinen Notizen ein knappes Product Requirements Document (PRD) in Markdown mit diesen Abschnitten:
1. Problem und Ziel
2. Zielgruppe und Nutzungskontext
3. User Stories (Als … möchte ich … damit …)
4. Funktionale Anforderungen, priorisiert nach MoSCoW
5. Nichtfunktionale Anforderungen mit Messgröße
6. Akzeptanzkriterien (Gegeben – Wenn – Dann)
7. Nicht im Umfang
8. Offene Fragen

Erfinde keine Anforderungen. Markiere Annahmen ausdrücklich mit „ANNAHME:“.

Meine Notizen:
[Notizen, Interviewergebnisse, Flussdiagramm als Text]`,
`Notizen: „Räder oft weg, wenn man ankommt. Studis wollen vorher sehen, ob was frei ist. Max 15 Min reservieren. E-Bikes beliebt.“`),
  T('plan', 'Implementierungsplan', 'Vor jeder größeren Umsetzung. Zwingt zur Zerlegung in prüfbare Teilschritte.',
`Erstelle noch keinen Code. Schreibe einen Implementierungsplan für [Funktion/Projekt]:
- Zerlege die Arbeit in vertikale Teilschritte, die jeweils ein sichtbares, testbares Ergebnis liefern.
- Nenne für jeden Schritt: Ziel, betroffene Dateien, Prüfkriterium.
- Beginne mit dem kleinsten durchgängigen Ablauf (Happy Path), danach Zustände und Randfälle.
- Liste Risiken und offene Fragen auf.`,
`1. Stationsliste mit fiktiven Daten anzeigen (prüfen: 6 Stationen sichtbar)
2. Station öffnen, Detailansicht (prüfen: Zurück funktioniert)
3. Fahrrad reservieren, Bestätigung mit Countdown (prüfen: Reservierung übersteht Neuladen)
4. Stornieren · 5. Leer-, Fehler-, Offline-Zustände · 6. Accessibility-Prüfung`),
  T('wireframe', 'Wireframe übergeben', 'Wenn ein Wireframe (Skizze, Screenshot) als Struktur dienen soll, nicht als finales Design.',
`Im Anhang ist ein Wireframe von [Screen].
- Übernimm Struktur, Reihenfolge und Hierarchie der Elemente.
- Übernimm NICHT die Graustufen, Platzhaltertexte oder Strichstärken. Die Gestaltung kommt aus dem Designsystem.
- Beschreibe zuerst in einer Liste, welche Elemente du erkennst, und frage nach, wo das Wireframe mehrdeutig ist.
Elemente, die das Wireframe nicht zeigt, aber nötig sind: [z. B. Leerzustand, Fehlermeldung]`,
`Wireframe „Station Detail“: Kopf mit Stationsname und Entfernung, Liste der Räder mit Typ und Akkustand, unten fixierter Button „Reservieren“.`),
  T('ds', 'Designsystem übergeben', 'Bevor Screens entstehen. Macht Gestaltung maschinenlesbar.',
`Verwende ausschließlich das folgende Designsystem.
- Tokens: siehe tokens.css (Custom Properties) bzw. tokens.json. Keine eigenen Farb-, Abstands- oder Schriftwerte.
- Komponenten: [Liste mit Varianten und Zuständen]
- Regeln: [z. B. eine primäre Aktion pro Screen, Abstände nur in Stufen des Spacing-Tokens, Mindestzielgröße 44 px]
Wenn du einen Wert brauchst, den es nicht gibt, frage nach, statt ihn zu erfinden.

[tokens einfügen]`,
`--color-action-primary: #5B2E90; --space-2: 8px; --space-4: 16px; --radius-m: 12px; --font-size-body: 16px …`),
  T('component', 'Komponente implementieren', 'Für einzelne Bausteine mit klarer Schnittstelle.',
`Implementiere die Komponente [Name].
Zweck: [wofür]
Inhalt/Eingaben: [Daten, z. B. Stationsname, Anzahl Räder]
Varianten: [z. B. kompakt, ausführlich]
Zustände: Default, Hover, Focus, Active, Disabled, Loading, Error [streichen, was nicht zutrifft]
Barrierefreiheit: [Rolle, Beschriftung, Tastaturbedienung]
Akzeptanzkriterien:
- [Kriterium 1]
- [Kriterium 2]
Verwende nur vorhandene Tokens. Ändere keine anderen Komponenten.`,
`Komponente StationCard: Name, Entfernung, verfügbare Räder als Zahl und Text („3 frei“), Variante „keine Räder“ mit Hinweis. Ganze Karte ist ein Link, Fokus sichtbar.`),
  T('interaction', 'Interaktion implementieren', 'Für Abläufe mit Ereignissen und Zustandswechseln.',
`Implementiere die Interaktion [Name].
Auslöser: [Ereignis]
Ablauf: [Schritt 1 → Schritt 2 → …]
Zustände und Übergänge: [Zustand A] –[Ereignis]→ [Zustand B]
Systemfeedback: [was sieht/hört die Person in jedem Schritt]
Randfälle: [z. B. doppeltes Tippen, Abbruch, keine Verbindung]
Bewegung: [Dauer, Easing, Verhalten bei prefers-reduced-motion]`,
`Reservieren: Tippen → Loading (Button deaktiviert, „Wird reserviert …“) → Success (Bestätigung, Countdown 15:00) oder Error („Rad wurde gerade vergeben. Nächstes freies Rad: E-Bike 12“).`),
  T('adjust', 'Bestehendes Interface anpassen', 'Wenn etwas Funktionierendes verändert werden soll.',
`Ändere in [Datei/Screen] nur Folgendes: [Änderung].
Unverändert bleiben müssen: [Funktionen, Komponenten, Texte].
Zeige mir vor der Umsetzung die geplanten Änderungen als Liste.
Prüfe danach: [Prüfschritte].`,
`Ändere in der Stationsliste nur die Sortierung: nach Entfernung aufsteigend. Filter, Kartenansicht und Reservierung bleiben unverändert.`),
  T('designfix', 'Gezielte Designkorrektur', 'Wenn das Ergebnis funktioniert, aber gestalterisch abweicht.',
`Gestalterische Korrektur in [Screen/Komponente]:
Ist: [was zu sehen ist, ggf. Screenshot]
Soll: [was zu sehen sein soll, mit Token-Namen]
Grund: [Design Intent, z. B. Hierarchie, Lesbarkeit]
Ändere ausschließlich die Darstellung. Keine Logik, keine Texte, keine anderen Komponenten.`,
`Ist: Der Stationsname ist kleiner als die Entfernung. Soll: Name in --font-size-title, Entfernung in --font-size-small und --color-text-muted. Grund: Name ist das wichtigste Erkennungsmerkmal.`),
  T('responsive', 'Responsive Optimierung', 'Wenn die Darstellung auf bestimmten Breiten nicht funktioniert.',
`Optimiere [Screen] für diese Breiten: 375, 390, 768, 1024, 1440 px.
Regeln:
- Kein horizontales Scrollen bei 320 px.
- Umbrüche dort, wo der Inhalt es braucht, nicht bei Gerätegrößen.
- Zielgrößen mindestens 44 × 44 px.
- Text bis 200 % Vergrößerung ohne Verlust von Inhalt.
Beschreibe für jede Breite kurz das Layout, bevor du änderst.`,
`Stationsliste: ab 768 px Liste links und Karte rechts nebeneinander (Master-Detail), darunter übereinander mit Umschalter Liste/Karte.`),
  T('debug', 'Debugging', 'Wenn etwas nicht wie erwartet funktioniert.',
`Fehlerbericht
Schritte zur Reproduktion:
1. [Schritt]
2. [Schritt]
Erwartet: [Verhalten]
Tatsächlich: [Verhalten]
Häufigkeit: [immer / manchmal / nur bei …]
Konsole: [Fehlermeldung wörtlich oder „keine“]
Umgebung: [Browser, Breite]

Bitte zuerst die Ursache erklären, dann eine minimale Korrektur vorschlagen. Ändere nur, was für die Korrektur nötig ist.`,
`1. Filter „nur E-Bikes“ aktivieren 2. Station Mensa öffnen. Erwartet: nur E-Bikes. Tatsächlich: auch Stadträder. Immer. Konsole: keine Fehler. Chrome, 390 px.`),
  T('a11y', 'Accessibility-Audit', 'Vor jedem Test mit Nutzenden und vor der Abgabe.',
`Prüfe [Screen/Anwendung] gegen WCAG 2.2 AA und berichte als Tabelle (Kriterium, Fundstelle, Problem, Vorschlag, Priorität):
- Semantik: Überschriftenhierarchie, Landmarks, echte Buttons und Links
- Tastatur: alles erreichbar, logische Reihenfolge, sichtbarer Fokus, keine Fallen
- Formulare: Labels, Fehlermeldungen mit Textbezug
- Kontrast: Text 4,5 : 1, große Schrift und UI-Elemente 3 : 1
- Zielgröße, Zoom bis 200 %, Reflow bei 320 px, prefers-reduced-motion
Ändere noch nichts. Markiere, was nur Menschen prüfen können.`,
`Fund: „Reservieren“ ist ein div mit Klick-Handler. Problem: per Tastatur nicht erreichbar, nicht als Schaltfläche angekündigt. Vorschlag: <button>. Priorität: hoch.`),
  T('uxaudit', 'UX-Audit', 'Zur strukturierten Bewertung eines KI-generierten Prototyps.',
`Bewerte [Anwendung] anhand der zehn Heuristiken nach Nielsen und der folgenden Aufgaben:
Aufgaben: [z. B. freies E-Bike finden und reservieren; Reservierung stornieren]
Für jedes Problem: Heuristik, Fundstelle, Beschreibung, Schweregrad 0–4, Vorschlag.
Trenne Beobachtungen von Vermutungen. Eine Expertenbewertung ersetzt keinen Test mit Nutzenden.`,
`Heuristik 1 Sichtbarkeit des Systemstatus: Nach „Reservieren“ fehlt jede Rückmeldung für 2 Sekunden. Schweregrad 3.`),
  T('functest', 'Funktionstest', 'Nach jedem Entwicklungsschritt.',
`Erstelle eine Testliste für [Funktion] mit:
- Happy Path
- Randfällen (leer, Fehler, offline, doppelt auslösen, Abbruch)
- Persistenz (Neuladen, zweiter Tab)
Format: Nr., Schritte, erwartetes Ergebnis, Ergebnis (bestanden/nicht bestanden).
Führe die Tests aus, soweit du kannst, und markiere, welche ich manuell prüfen muss.`,
`T1 Reservieren E-Bike an Mensa → Bestätigung, Countdown läuft · T2 Seite neu laden → Reservierung noch sichtbar · T3 Zweimal schnell tippen → nur eine Reservierung`),
  T('regression', 'Regressionstest', 'Nach jeder Änderung an bestehendem Code.',
`Du hast gerade [Änderung] umgesetzt. Prüfe, ob folgende vorher funktionierende Abläufe weiterhin funktionieren:
1. [Ablauf]
2. [Ablauf]
3. [Ablauf]
Berichte pro Ablauf: unverändert / verändert (wie?) / defekt. Behebe nichts ohne Rückfrage.`,
`Nach Änderung der Filterlogik prüfen: Stationsliste lädt · Reservieren · Stornieren · Kartenansicht · Leerzustand bei Filter ohne Treffer`),
  T('refactor', 'Refactoring', 'Wenn Code funktioniert, aber unübersichtlich geworden ist.',
`Refaktoriere [Datei/Bereich], ohne das sichtbare Verhalten zu ändern.
Ziele: [z. B. doppelte Logik zusammenführen, Funktionen benennen, Tokens statt fester Werte]
Vorgehen: zuerst Plan, dann kleine Schritte. Nach jedem Schritt muss die App wie vorher funktionieren.
Liste am Ende auf, was sich geändert hat und was ich testen soll.`,
`Die Verfügbarkeitsberechnung steht dreimal in app.js. Zusammenführen in eine Funktion availableBikes(station, filter).`),
  T('doc', 'Projektdokumentation', 'Am Ende jeder Iteration und vor Abgabe oder Übergabe.',
`Erstelle bzw. aktualisiere die README.md mit:
- Zweck und Zielgruppe
- Start (Befehle) und Dateistruktur
- Funktionen und bekannte Einschränkungen
- Designsystem (Verweis auf Tokens)
- Testergebnisse
- KI-Einsatz: Werkzeuge, wichtigste Prompts, Entscheidungen, was manuell geprüft wurde
Schreibe nichts, was nicht im Projekt nachweisbar ist.`,
`KI-Einsatz: Claude Code für Implementierung (Schritte 1–6), Prompts in /docs/prompts.md. Manuell geprüft: Tastaturbedienung, Kontraste, Texte.`)
];

/* ---------------- Checklisten ---------------- */
const CHECKLISTS = [
  ['Projektvorbereitung', ['Problem in einem Satz formuliert', 'Zielgruppe und Nutzungskontext benannt', 'Erfolgskriterium festgelegt (woran erkennen wir, dass es funktioniert?)', 'Umfang und „nicht im Umfang“ notiert', 'Werkzeug nach Aufgabe gewählt, nicht nach Gewohnheit', 'Datenschutz geklärt: nur fiktive Daten, keine Geheimnisse im Projekt', 'Versionsverwaltung (z. B. Git) eingerichtet']],
  ['UX-Konzeption', ['Nutzungsszenario beschrieben', 'Informationsarchitektur skizziert', 'User Flow für die Hauptaufgabe gezeichnet', 'Flussdiagramm mit Entscheidungen und Fehlerwegen', 'Wireframes der Kernscreens', 'Annahmen als Hypothesen formuliert']],
  ['Projektspezifikation', ['User Stories mit Rolle, Ziel, Nutzen', 'Funktionale Anforderungen priorisiert (MoSCoW)', 'Nichtfunktionale Anforderungen messbar', 'Akzeptanzkriterien prüfbar (Gegeben – Wenn – Dann)', 'Randfälle und Zustände aufgeführt', 'Offene Fragen gesammelt', 'Implementierungsplan in Teilschritten']],
  ['Designsystem', ['Farb-Tokens semantisch benannt (z. B. action.primary)', 'Text-/Hintergrund-Paare auf Kontrast geprüft', 'Typografische Skala festgelegt', 'Spacing-Skala festgelegt', 'Radius, Rahmen, Schatten als Tokens', 'Kernkomponenten mit Varianten und Zuständen', 'Export als CSS Custom Properties und JSON']],
  ['Design-Handoff', ['Wireframes und Screens mit Namen', 'Tokens und Komponentenliste beigefügt', 'Zustände je Komponente dokumentiert', 'Interaktionen und Übergänge beschrieben', 'Responsive Verhalten je Breite beschrieben', 'Texte final oder als Platzhalter markiert']],
  ['Funktionale Implementierung', ['Plan vor Umsetzung freigegeben', 'Schrittweise umgesetzt, nach jedem Schritt getestet', 'Nach jedem funktionierenden Schritt Commit', 'Nur vorhandene Tokens verwendet', 'Keine ungefragten Zusatzfunktionen', 'Daten bleiben nach Neuladen erhalten (falls gefordert)']],
  ['Interaktionszustände', ['Default, Hover, Focus, Active', 'Disabled mit Begründung', 'Loading mit Rückmeldung', 'Empty mit Erklärung und nächstem Schritt', 'Error verständlich und mit Ausweg', 'Success bestätigt das Ergebnis', 'Offline-Verhalten festgelegt']],
  ['Debugging', ['Fehler reproduziert', 'Erwartetes und tatsächliches Verhalten notiert', 'Konsole geprüft', 'Screenshot oder Aufzeichnung erstellt', 'Korrekturanweisung mit Abgrenzung formuliert', 'Korrektur getestet', 'Regressionstest durchgeführt']],
  ['Usability-Evaluation', ['Testaufgaben aus User Stories abgeleitet', 'Heuristische Evaluation durchgeführt', 'Mindestens 5 Testpersonen der Zielgruppe', 'Beobachtungen und Interpretationen getrennt', 'Probleme nach Schweregrad priorisiert', 'Änderungen erneut getestet']],
  ['Barrierefreiheit', ['Semantisches HTML (button, nav, main, label)', 'Überschriftenhierarchie lückenlos', 'Alles per Tastatur bedienbar', 'Fokus sichtbar', 'Kontraste nach WCAG AA', 'Formularfelder mit Label, Fehler mit Text', 'Zielgrößen mindestens 24 px, besser 44 px', 'Information nicht nur über Farbe', 'prefers-reduced-motion berücksichtigt', 'Zoom 200 % und Reflow bei 320 px geprüft', 'Mit Screenreader stichprobenartig getestet']],
  ['Technische Qualität', ['Keine Fehler in der Browser-Konsole', 'Keine Geheimnisse (API-Schlüssel) im Code', 'Abhängigkeiten bekannt und begründet', 'Dateistruktur verständlich', 'Keine toten Funktionen oder Buttons', 'Performance auf Mittelklasse-Smartphone geprüft', 'Code für Übergabe kommentiert, wo nötig']],
  ['Projektdokumentation', ['README mit Start, Struktur, Funktionen', 'Designentscheidungen begründet', 'KI-Einsatz dokumentiert (Werkzeuge, Prompts, Iterationen)', 'Manuell geprüfte Punkte benannt', 'Bekannte Einschränkungen offen genannt', 'Quellen und Lizenzen der Assets']],
  ['Abschluss und Abgabe', ['Prototyp lokal lauffähig', 'UX Implementation Package vollständig', 'Testergebnisse beigefügt', 'Reifegrad ehrlich eingeordnet (Prototyp, nicht Produkt)', 'Alle Dateien benannt und vollständig', 'Abgabeform und Frist geprüft']]
];

/* ---------------- Briefing Builder: 20 Felder in 6 Schritten ---------------- */
const BUILDER = {
  steps: [
    { t: 'Projekt', f: [
      ['title', 'Projekttitel', 'line', 'Kurz und eindeutig.', 'Campus Bike'],
      ['problem', 'Problemstellung', 'text', 'Welches Problem erleben Menschen heute? Beobachtung statt Lösung.', 'Studierende laufen zu Fahrradstationen und finden dort kein freies Rad. Ob ein Rad verfügbar ist, sieht man erst vor Ort. Besonders E-Bikes sind morgens schnell vergeben.'],
      ['goal', 'Zielsetzung', 'text', 'Woran erkennen Sie, dass die Anwendung erfolgreich ist? Möglichst messbar.', 'Studierende finden in unter 60 Sekunden ein verfügbares Rad in ihrer Nähe und können es 15 Minuten lang reservieren. Ziel des Prototyps: Den Ablauf mit 5 Testpersonen prüfen.'] ] },
    { t: 'Menschen', f: [
      ['audience', 'Zielgruppe', 'text', 'Wer nutzt die Anwendung? Merkmale, die für die Gestaltung wichtig sind.', 'Studierende und Beschäftigte der Hochschule, 18–65 Jahre, unterschiedliche Technikerfahrung, darunter Menschen mit Sehbeeinträchtigung.'],
      ['context', 'Nutzungskontext', 'text', 'Wo, wann, mit welchem Gerät, unter welchen Bedingungen?', 'Unterwegs zwischen zwei Veranstaltungen, Smartphone in einer Hand, oft im Gehen, draußen bei Sonnenlicht, teils schlechter Empfang.'],
      ['stories', 'User Stories', 'text', 'Eine pro Zeile: Als [Rolle] möchte ich [Ziel], damit [Nutzen].', 'Als Studentin möchte ich sehen, welche Station in meiner Nähe freie E-Bikes hat, damit ich nicht umsonst hinlaufe.\nAls Student möchte ich ein Rad reservieren, damit es noch da ist, wenn ich ankomme.\nAls Nutzerin möchte ich eine Reservierung stornieren, damit das Rad für andere frei wird.'] ] },
    { t: 'Struktur', f: [
      ['ia', 'Informationsarchitektur', 'text', 'Hauptbereiche und ihre Hierarchie.', 'Onboarding (einmalig) · Stationen (Liste | Karte, Filter) › Station (Räder) › Reservierung bestätigen · Meine Reservierung (Countdown, Stornieren)'],
      ['flows', 'User Flows', 'text', 'Hauptablauf und wichtigste Alternativen als Schrittfolge.', 'Start → Stationen (Liste) → Filter „E-Bike“ → Station Mensa → E-Bike 12 wählen → Reservieren → Bestätigung mit Countdown → (optional) Stornieren\nAlternative: Station ohne Räder → Hinweis auf nächste Station mit Rädern'],
      ['fr', 'Funktionale Anforderungen', 'text', 'Was die Anwendung tun muss. Priorität mit MUSS/SOLL/KANN.', 'MUSS: Stationen als Liste mit Anzahl freier Räder\nMUSS: Filter nach Radtyp und „nur verfügbar“\nMUSS: Rad reservieren, eine Reservierung gleichzeitig, 15 Minuten\nMUSS: Reservierung stornieren\nSOLL: Kartenansicht mit fiktivem Campusplan\nKANN: Onboarding in drei Schritten'],
      ['nfr', 'Nichtfunktionale Anforderungen', 'text', 'Qualitäten mit Messgröße: Leistung, Barrierefreiheit, Datenschutz …', 'Stationsliste sichtbar in unter 1 s · WCAG 2.2 AA · funktioniert ab 320 px Breite ohne horizontales Scrollen · keine Übertragung personenbezogener Daten'] ] },
    { t: 'Gestaltung', f: [
      ['visual', 'Visuelles Erscheinungsbild', 'text', 'Anmutung, Referenzen, was vermieden werden soll.', 'Ruhig, klar, campusnah. Ein kräftiges Violett als Aktionsfarbe, sonst neutrale Flächen. Keine Verläufe, keine Glas-Effekte, keine Emojis. Referenz: Designsystem der Hochschule.'],
      ['ds', 'Designsystem', 'text', 'Tokens oder Verweis auf Token-Datei.', 'Tokens in tokens.css: --color-action-primary #5B2E90, --color-surface #FFFFFF, --color-text #1F2937, Schrift IBM Plex Sans 16/24, Spacing 4-8-12-16-24-32, Radius 12 px. Keine weiteren Werte verwenden.'],
      ['components', 'Komponenten', 'text', 'Bausteine mit Varianten.', 'Button (primär, sekundär, Text) · StationCard (verfügbar, wenige, keine) · BikeItem (Stadtrad, E-Bike mit Akkustand, Lastenrad) · FilterChip · Banner (Info, Fehler, Offline) · Countdown'],
      ['states', 'Interaktionszustände', 'text', 'Welche Zustände braucht welche Komponente?', 'Buttons: Default, Hover, Focus, Active, Disabled, Loading · Liste: Loading, Empty (Filter ohne Treffer), Error · Reservierung: Success, abgelaufen, storniert · Global: Offline-Banner'] ] },
    { t: 'Technik', f: [
      ['tech', 'Technische Rahmenbedingungen', 'text', 'Plattform, Sprachen, erlaubte Abhängigkeiten, Start.', 'Statische Web-App aus HTML, CSS und JavaScript ohne Framework und ohne Build-Schritt. Start über einen lokalen Webserver (z. B. npx serve). Keine externen Bibliotheken.'],
      ['data', 'Datenhaltung', 'text', 'Woher kommen Daten, wo werden sie gespeichert?', 'Fiktive Stationen und Räder in data.js. Reservierung in localStorage unter dem Schlüssel campusbike:reservation. Kein Backend, keine echten Personendaten.'],
      ['a11y', 'Accessibility-Anforderungen', 'text', 'Konkrete Kriterien statt „barrierefrei“.', 'Alle Bedienelemente per Tastatur, sichtbarer Fokus, Zielgröße mind. 44 × 44 px, Kontrast AA, Verfügbarkeit nicht nur über Farbe (Zahl und Text), Countdown für Screenreader nur jede Minute ansagen, prefers-reduced-motion.'] ] },
    { t: 'Abnahme', f: [
      ['ac', 'Akzeptanzkriterien', 'text', 'Gegeben – Wenn – Dann, eines pro Zeile.', 'Gegeben Filter „E-Bike“, wenn ich eine Station öffne, dann sehe ich nur E-Bikes.\nGegeben eine aktive Reservierung, wenn ich die Seite neu lade, dann ist sie mit korrektem Restcountdown sichtbar.\nGegeben eine Station ohne Räder, wenn ich sie öffne, dann sehe ich einen Hinweis und die nächste Station mit freien Rädern.'],
      ['impl', 'Implementierungsschritte', 'text', 'Vertikale Teilschritte mit Prüfkriterium.', '1. Stationsliste mit Daten · 2. Detailansicht · 3. Reservieren mit Bestätigung · 4. Stornieren und Persistenz · 5. Filter · 6. Zustände (Empty, Error, Offline) · 7. Kartenansicht · 8. Accessibility-Prüfung'],
      ['tests', 'Testanforderungen', 'text', 'Was wird wie geprüft?', 'Funktionstest aller Akzeptanzkriterien nach jedem Schritt · Regressionstest nach jeder Änderung · Tastaturtest · Kontrastprüfung · Ansichten bei 375, 768 und 1440 px · Usability-Test mit 5 Studierenden'] ] }
  ],
  preamble: `## Arbeitsanweisung für das KI-Werkzeug
1. Lies diese Spezifikation vollständig, bevor du etwas umsetzt.
2. Erstelle zuerst einen Implementierungsplan in nummerierten, einzeln prüfbaren Teilschritten und warte auf Freigabe.
3. Liste offene oder widersprüchliche Anforderungen auf und stelle Rückfragen, statt Annahmen zu treffen. Markiere unvermeidliche Annahmen mit „ANNAHME:“.
4. Setze jeweils nur einen Teilschritt um. Nenne danach, wie ich ihn prüfen kann, und welche Akzeptanzkriterien er erfüllt.
5. Ändere nichts außerhalb des aktuellen Teilschritts. Füge keine Funktionen hinzu, die nicht gefordert sind.
6. Verwende ausschließlich die angegebenen Design Tokens und Komponenten.`
};

/* ---------------- Project Lab: UX Implementation Package (10 Bestandteile) ---------------- */
const PACKAGE = [
  ['konzept', 'Konzept', 'Problem, Zielgruppe, Nutzungskontext', 'Problem: …\nZielgruppe: …\nNutzungskontext: …\nErfolgskriterium: …'],
  ['ia', 'Informationsarchitektur', 'Struktur und Navigation', 'Bereiche und Hierarchie, z. B. als eingerückte Liste.'],
  ['flow', 'User Flow', 'Zentrale Nutzungsabläufe', 'Hauptablauf als Schrittfolge, wichtige Alternativen und Fehlerwege.'],
  ['wireframes', 'Wireframes', 'Struktur der zentralen Screens', 'Je Screen: Name, Elemente von oben nach unten, primäre Aktion. Skizzen als Bilddateien beilegen.'],
  ['spec', 'Spezifikation', 'Funktionen und Anforderungen', 'User Stories, funktionale und nichtfunktionale Anforderungen, Akzeptanzkriterien. Tipp: aus dem Briefing Builder übernehmen.'],
  ['ds', 'Designsystem', 'Tokens, Komponenten, Gestaltungsregeln', 'Tokens (oder Verweis auf tokens.json), Komponenten mit Varianten, Regeln.'],
  ['states', 'State-Modell', 'Zustände und Interaktionslogik', 'Zustand –Ereignis→ Folgezustand, je Komponente oder Ablauf.'],
  ['plan', 'Implementierungsplan', 'Priorisierte Arbeitsschritte', 'Nummerierte vertikale Teilschritte mit Prüfkriterium.'],
  ['test', 'Testplan', 'Funktionen, Usability, Accessibility', 'Funktionstests, Usability-Aufgaben, Accessibility-Prüfungen.'],
  ['ki', 'KI-Dokumentation', 'Prompts, Iterationen und Entscheidungen', 'Werkzeug und Version, wichtigste Prompts, was übernommen, verworfen oder manuell geändert wurde und warum.']
];

return { QUIZ, QUIZ_TOPICS, GL, LIT, TEMPLATES, CHECKLISTS, BUILDER, PACKAGE };
})();
