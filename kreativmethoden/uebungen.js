/* Übungsdaten */

/* Ü1: [Tätigkeit, Phase, Erklärung] */
export const prozessPhasenOpt = [['discover', 'Discover · Entdecken'], ['define', 'Define · Definieren'], ['develop', 'Develop · Entwickeln'], ['deliver', 'Deliver · Umsetzen']];
export const prozessTaetigkeiten = [
  ['Studierende in der Mensa beobachten, wie sie ihr Essen auswählen', 'discover', 'Beobachten erweitert das Verständnis des Problems: erste Raute, divergent.'],
  ['Recherchieren, wie andere Mensen und Cafés für vegetarische Gerichte werben', 'discover', 'Recherche öffnet den Problemraum.'],
  ['Ein Moodboard mit Stimmungen zu „frisch“ und „appetitlich“ sammeln', 'discover', 'Das Moodboard sammelt Eindrücke, bevor die Aufgabe feststeht.'],
  ['Interviews auswerten und die Erkenntnisse clustern', 'define', 'Ordnen und Verdichten schließt den Problemraum.'],
  ['Die Aufgabe als „Wie könnten wir …?“-Frage formulieren', 'define', 'Die Frage steht am Ende der ersten Raute.'],
  ['Kriterien für die spätere Auswahl festlegen', 'define', 'Kriterien werden aus dem geklärten Problem abgeleitet, bevor Ideen entstehen.'],
  ['Brainwriting 6-3-5 im Team', 'develop', 'Ideensammlung öffnet den Lösungsraum.'],
  ['Acht Thumbnails für das Plakat zeichnen', 'develop', 'Viele Varianten skizzieren ist divergent: Develop.'],
  ['Einen Morphologischen Kasten aufstellen', 'develop', 'Systematisches Kombinieren erzeugt Lösungsmöglichkeiten.'],
  ['Mit Dot-Voting drei Favoriten bestimmen', 'deliver', 'Auswählen schließt den Lösungsraum.'],
  ['Den Prototyp des Aufstellers mit fünf Studierenden testen', 'deliver', 'Testen und Verbessern gehören zur Umsetzung.'],
  ['Die Reinzeichnung an die Druckerei übergeben', 'deliver', 'Die Übergabe ist der letzte Schritt der zweiten Raute.']
];

/* Ü4: SCAMPER-Hinweise */
export const scamperFragen = [
  ['S', 'Ersetzen', 'Was lässt sich durch etwas anderes ersetzen: Bild, Material, Ort, Medium?'],
  ['C', 'Kombinieren', 'Was lässt sich verbinden: mit einem anderen Medium, einer Funktion, einer Idee?'],
  ['A', 'Anpassen', 'Was lässt sich von anderswo übernehmen: aus einer anderen Branche, Epoche, Gattung?'],
  ['M', 'Verändern', 'Was wird anders, wenn es viel größer, kleiner, länger oder anders geformt ist?'],
  ['P', 'Zweckentfremden', 'Wofür lässt sich der Entwurf noch nutzen, für wen sonst?'],
  ['E', 'Weglassen', 'Was lässt sich weglassen, bis nur noch das Wesentliche bleibt?'],
  ['R', 'Umkehren', 'Was passiert, wenn Reihenfolge, Richtung oder Rollen umgekehrt werden?']
];

