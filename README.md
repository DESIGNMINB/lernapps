# Lern-Apps · Gestaltung & UX

Startseite und Lern-Apps, veröffentlicht über GitHub Pages.

| Ordner | Quelle | Aktualisieren |
|---|---|---|
| `typografie/` | Übernommen aus `~/Dev/Briefing/typolab 3` (statisches HTML); wird ab jetzt **hier** gepflegt | Direkt in diesem Ordner bearbeiten |
| `ux-grundlagen/` | `_quellen/ux-grundlagen` in diesem Repo (Vite; der Ordner `~/Dev/Grundlagen UX Modern Design` ist veraltet) | in `_quellen/ux-grundlagen`: `npx vite build --base=./ --outDir ../../ux-grundlagen --emptyOutDir` |
| `logogestaltung/` | `~/Dev/lernapps/Logogestaltung/logo-lernmodul` (statisch) | Ordner hierher kopieren |
| `farbgestaltung/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css`, `app.js`, `media/`) | Direkt in diesem Ordner bearbeiten |
| `ux-evaluation/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css` aus der Farb-App, `ue.css`, `app.js`, `media/`) | Direkt in diesem Ordner bearbeiten |
| `ux-animation/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css` aus der Evaluations-App, `an.css`, `app.js`, `media/`); PDF-Zusammenfassung mit `python3 ../summaries/build.py anim` | Direkt in diesem Ordner bearbeiten |
| `ux-ki/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css` aus der Animations-App, `ki.css`, `app.js`, `media/` mit Prompt-Protokoll im Kapitel Literatur); PDF-Zusammenfassung mit `python3 ../summaries/build.py ki` | Direkt in diesem Ordner bearbeiten |
| `layout-raster/` | Wird **hier** gepflegt (statisch: `index.html`, `styles.css` aus der Farb-App, `lr.css`, `app.js`, `media/` mit Magnific-Bildern und -Video); PDF-Zusammenfassung mit `python3 ../summaries/build.py layout` | Direkt in diesem Ordner bearbeiten |
| `scrollytelling/` | Modul 06 (Exkurs, Gruppe „Exkurse“ auf der Übersicht), wird **hier** gepflegt (statische ES-Module wie `designgeschichte/`: `kapitel.js`, `uebungen.js`, `wissen.js` mit Plugins, `diagramme.js`, `bilder.js`, `img/`); PDF-Zusammenfassung mit `python3 ../summaries/build.py scrolly` | Direkt in diesem Ordner bearbeiten |
| `kibildlab_exkurs/` | Exkurs zu Modul 10 (UX & KI), KI-Bild-App, wird **hier** gepflegt (statische ES-Module wie `emotional-design/`: `kapitel.js` mit vier Laboren und Übungsdaten, `wissen.js`, `bilder.js` mit gemessener Lage des Originals im Outpainting-Bild, `img/`); verlinkt aus `ux-ki/` Kapitel 07 | Direkt in diesem Ordner bearbeiten |
| `emotional-design/` | Modul 13 (Master, Emotional Design & Affective Computing), wird **hier** gepflegt (statische ES-Module wie `futuring/`: `kapitel.js` mit Demos zu Norman-Ebenen, Microinteractions, simuliertem Sensor-Dashboard und Fallgalerie, `labor.js` mit Texten und Regeln des Mischpults, `uebungen.js` mit Circumplex-Karten und Checkliste, `wissen.js`, `diagramme.js`, `bilder.js`, `img/`); PDF-Zusammenfassung mit `python3 ../summaries/build.py emotional` | Direkt in diesem Ordner bearbeiten |
| `futuring/` | Modul 14 (Master, Futuring & Critical Design), wird **hier** gepflegt (statische ES-Module wie `scrollytelling/`: `kapitel.js`, `labor.js` mit Szenario-Bausteinen und Ethik-Reglern, `uebungen.js`, `wissen.js`, `diagramme.js`, `bilder.js`, `img/`); PDF-Zusammenfassung mit `python3 ../summaries/build.py futuring` | Direkt in diesem Ordner bearbeiten |
| `kreativmethoden/` | Modul 15 (Grundlagen, Kreativitäts- und Designmethoden), wird **hier** gepflegt (statische ES-Module wie `futuring/`: `kapitel.js` mit Kapiteltexten und Demodaten, `uebungen.js` mit Daten der sechs Übungen, `methoden.js` mit den Steckbriefen des Methodenkoffers, `wissen.js` mit Glossar, Wissenstest und Literatur, `diagramme.js`, `docx.js`, `bilder.js` mit Bildunterschriften und Zuordnung, `img/` mit KI-Bildern von Magnific; Schemazeichnungen und Demos als SVG im Code); PDF-Zusammenfassung mit `python3 ../summaries/build.py kreativ` | Direkt in diesem Ordner bearbeiten |
| `designsysteme/` | Modul 12, statisches HTML und JavaScript-Module; nutzt das bestehende IWI-Basislayout aus `ux-ki/styles.css` | Inhalte in `content.js`, Übungen in `app.js`, Token-/Exportlogik in `model.js`; siehe `designsysteme/README.md` |

## Suche über alle Lern-Apps

`search.js` wird von `theme.js` auf jeder Seite nachgeladen (Knopf „Suchen“ unten rechts, Strg/⌘ + K oder „/“; auf der Startseite als Suchfeld). Der Index `search-index.json` entsteht aus den gerenderten Apps:

```bash
python3 ../summaries/searchindex.py
```

Nach inhaltlichen Änderungen neu erzeugen und in `theme.js` die `LernSearchVersion` erhöhen.
