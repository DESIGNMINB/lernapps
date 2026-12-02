# Lern-Apps · Gestaltung & UX

Startseite und Lern-Apps, veröffentlicht über GitHub Pages.

| Ordner | Quelle | Aktualisieren |
|---|---|---|
| `typografie/` | Übernommen aus `~/Dev/Briefing/typolab 3` (statisches HTML); wird ab jetzt **hier** gepflegt | Direkt in diesem Ordner bearbeiten |
| `ux-grundlagen/` | `_quellen/ux-grundlagen` in diesem Repo (Vite; der Ordner `~/Dev/Grundlagen UX Modern Design` ist veraltet) | in `_quellen/ux-grundlagen`: `npx vite build --base=./ --outDir ../../ux-grundlagen --emptyOutDir` |
| `logogestaltung/` | `~/Dev/lernapps/Logogestaltung/logo-lernmodul` (statisch) | Ordner hierher kopieren |
| `farbgestaltung/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css`, `app.js`, `media/`) | Direkt in diesem Ordner bearbeiten |
| `vibe-coding/` | Modul 14 (UX & Vibe Coding), wird **hier** gepflegt (statisch, klassische Skripte ohne Build: `index.html` mit allen Kapiteltexten, `styles.css` wie Navigation, `vc.css`, `app.js` Shell, `data.js` Inhalte, `campusbike.js` Beispiel-App, `demos.js`, `labs.js`, `tools.js`); nur Deutsch, Suchindex-Einträge von Hand; siehe `vibe-coding/README.md` | Direkt in diesem Ordner bearbeiten |
| `navigation/` | Modul 10, wird **hier** gepflegt (statisch: `index.html`, `styles.css` wie UX & Evaluation, `nav.css`, `app.js`, `media/`); englisch in `en/navigation/` mit Verweis auf CSS und Medien im deutschen Ordner | Direkt in diesem Ordner bearbeiten |
| `ux-evaluation/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css` aus der Farb-App, `ue.css`, `app.js`, `media/`) | Direkt in diesem Ordner bearbeiten |
| `ux-animation/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css` aus der Evaluations-App, `an.css`, `app.js`, `media/`); PDF-Zusammenfassung mit `python3 ../summaries/build.py anim` | Direkt in diesem Ordner bearbeiten |
| `ux-ki/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css` aus der Animations-App, `ki.css`, `app.js`, `media/` mit Prompt-Protokoll im Kapitel Literatur); PDF-Zusammenfassung mit `python3 ../summaries/build.py ki` | Direkt in diesem Ordner bearbeiten |
| `layout-raster/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css` aus der Farb-App, `lr.css`, `app.js`, `media/` mit Magnific-Bildern und -Video); PDF-Zusammenfassung mit `python3 ../summaries/build.py layout` | Direkt in diesem Ordner bearbeiten |
| `scrollytelling/` | Modul 08 (Exkurs, Gruppe „Exkurse“ auf der Übersicht), wird **hier** gepflegt (statische ES-Module wie `designgeschichte/`: `kapitel.js`, `uebungen.js`, `wissen.js` mit Plugins, `diagramme.js`, `bilder.js`, `img/`); PDF-Zusammenfassung mit `python3 ../summaries/build.py scrolly` | Direkt in diesem Ordner bearbeiten |
| `kibildlab_exkurs/` | Exkurs zu Modul 13 (UX & KI), KI-Bild-App, wird **hier** gepflegt (statische ES-Module wie `emotional-design/`: `kapitel.js` mit vier Laboren und Übungsdaten, `wissen.js`, `bilder.js` mit gemessener Lage des Originals im Outpainting-Bild, `img/`); verlinkt aus `ux-ki/` Kapitel 07 | Direkt in diesem Ordner bearbeiten |
| `emotional-design/` | Modul 17 (Master, Emotional Design & Affective Computing), wird **hier** gepflegt (statische ES-Module wie `futuring/`: `kapitel.js` mit Demos zu Norman-Ebenen, Microinteractions, simuliertem Sensor-Dashboard und Fallgalerie, `labor.js` mit Texten und Regeln des Mischpults, `uebungen.js` mit Circumplex-Karten und Checkliste, `wissen.js`, `diagramme.js`, `bilder.js`, `img/`); PDF-Zusammenfassung mit `python3 ../summaries/build.py emotional` | Direkt in diesem Ordner bearbeiten |
| `futuring/` | Modul 18 (Master, Futuring & Critical Design), wird **hier** gepflegt (statische ES-Module wie `scrollytelling/`: `kapitel.js`, `labor.js` mit Szenario-Bausteinen und Ethik-Reglern, `uebungen.js`, `wissen.js`, `diagramme.js`, `bilder.js`, `img/`); PDF-Zusammenfassung mit `python3 ../summaries/build.py futuring` | Direkt in diesem Ordner bearbeiten |
| `kreativmethoden/` | Modul 01 (Grundlagen, Kreativitäts- und Designmethoden), wird **hier** gepflegt (statische ES-Module wie `futuring/`: `kapitel.js` mit Kapiteltexten und Demodaten, `uebungen.js` mit Daten der sechs Übungen, `methoden.js` mit den Steckbriefen des Methodenkoffers, `wissen.js` mit Glossar, Wissenstest und Literatur, `diagramme.js`, `docx.js`, `bilder.js` mit Bildunterschriften und Zuordnung, `img/` mit KI-Bildern von Magnific; Schemazeichnungen und Demos als SVG im Code); PDF-Zusammenfassung mit `python3 ../summaries/build.py kreativ` | Direkt in diesem Ordner bearbeiten |
| `kreativitaet-ki/` | Modul 02 (Kreativität & KI), wird **hier** gepflegt (ES-Module wie `futuring/`: `kapitel.js`, `vertiefung.js`, `labdaten.js` mit Auswahl- und Schreiblaboren sowie Wissenstest, `labore.js` als gemeinsame Labor- und Quiz-Komponente für DE und EN, `wissen.js` Studienbibliothek, eigenes `base.css` statt der Stylesheets anderer Apps); englisch in `en/kreativitaet-ki/` mit eigener `labdaten.js`; PDF-Zusammenfassung mit `python3 ../summaries/build.py kreativki` | Direkt in diesem Ordner bearbeiten |
| `designsysteme/` | Modul 16, statisches HTML und JavaScript-Module; nutzt das bestehende IWI-Basislayout aus `ux-ki/styles.css` | Inhalte in `content.js`, Übungen in `app.js`, Token-/Exportlogik in `model.js`; siehe `designsysteme/README.md` |

