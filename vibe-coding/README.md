# Lernmodul 13 · UX & Vibe Coding

Technische Dokumentation der Lern-App „UX & Vibe Coding – Von der Designidee zur funktionsfähigen Anwendung“. Stand 12/2026.

## Überblick über die Funktionen

| Bereich | Umfang |
|---|---|
| Grundlagen & Praxis | 12 Kapitel in vier Teilen (A Grundlagen, B Methodik, C Gestaltung, D Qualität) mit Merksätzen, Reflexionsfragen, Zusammenfassungen und Glossar-Popovern |
| Interaktive Kapitelbeispiele | Vergleichsmatrix, drei Prototyping-Stufen (statisch, Klickprototyp, funktionsfähige App), Rollen-Zuordnung, Double Diamond, Methodenwahl, Tool-Finder, Schichten-Inspektor HTML/CSS/JS, Architekturdiagramm, Anforderungen vorher/nachher, Spec-Builder kompakt, Prompt-Labor (Simulation), Design-Token-Editor, Component State Lab, Zustandsdiagramm, Debugging-Labor, Versionsverlauf, UX-Audit-Labor, Readiness-Check |
| Praxisbeispiel | „Campus Bike“ (`campusbike.js`): funktionsfähige Web-App im Smartphone-Rahmen mit Onboarding, Liste, Karte (fiktiver Campusplan), Filter, Detail, Auswahl, Reservierung, Countdown, Stornieren, Leer-, Fehler- und Offline-Zuständen sowie Speicherung im Local Storage. Schaltbare Fehler (`bug*`) und Mängel (`flaw*`) für Debugging und Audit |
| 8 Laborübungen | Workflow, Technical, Specification, Prompt & Context, Design System, Interaction, Debugging & UX Audit, Project Lab. Jedes mit Lernziel, Aufgabe, Experiment, Feedback, Auswertung, Transferaufgabe, Zurücksetzen und Fortschritt |
| Werkzeuge | Briefing Builder (20 Felder in 6 Schritten, Live-Vorschau, Markdown kopieren/herunterladen, Import, lokale Speicherung), Vorlagenbibliothek (17 Vorlagen, Kopieren, .md und .txt), Checklisten (13 Listen, gespeichert, Markdown-Export), Wissenstest (20 Fragen, 6 Fragetypen, Auswertung nach Themen, Wiederholung nur falscher Fragen), Glossar (42 Begriffe), Quellenverzeichnis, Zusammenfassung mit Druckansicht und Datenverwaltung |
| Exporte | Spezifikation (.md), Vorlagen (.md/.txt), Design Tokens (CSS Custom Properties und JSON im DTCG-Format 2025.10, vereinfacht), User Story (.md), UX Implementation Package (.md oder .zip mit README, AGENTS.md, zehn Bestandteilen, Tokens und Spezifikation), Datensicherung (.json), Zusammenfassung über die Druckfunktion des Browsers |

Alle KI-Ergebnisse sind Simulationen oder didaktisch konstruiert und als solche gekennzeichnet. Die App sendet keine Anfragen an Sprachmodelle, braucht keine Anmeldung, keine API-Schlüssel und setzt kein Tracking ein (die plattformweite Zählung in `theme.js` bleibt unverändert und zählt lokal nicht).

## Dateistruktur

```
vibe-coding/
├── index.html      Shell (wie die übrigen IWI-Lern-Apps) und alle Kapitel-, Labor- und Werkzeugseiten
├── styles.css      gemeinsames Stylesheet, unverändert aus navigation/ übernommen
├── vc.css          modulspezifische Komponenten, Campus-Bike-Styles, Druckansicht
├── data.js         Inhalte: Quiz, Glossar, Quellen, Vorlagen, Checklisten, Builder-Felder, Paketbestandteile
├── app.js          Shell: Navigation, Routing per Hash, Fortschritt, Glossar, Quiz, Quellen, Datenverwaltung
├── campusbike.js   durchgängiges Praxisbeispiel als wiederverwendbare Komponente (CB.mount)
├── demos.js        Kapitelbeispiele und Komponenten (Inspektor, Token-Editor, Zustandsmaschine)
├── labs.js         Labore 1–7, Debugging- und Audit-Komponente
├── tools.js        Briefing Builder, Vorlagen, Checklisten, Project Lab, ZIP-Erzeugung ohne Bibliothek
└── media/hero.webp Titelfoto (KI-generiert mit Magnific)
```

