# Lernen – Karteikarten & Quiz

Schlichte Lern-App für die Uni-Fächer im iOS-Look (Dark Mode). Läuft als Web-App (PWA) im Browser und lässt sich auf iPad und iPhone wie eine normale App auf den Home-Bildschirm legen. Sie funktioniert auch offline.

## Funktionen

- **Fächer-Übersicht** mit Lernfortschritt pro Fach
- **Kapitel**: Auf der Fach-Seite „Alle Kapitel“ oder einzelne Kapitel auswählen (mit Fortschritt pro Kapitel). Die Auswahl gilt für Karteikarten und Quiz und lässt sich dort über das Filter-Symbol ändern.
- **Karteikarten**
  - Karte **antippen** → umdrehen (Vorderseite = Frage, Rückseite = Antwort, liniert wie eine echte Karteikarte)
  - **„Kann ich“** (oder nach rechts wischen) → Karte wandert auf den Stapel **„Gekonnt“**
  - **„Nochmal“** (oder nach links wischen) → Karte bleibt im **Lernstapel**
  - Gekonnt-Stapel ansehen und Karten mit **„Wieder lernen“** zurücklegen
  - Rückgängig, Mischen, Fortschritt zurücksetzen
  - **Skizzen** auf Vorder- oder Rückseite; Lupe oben rechts öffnet sie im Vollbild (Zwei-Finger-Zoom, Doppeltippen)
- **Quiz** (Multiple Choice)
  - eigene Quizfragen (auch mit mehreren richtigen Antworten und Erklärung)
  - plus automatisch erzeugte Fragen aus den Karteikarten (falsche Antworten = Rückseiten anderer Karten; nur Karten mit kurzer Rückseite, lange Stichpunkt-Antworten wären als Antwortmöglichkeiten unlesbar)
  - Auswertung mit Liste der falschen Antworten und „Falsche wiederholen“

**Tastatur (iPad mit Tastatur / PC):** Leertaste = umdrehen, → = Kann ich, ← = Nochmal, ⌘Z = Rückgängig. Im Quiz: 1–4 bzw. A–D wählen, Enter = weiter.

## Auf iPad / iPhone installieren

1. App online stellen (siehe unten) und die Adresse in **Safari** öffnen.
2. Teilen-Symbol → **„Zum Home-Bildschirm“**.
3. Die App startet dann im Vollbild mit eigenem Icon.

Der Lernfortschritt wird **pro Gerät** gespeichert (iPad und iPhone haben jeweils ihren eigenen Stand).

### Online stellen

Die App besteht nur aus statischen Dateien, es ist kein Build-Schritt nötig.

**GitHub Pages** (empfohlen, aktualisiert sich bei jedem Push automatisch):

1. Repo öffentlich machen: Settings → General → ganz unten „Danger Zone“ → „Change repository visibility“ → „Change to public“. (Alternativ privat lassen mit GitHub Pro, 4 $/Monat.)
2. Settings → Pages → Source „Deploy from a branch“ → Branch `claude/uni-learning-app-iz3136`, Ordner `/ (root)` → Save.
3. Nach 1–2 Minuten ist die App unter `https://<benutzername>.github.io/Dashboard/` erreichbar.

Hinweis: Netlify und Vercel blockieren im Gratis-Plan Deploys aus privaten Repos, wenn Commits nicht vom Kontoinhaber selbst stammen (z. B. von Claude). Dafür also nicht geeignet.

Lokal testen: `python3 -m http.server` im Projektordner, dann `http://localhost:8000` öffnen.

## Inhalte hinzufügen

Jedes Fach ist eine JSON-Datei in `data/`. Neue Fächer zusätzlich in `data/index.json` eintragen:

```json
{ "subjects": ["technische-mechanik.json", "baustoffkunde.json", "neues-fach.json"] }
```

### Aufbau einer Fach-Datei

