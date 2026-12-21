# Lern-App (Karteikarten + Quiz) – Hinweise für Claude

Statische PWA (Vanilla-JS, kein Build), läuft auf GitHub Pages; Hauptgerät iPad, auch iPhone. Antworten an den Nutzer auf Deutsch, per Du.

## Neue Inhalte (Markdown-Uploads)

Der Nutzer lädt pro Kapitel Markdown-Dateien hoch (Karteikarten bzw. Quiz, Format siehe README „Inhalte aus Markdown importieren“), außerdem Klausurfragen.

1. Datei nach `inhalte/<fach>/` kopieren: `karten-kapNN.md` bzw. `quiz-kapNN.md`, Klausurfragen als `klausur.md` bzw. `klausur-<name>.md`.
2. `node tools/import.mjs <fach>` ausführen und die Warnungen lesen. Fragen, die übersprungen werden, nicht ignorieren: den Import verallgemeinern, nicht die Datei des Nutzers ändern.
3. Gegen den vorherigen Stand prüfen: Bestehende Karten und Fragen dürfen sich nicht ungewollt ändern.
4. **Skizzen zeichnen (Wunsch des Nutzers, auch ohne Nachfrage):** Für jedes neue Kapitel die Karten heraussuchen, bei denen eine Skizze beim Lernen hilft (Diagramme, Versuchsaufbauten, Schnitte, Modelle, Platzhalter `*(oben Skizze: …)*`). Dafür `tools/skizzen/<fach>_kapNN.py` mit `tools/skizzen/svgkit.py` anlegen, ausführen und danach neu importieren. Jede Skizze gerendert ansehen (Playwright, Kartenhintergrund #2a2a2e) und Überlappungen von Beschriftungen beseitigen. Fachlich nur zeichnen, was durch die Karte gedeckt ist, und Werte, die vom Skript abweichen könnten, dem Nutzer nennen.
5. `CACHE` in `sw.js` hochzählen (sonst sieht der Nutzer die Änderung nicht).
6. Testen: Karten auf iPad (1180×820) und iPhone (390×664) ansehen; beim Quiz alle Fragen einmal richtig und einmal falsch durchspielen (`python3 -m http.server` + Playwright, Chromium ist vorinstalliert).
7. Commit und Push auf den Arbeitszweig, danach kurz auf Deutsch berichten, was neu ist und was nicht automatisch geprüft werden kann.

## Wichtige Dateien

- `tools/import.mjs`: Markdown → `data/<fach>.json` (Karten, Quiz, Kapitel, Skizzen)
- Fächer: `geotechnik` (Karten + Quiz pro Kapitel, Klausurfragen in `klausur*.md`), `allgemeinwissen-bau` (nur Quiz, Fragenkatalog `### BST-001: …` mit `> **Lösung: C**`, keine Skizzen), `abschlusspruefung` (859 IHK-Prüfungsfragen in `pruefungsfragen.md`, Führerschein-Lernmodus)
- Prüfungsfragen (Führerschein-Stil): Import `parseTheory` in `tools/import.mjs` (`# Bereich`, `## <ID> – Thema`, `- [x]`, `> **Erklärung:**`), Daten unter `theory`; Ansicht `js/views/theory.js` (Übersicht, Lernen, Fehler, Markiert), `js/views/simulation.js` (Prüfungssimulation). Skizzen `data/bilder/abschlusspruefung/<ID>.svg` (Frage, darf die Lösung nicht verraten) bzw. `<ID>-loesung.svg` (Erklärung), gezeichnet in `tools/skizzen/abschlusspruefung.py`. Testen: alle Fragen einmal falsch, dann zweimal richtig durchspielen (Playwright), Simulation einmal abgeben.
- Klausurfragen: `js/views/exam.js` (Aufdecken + Selbst-Einstufen), Import `parseExam` in `tools/import.mjs`. Skizzen zu Klausuraufgaben heißen `klausur-<nr>.svg` (Frage) bzw. `klausur-<nr>-loesung.svg` (Lösung), bei doppelten Nummern in einer Datei `klausur-<gruppe>-<nr>…`; Geotechnik: `tools/skizzen/geotechnik_klausur.py`. Testen: jede Aufgabe aufdecken, Darstellung auf iPad/iPhone ansehen.
- `tools/skizzen/`: SVG-Skizzen pro Kapitel, Baukasten `svgkit.py` (Kap. 3 hat noch einen eigenen, älteren Stil)
- `js/views/quiz.js`: Quiz inkl. tolerantem Antwortvergleich (`normAnswer`, `clozeOk`, `calcOk`)
- `js/cardface.js`, `js/cardsheet.js`: Kartendarstellung, Karte im Quiz anzeigen
- `data/bilder/<fach>/<nr>.svg`: wird automatisch an die Rückseite von Karte `<nr>` gehängt

## Hinweise

- Das Repo ist öffentlich: keine Skript-Screenshots oder fremde Abbildungen einchecken, Skizzen selbst zeichnen.
- Keine Modellbezeichnungen in Commits oder Code.