Klassische Skripte statt ES-Module: Die App läuft dadurch auch per Doppelklick auf `index.html` (file://). Reihenfolge: `data.js`, `app.js`, `campusbike.js`, `demos.js`, `labs.js`, `tools.js`. Jede Datei registriert ihre Initialisierung in `VC.inits`, `app.js` startet sie bei `DOMContentLoaded`.

Lokale Speicherung: ausschließlich `localStorage` mit dem Präfix `vc1:` (z. B. `vc1:done`, `vc1:visited`, `vc1:quiz-last`, `vc1:checklists`, `vc1:builder`, `vc1:package`, `vc1:tokens`, `vc1:labs`, `vc1:cb-*`). Unter „Zusammenfassung & Daten“ lassen sich einzelne Einträge oder alle löschen, sichern und wiederherstellen.

## Lokal starten

```bash
cd website
python3 -m http.server 8000
```

Dann `http://localhost:8000/vibe-coding/` öffnen. Ohne Server funktioniert die App ebenfalls (Datei direkt öffnen), allerdings lädt die plattformweite Suche dann nicht.

## Integration und Veröffentlichung

- Modulkarte 13 auf `index.html` und `en/index.html` (englische Karte verweist auf die deutsche Fassung), Hero-Text auf siebzehn Module angepasst.
- Storytelling, Designsysteme, Emotional Design und Futuring wurden um eine Nummer verschoben (14–17), einschließlich Titel, App-Texte, Suchindex, `summaries/content*.py` und neu gebauter PDF-Zusammenfassungen.
- `search-index.json`: App `vibe-coding` (m 13) mit 105 Einträgen (Kapitel, Abschnitte, Labore, Werkzeuge, Glossar). `LernSearchVersion` in `theme.js` erhöht. `summaries/searchindex.py` wurde nicht ausgeführt.
- Veröffentlichung wie bei allen Apps über GitHub Pages: Commit auf `main` und Push. Die Arbeit liegt zunächst auf dem lokalen Branch `vibe-coding`.

## Durchgeführte Tests

- Statische Prüfung (Node-Skript): 12 Kapitel, 8 Labore, 20 Quizfragen mit 6 Typen und Erklärung je Antwort, 42 Glossarbegriffe, 17 Vorlagen, 13 Checklisten, 20 Builder-Felder, alle internen Links und 47 Glossarverweise auflösbar, keine Platzhaltertexte, Zusammenfassung je Kapitel.
- Syntaxprüfung aller Skripte mit `node --check`.
- ZIP-Erzeugung mit `unzip -t` geprüft (gültig, UTF-8-Dateinamen). Das im Browser erzeugte Paket enthält 14 Dateien.
- Browser (Chromium): alle 28 Seiten ohne JavaScript-Fehler, kein horizontales Scrollen bei 1440 px und 375 px. Stichproben im Dunkelmodus. Reservierungsablauf, Countdown und Neuladen in Campus Bike durchgespielt.
- Automatisierte Durchläufe aller acht Labore bis „bestanden“, darunter der Regressionsfall im Debugging-Labor (Rollback, präzisere Anweisung) sowie Negativfälle (Kontrast im Token-Lab).
- Wissenstest vollständig durchlaufen (20/20, Themenauswertung, Speicherung).

## Noch vorhandene Einschränkungen

- Nur deutsche Fassung. Die Seite steht nicht in `EN_PAGES`, damit der Sprachumschalter nicht auf eine fehlende Seite zeigt.
- Kapitelkacheln nutzen Icon-Grafiken statt Fotos (bewusst, um generische KI-Illustrationen zu vermeiden). Nur das Titelfoto ist KI-generiert.
- Keine eigene PDF-Datei: Die Zusammenfassung wird über die Druckfunktion des Browsers als PDF gesichert.
- Regelbasierte Prüfungen (Specification Lab, Builder-Hinweise) erkennen Form, nicht inhaltliche Qualität. Das wird in der App gesagt.
- Werkzeugbeschreibungen in Kapitel 04 auf Stand 12/2026, ohne Preise. Sie müssen bei Bedarf aktualisiert werden.
- Screenreader-Tests mit VoiceOver/NVDA wurden nicht durchgeführt. Semantik, Tastaturbedienung, Fokus und Kontraste wurden geprüft.

## Verwendete Quellen

Vollständig in der App unter „Quellen“ und in `data.js` (`LIT`), u. a. Hohn & Loydl 2026 (i-com), Li et al. 2026 (CHIWORK, Preprint arXiv 2509.10652), Kobiella et al. 2026 (CHI), Moran 2026 (NN/g), Microsoft Design 2025, Karpathy 2025, Willison 2025, Anthropic 2025 (Context Engineering), AGENTS.md, ISO 9241-210, Design Council, Houde & Hill 1997, Frost 2016, DTCG 2025.10, WCAG 2.2, Nielsen, ISO/IEC 25010, Veracode 2025 (Herstellerstudie), OWASP LLM Top 10, DSGVO. Alle DOIs wurden im Dezember 2026 über Crossref geprüft.