```json
{
  "id": "baustatik",
  "name": "Baustatik",
  "icon": "🏗️",
  "color": "blau",
  "cards": [
    { "front": "Frage oder Begriff", "back": "Antwort", "topic": "Kapitel 1" }
  ],
  "quiz": [
    {
      "question": "Wie viele Lagerreaktionen hat ein Festlager?",
      "options": ["1", "2", "3", "4"],
      "correct": "B",
      "explanation": "Eine horizontale und eine vertikale Kraft."
    },
    {
      "question": "Welche Aussagen sind richtig?",
      "options": ["Aussage 1", "Aussage 2", "Aussage 3", "Aussage 4"],
      "correct": ["A", "C"]
    },
    {
      "question": "Richtig oder falsch: Ein Loslager nimmt ein Moment auf.",
      "correct": false
    }
  ]
}
```

| Feld | Bedeutung |
|---|---|
| `id` | Kurzname ohne Leerzeichen (optional, sonst Dateiname) |
| `name`, `icon`, `color` | Anzeigename, Emoji, Farbe (`blau`, `grün`, `orange`, `rot`, `lila`, `pink`, `türkis`, `indigo`, `gelb` oder `#hex`) |
| `cards[].front` / `back` | Vorder- und Rückseite (`vorne`/`hinten` geht auch) |
| `cards[].topic` | Kapitel (`kapitel` geht auch), wird klein oben auf der Karte angezeigt |
| `cards[].nr`, `cards[].title` | optional: Kartennummer und Titel (z. B. `"3.16"`, `"Fundamente und Platten"`), stehen dann statt des Kapitels oben auf der Karte |
| `cards[].id` | optional: feste Kennung (z. B. die Kartennummer). Damit bleibt der Lernfortschritt erhalten, auch wenn der Text der Karte geändert wird. |
| `cards[].frontImage` / `backImage` | optional: Skizze auf Vorder-/Rückseite. Eine Seite darf auch nur aus einer Skizze bestehen. |
| `quiz[].options` | 2–10 Antwortmöglichkeiten |
| `quiz[].correct` | Buchstabe (`"B"`), Liste (`["A","C"]`) bei mehreren richtigen Antworten, oder `true`/`false` für Richtig/Falsch-Fragen ohne `options` |
| `quiz[].explanation` | optional: Erklärung nach dem Beantworten |
| `quiz[].image` | optional: Skizze zur Frage |
| `quiz[].topic` | Kapitel, **genau gleich geschrieben** wie bei den Karten |
| `invertImages` | optional (pro Fach): `true` färbt Schwarz-auf-weiß-Skizzen für den Dark Mode um (helle Linien auf Kartenfarbe). Pro Karte/Frage mit `"invert": true/false` überschreibbar. |

Die Antworten im Quiz werden automatisch gemischt (außer bei „Alle genannten“, „Keine der …“ usw.).

### Kapitel

Zwei Möglichkeiten, beide funktionieren:

1. **Flach:** Jede Karte/Frage bekommt `"topic": "Kapitelname"`. Optional legt `"chapters": ["Kapitel 1", "Kapitel 2"]` die Reihenfolge fest.
2. **Verschachtelt:** Karten und Fragen direkt unter ihrem Kapitel:

```json
{
  "name": "Baustoffkunde",
  "chapters": [
    { "name": "Beton", "cards": [ … ], "quiz": [ … ] },
    { "name": "Stahl", "cards": [ … ], "quiz": [ … ] }
  ]
}
```

### Skizzen

- Bilder in `data/bilder/<fach>/` ablegen, z. B. `data/bilder/baustatik/einfeldtraeger.png`.
- In der Datei reicht der Pfad ab `bilder/`: `"backImage": "bilder/baustatik/einfeldtraeger.png"`.
- Formate: PNG, JPG, WebP oder SVG (SVG bitte mit `width`/`height`). Am besten auf ca. 1600 px Breite verkleinern, damit die App schnell bleibt.
- Skizzen werden beim ersten Öffnen für die Offline-Nutzung gespeichert.

### Formatierung in Texten