/* Ü5: Bewertungsfehler [Situation, Fehler, Erklärung] */
export const fehlerOpt = [['vertraut', 'Vorliebe für das Vertraute'], ['anker', 'Ankereffekt'], ['ikea', 'IKEA-Effekt'], ['halo', 'Halo-Effekt'], ['gruppe', 'Gruppendenken']];
export const fehlerFaelle = [
  ['Lena bewertet ihre eigene Idee deutlich höher als gleichwertige Ideen der anderen.', 'ikea', 'Selbst Gemachtes wird überschätzt. Gegenmittel: anonym bewerten.'],
  ['Ein Entwurf ist schon farbig ausgearbeitet, die anderen sind Bleistiftskizzen. Der farbige gewinnt in allen Kriterien.', 'halo', 'Die schöne Darstellung überstrahlt alles. Gegenmittel: gleicher Detailgrad für alle.'],
  ['Die erste vorgestellte Idee wird zum Maßstab. Alle weiteren werden nur noch daran gemessen, ob sie besser oder schlechter sind.', 'anker', 'Die erste Idee wirkt als Anker. Gegenmittel: still und unabhängig bewerten.'],
  ['Niemand äußert Bedenken gegen den Favoriten, weil die Stimmung im Team so gut ist.', 'gruppe', 'Einigkeit wird wichtiger als Zweifel. Gegenmittel: eine Person übernimmt bewusst die Gegenrolle.'],
  ['Alle fanden die Rätsel-Idee am originellsten, gewählt wird trotzdem das klassische Plakat mit Foto, „weil Plakate funktionieren“.', 'vertraut', 'Das Sichere schlägt das Originelle. Gegenmittel: Originalität als Kriterium gewichten.']
];

/* Ü6: Bausteine [id, Name, Minuten, Typ, Beschreibung]. Typen: start, klaeren, offen, ordnen, schliessen, pause, ende */
export const typNamen = { start: 'Einstieg', klaeren: 'Aufgabe klären', offen: 'Ideen sammeln', ordnen: 'Ordnen', schliessen: 'Auswählen', pause: 'Pause', ende: 'Abschluss' };
export const bausteine = [
  ['warmup', 'Warm-up „30 Kreise“', 10, 'start', 'Kreise in drei Minuten in Gegenstände verwandeln, Hemmungen abbauen'],
  ['ziel', 'Ziel, Ablauf und Regeln', 5, 'start', 'Begrüßung, Ziel des Workshops, Regeln sichtbar machen'],
  ['hmw', '„Wie könnten wir …?“-Frage schärfen', 15, 'klaeren', 'Briefing vorstellen und die Frage gemeinsam formulieren (Kapitel 04)'],
  ['persona', 'Persona vorstellen', 10, 'klaeren', 'Die Zielgruppe greifbar machen (Kapitel 04)'],
  ['brainwriting', 'Brainwriting 6-3-5', 30, 'offen', 'Alle schreiben gleichzeitig und entwickeln weiter (Kapitel 05)'],
  ['brainstorming', 'Brainstorming, erst still, dann gemeinsam', 20, 'offen', 'Erst allein notieren, dann vorstellen und weiterdenken (Kapitel 05)'],
  ['reizwort', 'Reizwort-Runde', 10, 'offen', 'Zufallswörter mit der Aufgabe verbinden (Kapitel 05)'],
  ['kopfstand', 'Kopfstandmethode', 15, 'offen', 'Die Frage umkehren und die Antworten zurückdrehen (Kapitel 05)'],
  ['crazy8', 'Crazy 8s', 10, 'offen', 'Acht Skizzen in acht Minuten (Kapitel 08)'],
  ['kasten', 'Morphologischer Kasten', 20, 'offen', 'Parameter und Ausprägungen kombinieren (Kapitel 07)'],
  ['disney', 'Walt-Disney-Methode', 30, 'offen', 'Eine Idee als Träumer, Realist und Kritiker durchdenken (Kapitel 06)'],
  ['cluster', 'Clustern', 10, 'ordnen', 'Ideen gruppieren und benennen (Kapitel 05)'],
  ['dot', 'Dot-Voting', 5, 'schliessen', 'Still und gleichzeitig Punkte verteilen (Kapitel 09)'],
  ['matrix', 'Aufwand-Wirkungs-Matrix', 10, 'schliessen', 'Favoriten nach Aufwand und Wirkung einordnen (Kapitel 09)'],
  ['huete', 'Sechs Denkhüte zum Favoriten', 20, 'schliessen', 'Die Favoritenidee mit allen Hüten prüfen (Kapitel 06)'],
  ['pause', 'Pause', 10, 'pause', 'Kurze Pause, gut nach intensiven Ideenphasen'],
  ['abschluss', 'Nächste Schritte und Feedback', 10, 'ende', 'Wer macht was bis wann? Kurze Feedbackrunde, Fotos der Wände']
];
