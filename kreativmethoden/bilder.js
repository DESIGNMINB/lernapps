/* Alle Fotos sind KI-generierte Stimmungsbilder (Magnific, November 2026) ohne reale Vorlage. Schemazeichnungen: diagramme.js */
const ki = { ki: true, w: 1000, h: 750 };
export const bilder = {
  hero: { ...ki, file: 'hero.webp', w: 1200, h: 900,
    caption: 'Kreativworkshop im Atelier: Thumbnails auf dem Tisch, Haftnotizen in Gruppen an der Wand',
    alt: 'Zwei Studierende an einem Holztisch voller kleiner Bleistiftskizzen; eine zeichnet in ein Skizzenbuch, der andere zeigt auf eine Skizze. An der Wand hängen Haftnotizen in Gruppen.' },
  skizzenbuch: { ...ki, file: 'skizzenbuch.webp',
    caption: 'Viele Ideen, eine Auswahl: Die meisten Skizzen sind verworfen, eine ist eingekreist',
    alt: 'Aufgeschlagenes Skizzenbuch mit vielen kleinen Bleistiftskizzen von Lampen und Möbeln, fast alle durchgestrichen, eine Lampe violett eingekreist; daneben Bleistift und Radiergummi.' },
  pause: { ...ki, file: 'pause.webp',
    caption: 'Inkubation: Eine Pause mit Abstand zur Aufgabe gehört zum kreativen Prozess',
    alt: 'Eine Studentin sitzt mit einer Tasse am Fenster und blickt auf einen grünen Campus; neben ihr liegt ein Skizzenbuch auf der Fensterbank.' },
  diamant: { ...ki, file: 'diamant.webp',
    caption: 'Der Doppeldiamant an der Wand: Ideen öffnen sich und werden wieder verdichtet',
    alt: 'Zwei Rauten aus violettem Klebeband an einer weißen Wand, darin bunte Haftnotizen, die sich zur Mitte hin verdichten; eine Hand klebt eine Notiz an.' },
  briefing: { ...ki, file: 'briefing.webp',
    caption: 'Ein Briefing mit Markierungen und Rückfragen, daneben ein erstes Moodboard',
    alt: 'Ausgedrucktes Dokument mit gelben Markierungen und Randnotizen auf einem Holztisch, daneben Farbmuster, Stoffproben und Fotos von Gemüse, ein Kaffeebecher und Textmarker.' },
  brainwriting: { ...ki, file: 'brainwriting.webp',
    caption: 'Brainwriting: Alle schreiben gleichzeitig, dann wandert das Blatt weiter',
    alt: 'Studierende sitzen um einen Tisch und schreiben auf Papierbögen; eine Person reicht ihr Blatt an die nächste weiter.' },
  stuehle: { ...ki, file: 'stuehle.webp',
    caption: 'Drei Stühle, drei Rollen: Träumer, Realist und Kritiker',
    alt: 'Heller Raum mit drei unterschiedlichen Sitzplätzen: ein gemütlicher Sessel mit Kissen und Decke, ein Bürostuhl an einem kleinen Schreibtisch und ein schlichter Holzhocker.' },
  kasten: { ...ki, file: 'kasten.webp',
    caption: 'Ein Morphologischer Kasten aus Karten: Ein Faden verbindet je eine Ausprägung pro Zeile',
    alt: 'Draufsicht auf Karten mit gezeichneten Symbolen, in Zeilen und Spalten angeordnet; violette Fäden verbinden in jeder Zeile Karten zu einer Zickzacklinie, eine Hand legt eine Karte.' },
  crazy8: { ...ki, file: 'crazy8.webp',
    caption: 'Crazy 8s: acht Skizzen in acht Minuten auf einem gefalteten Blatt',
    alt: 'Ein in acht Felder gefaltetes Blatt mit bunten Filzstiftskizzen, eine Hand zeichnet im letzten Feld; daneben eine Stoppuhr und Stifte.' },
  punkte: { ...ki, file: 'punkte.webp',
    caption: 'Dot-Voting: Klebepunkte zeigen, wo die Gruppe Potenzial sieht',
    alt: 'Wand mit Skizzen und Haftnotizen, auf einigen Skizzen kleben violette Punkte; eine Hand klebt gerade einen Punkt auf.' },
  team: { ...ki, file: 'team.webp',
    caption: 'Ein Workshop mit Moderation: Eine Person leitet, das Team arbeitet am Tisch',
    alt: 'Eine Person steht moderierend vor einem Whiteboard mit Haftnotizen, fünf Studierende sitzen mit Laptop, Notizbüchern und Tassen am Tisch und hören zu.' }
};
/* Zuordnung der Bilder zu Seiten: Kachel auf der Übersicht und Bild im Kapitel */
export const seitenBild = {
  einfuehrung: 'skizzenbuch', kreativitaet: 'pause', prozess: 'diamant', briefing: 'briefing', intuitiv: 'brainwriting',
  perspektive: 'stuehle', systematisch: 'kasten', visuell: 'crazy8', bewerten: 'punkte', team: 'team',
  'u-prozess': 'diamant', 'u-sprint': 'crazy8', 'u-kasten': 'kasten', 'u-scamper': 'skizzenbuch', 'u-bewerten': 'punkte', 'u-workshop': 'team',
  methodenkoffer: 'hero', glossar: 'briefing', literatur: 'pause', quiz: 'brainwriting'
};