## Suche über alle Lern-Apps

`search.js` wird von `theme.js` auf jeder Seite nachgeladen (Knopf „Suchen“ unten rechts, Strg/⌘ + K oder „/“; auf der Startseite als Suchfeld). Der Index `search-index.json` entsteht aus den gerenderten Apps:

```bash
python3 ../summaries/searchindex.py
```

Nach inhaltlichen Änderungen neu erzeugen und in `theme.js` die `LernSearchVersion` erhöhen.

## Englische Fassungen (`en/`)

Englische Seiten liegen unter `en/` mit demselben Pfad wie das deutsche Original (z. B. `en/ux-ki/` zu `ux-ki/`). Stand: alle Module und Exkurse (November 2026). Die englische UX-Grundlagen-App wird aus `_quellen/ux-grundlagen-en` gebaut (`npm run build` schreibt nach `en/ux-grundlagen/`). Verweise auf übersetzte Module stellt `python3 ../summaries/relink_en.py` um.

- **Umschalter:** `theme.js` setzt neben jeden Dunkelmodus-Schalter DE/EN, aber nur für Seiten in der Liste `EN_PAGES`. Kapitel-Anker (`#regie` usw.) bleiben in beiden Sprachen gleich, der Wechsel landet an derselben Stelle.
- **Pfade:** Englische Module verwenden Medien, `styles.css` und Modul-CSS aus dem deutschen Ordner (`../../ux-ki/media/`), nur `index.html` und `app.js` sind eigene Dateien.
- **Fortschritt:** Erledigte Übungen und Quiz-Ergebnisse teilen sich beide Sprachen (gleicher `localStorage`-Präfix). Freitexte (Prompt-Baukasten, Dokumentation) liegen getrennt unter `pb-en` und `dk-en`.
- **Suche:** Englische Seiten laden `search-index-en.json`, erzeugt mit `python3 ../summaries/searchindex_en.py` (der deutsche Index bleibt unberührt). Danach `LernSearchVersion` in `theme.js` erhöhen.
- **PDF:** `python3 ../summaries/build.py --en ki` (Inhalt in `summaries/content_en.py`), Ausgabe nach `en/ux-ki/downloads/ux-ki-summary.pdf` kopieren.
- **Pflege:** Inhaltliche Änderungen am deutschen Modul müssen in der englischen Fassung nachgezogen werden.