- Zeilenumbruch: `\n`, Leerzeile: `\n\n`
- Aufzählung: Zeilen mit `- ` beginnen, nummeriert mit `1. `
- Unterpunkt: Zeile einrücken (`  - …`)
- Eingerückte Zeile ohne Aufzählungszeichen gehört zum Stichpunkt darüber, `  → …` wird als Folgerung mit Pfeil angezeigt
- Zwischenüberschrift: Zeile nur aus `**Fett**` (z. B. `**Ablauf**`)
- Merkhilfe: Zeile mit `💡` beginnen → farbig hinterlegt
- **Fett**: `**Text**`, *kursiv*: `*Text*`
- Tiefgestellt: `f_{ck}` → f<sub>ck</sub>, hochgestellt: `m^2` oder `m^{-1}` → m<sup>2</sup>

Passt ein langer Text nicht auf die Karte, wird die Schrift etwas kleiner; reicht das nicht, lässt sich die Karte scrollen (unten blendet der Text dann sanft aus).

## Karteikarten aus Markdown importieren

Karteikarten, die in einem Claude-Projekt als Markdown entstehen, wandelt `tools/karten-import.mjs` in eine Fach-Datei um (benötigt Node.js). Die Markdown-Quellen liegen in `inhalte/<fach>/`.

```bash
node tools/karten-import.mjs data/geotechnik.json inhalte/geotechnik/*.md
```

Erwartetes Format:

```markdown
## Kapitel 3 – Erkundung des Baugrunds

### Karte 3.16 – Fundamente und Platten

**Vorderseite:** Wie tief muss unter Einzelfundamenten erkundet werden?

**Rückseite:** *(oben Skizze: Fundament, Breite markieren, Pfeil für zₐ)*

- Einzel- / Streifenfundament
  → **zₐ ≥ 3 · bF** und **zₐ ≥ 6 m**

💡 Merkhilfe
```

- Kapitel werden zu „Kap. 3 – Erkundung des Baugrunds“, die Kartennummer wird zur festen Kennung (Fortschritt bleibt bei Textänderungen erhalten).
- Unicode-Indizes (zₐ, cᵤ, Eᵥ₁) werden zu echter Tiefstellung. Steht im Dateikopf „bF, DF stehen für b_F, D_F.“, werden auch diese Abkürzungen tiefgestellt.
- **Skizzen:** Liegt `data/bilder/<fach>/<Kartennummer>.svg` (oder `.png`, `.jpg`, `.webp`) vor, z. B. `3.16.svg`, kommt sie oben auf die Rückseite (`3.16-vorne.png` für die Vorderseite). Fehlt die Datei, bleibt der Platzhalter `*(oben Skizze: …)*` als Hinweis auf der Karte stehen und das Skript meldet die fehlende Skizze.
- Name, Icon, Farbe und Quizfragen in der vorhandenen Fach-Datei bleiben beim erneuten Import erhalten. Neue Fächer werden automatisch in `data/index.json` eingetragen.

## Vorlage für Claude (Quizfragen erstellen lassen)

Diesen Text in dein Claude-Projekt kopieren, damit die Fragen direkt im passenden Format kommen:

```text
Erstelle Quizfragen zu [THEMA] als JSON-Array in genau diesem Format:

[
  {
    "question": "Fragetext",
    "options": ["Antwort A", "Antwort B", "Antwort C", "Antwort D"],
    "correct": "B",
    "explanation": "Kurze Erklärung, warum B richtig ist.",
    "topic": "Kapitelname"
  }
]

Regeln:
- "topic" ist der Kapitelname, exakt so geschrieben wie in meinen Karteikarten: [KAPITELNAMEN EINFÜGEN].
- "correct" ist der Buchstabe der richtigen Antwort (A = erste Option).
- Bei mehreren richtigen Antworten: "correct": ["A", "C"] und das in der Frage erwähnen.
- Richtig/Falsch-Fragen ohne "options", mit "correct": true oder false.
- Falsche Antworten sollen plausibel sein (typische Denkfehler).
- Formeln mit Unicode (σ, ε, ·, ≈) schreiben, Indizes als f_{ck}, Hochzahlen als m^2.
- Nur das JSON ausgeben, ohne weiteren Text.
```

## Technik

- Reines HTML/CSS/JavaScript ohne Abhängigkeiten
- `sw.js` (Service Worker) speichert die App für die Offline-Nutzung. Bei Änderungen am Code die Versionsnummer `CACHE` in `sw.js` erhöhen.
- Fortschritt liegt im `localStorage` des Browsers
