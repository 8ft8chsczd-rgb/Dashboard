# Lernen – Karteikarten & Quiz

Schlichte Lern-App für die Uni-Fächer im iOS-Look (Dark Mode). Läuft als Web-App (PWA) im Browser und lässt sich auf iPad und iPhone wie eine normale App auf den Home-Bildschirm legen. Sie funktioniert auch offline.

## Funktionen

- **Fächer-Übersicht** mit Lernfortschritt pro Fach
- **Kapitel**: Auf der Fach-Seite „Alle Kapitel“ oder einzelne Kapitel auswählen (mit Fortschritt pro Kapitel). Die Auswahl gilt für Karteikarten, Quiz und Klausurfragen und lässt sich dort über das Filter-Symbol ändern.
- **Karteikarten**
  - Karte **antippen** → umdrehen (Vorderseite = Frage, Rückseite = Antwort, liniert wie eine echte Karteikarte)
  - **„Kann ich“** (oder nach rechts wischen) → Karte wandert auf den Stapel **„Gekonnt“**
  - **„Nochmal“** (oder nach links wischen) → Karte bleibt im **Lernstapel**
  - Gekonnt-Stapel ansehen und Karten mit **„Wieder lernen“** zurücklegen
  - Rückgängig, Mischen, Fortschritt zurücksetzen
  - **Skizzen** auf Vorder- oder Rückseite; Lupe oben rechts öffnet sie im Vollbild (Zwei-Finger-Zoom, Doppeltippen)
- **Quiz**
  - Fragetypen: Multiple Choice (auch mehrere richtige), Richtig/Falsch, Lückentext (eintippen), Zuordnung (antippen), Reihenfolge (der Reihe nach antippen), Rechenaufgabe (Ergebnis eintippen), offene Frage (Lösung aufdecken und selbst bewerten)
  - Lückentext und Rechnen werden tolerant geprüft (Groß/klein, Umlaute, Bindestriche, Einheit, Komma/Punkt, Zusätze in Klammern, griechische Buchstaben ausgeschrieben wie „sigma“, Beugungsendungen wie „Normalspannungen“ statt „Normalspannung“, „Schub-“ = „Scher-“, „0“ = „null“); Grenzwerte wie „D_Pr ≥ 98 %“ müssen genau stimmen; bei einem Tippfehler lässt sich die Antwort mit „Doch richtig?“ als richtig werten
  - Nach jeder Frage Erklärung bzw. Rechenweg und Knopf „Karte … ansehen“: öffnet die passende Karteikarte (zum Umdrehen, bei mehreren Karten zum Durchblättern), auch in der Auswertung
  - plus automatisch erzeugte Fragen aus den Karteikarten (falsche Antworten = Rückseiten anderer Karten; nur Karten mit kurzer Rückseite, lange Stichpunkt-Antworten wären als Antwortmöglichkeiten unlesbar)
  - Auswertung mit Liste der falschen Antworten und „Falsche wiederholen“
- **Klausurfragen** (eigene Kachel, sobald ein Fach Klausuraufgaben hat)
  - Aufgabe lesen und auf Papier lösen, dann **„Lösung aufdecken“** und selbst einstufen: **Nicht gewusst**, **Teilweise** oder **Gewusst**
  - „Nicht gewusst“ kommt in derselben Runde nach drei anderen Aufgaben noch einmal dran; die nächste Runde beginnt mit den nicht gewussten, dann neue, dann teilweise gewusste Aufgaben. Gewusste fallen heraus („Alle wiederholen“ holt sie zurück).
  - Fortschrittsbalken (gewusst / teilweise / nicht gewusst / neu), Rückgängig, Mischen, Zurücksetzen, Übersicht aller Aufgaben zum gezielten Anspringen
  - Skizzen in Aufgabe und Lösung, Knopf „Karte … ansehen“ bei Verweisen
  - Quelle (aus welcher Altklausur) unter der Frage, unter der Lösung die Herkunft der Antwort mit Markierung 📘 Skript, ✅ geprüft, ✏️ überarbeitet, ⚠️ nachfragen; Fragen mit ⚠️ sind auch in der Übersicht markiert
- **Prüfungsfragen im Führerschein-Stil** (Fach „Abschlussprüfung“, sobald ein Fach nur Prüfungsfragen hat)
  - Übersicht mit **Prüfungsreife** (Anteil gelernter Fragen), Bereichen und Themen mit eigenem Fortschritt; antippen = dieses Thema lernen
  - **Lernen**: Antwort(en) wählen, „Antwort prüfen“, danach Erklärung und Quelle. Eine Frage gilt als **gelernt**, wenn sie **2× hintereinander** richtig beantwortet wurde; falsch beantwortete kommen in derselben Runde nach drei anderen Fragen noch einmal. Eine Runde hat 20 Fragen: zuerst die falschen, dann gemischt einmal richtige (die ältesten zuerst) und neue.
  - **Fehlerfragen** (zuletzt falsch beantwortet) und **Markiert** (Stern oben rechts) als eigene Lernstapel
  - **Prüfung simulieren**: Fachteil (Straßenbau, Ver- und Entsorgung, Landschaftsbau zu gleichen Teilen), ein einzelner Bereich oder alles; 15, 30 oder 45 Fragen, 1,5 min pro Frage (abschaltbar). Fragen frei anspringen (Übersicht), am Ende Ergebnis mit **bestanden ab 80 %**, Note nach IHK-Schlüssel, Auswertung je Bereich und Liste der Fehler. Die Antworten zählen auch für den Lernstand.
  - Antworten werden gemischt, außer die Erklärung verweist auf „Antwort 3“ o. Ä.

**Tastatur (iPad mit Tastatur / PC):** Leertaste = umdrehen, → = Kann ich, ← = Nochmal, ⌘Z = Rückgängig. Im Quiz: 1–4 bzw. A–D wählen, Enter = weiter. Klausurfragen: Leertaste = Lösung aufdecken, 1/2/3 = nicht gewusst/teilweise/gewusst. Prüfungsfragen: 1–5 wählen, Enter = prüfen/weiter, in der Simulation ←/→ = vorige/nächste Frage.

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
{ "subjects": ["geotechnik.json", "neues-fach.json"] }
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
| `quiz[].type` | optional: `cloze` (Lücken im Fragetext als `{{Antwort}}`), `match` (`items` + `columns` mit `choices`/`answers`), `order` (`items` + `answer` als Buchstabenfolge), `calc` (`fields`: `label`, `value`, `unit`), `open` (`answer`). Ohne `type`: Multiple Choice bzw. Richtig/Falsch. |
| `quiz[].ref` | optional: Verweis auf die Karteikarte, z. B. `"Karte 3.16"` |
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

**Selbst gezeichnete Skizzen (SVG):** Die Skizzen der Geotechnik-Karten werden per Skript erzeugt: `tools/skizzen/<fach>_kapNN.py` (ein Skript pro Kapitel) mit dem gemeinsamen Baukasten `tools/skizzen/svgkit.py`. Er legt Farben, Schriften, Pfeile, Schraffuren und Federn für den Dark Mode fest.

```
python3 tools/skizzen/geotechnik_kap06.py    # schreibt data/bilder/geotechnik/6.3.svg …
node tools/import.mjs geotechnik             # hängt die Skizzen an die Karten
```

### Formatierung in Texten

- Zeilenumbruch: `\n`, Leerzeile: `\n\n`
- Aufzählung: Zeilen mit `- ` beginnen, nummeriert mit `1. `
- Unterpunkt: Zeile einrücken (`  - …`)
- Eingerückte Zeile ohne Aufzählungszeichen gehört zum Stichpunkt darüber, `  → …` wird als Folgerung mit Pfeil angezeigt
- Zwischenüberschrift: Zeile nur aus `**Fett**` (z. B. `**Ablauf**`)
- Merkhilfe: Zeile mit `💡` beginnen → farbig hinterlegt
- Warnhinweis: Zeile mit `⚠️` oder `Achtung:` beginnen → orange hinterlegt
- **Fett**: `**Text**`, *kursiv*: `*Text*`, Sternchen ohne Formatierung: `\*` (z. B. `SU\*`)
- Tiefgestellt: `f_{ck}` → f<sub>ck</sub>, hochgestellt: `m^2` oder `m^{-1}` → m<sup>2</sup>

Passt ein langer Text nicht auf die Karte, wird die Schrift etwas kleiner; reicht das nicht, lässt sich die Karte scrollen (unten blendet der Text dann sanft aus).

## Inhalte aus Markdown importieren

Karteikarten und Quizfragen, die in einem Claude-Projekt als Markdown entstehen, wandelt `tools/import.mjs` in die Fach-Datei um (benötigt Node.js). Die Markdown-Quellen liegen in `inhalte/<fach>/`, das Skript liest alle `.md`-Dateien dort ein und erkennt selbst, ob es Karteikarten oder Quizfragen sind:

```bash
node tools/import.mjs geotechnik      # inhalte/geotechnik/*.md → data/geotechnik.json
```

Name, Icon, Farbe und Beschreibung in der Fach-Datei bleiben erhalten, Karten und Quiz werden komplett neu erzeugt. Ein neues Fach wird automatisch in `data/index.json` eingetragen.

### Karteikarten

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
- Unicode-Indizes (zₐ, cᵤ, Eᵥ₁) werden zu echter Tiefstellung. Steht im Dateikopf „bF, DF stehen für b_F, D_F.“, werden auch diese Abkürzungen tiefgestellt – außer in einem Kapitel, in dem die Abkürzung fett als eigener Begriff vorkommt (z. B. **CU** = konsolidiert-undräniert in Kap. 7).
- **Skizzen:** Liegt `data/bilder/<fach>/<Kartennummer>.svg` (oder `.png`, `.jpg`, `.webp`) vor, z. B. `3.16.svg`, kommt sie oben auf die Rückseite (`3.16-vorne.png` für die Vorderseite). Fehlt die Datei, bleibt der Platzhalter `*(oben Skizze: …)*` als Hinweis auf der Karte stehen und das Skript meldet die fehlende Skizze.

### Quizfragen

Teil A enthält die Fragen (nach Kapiteln), Teil B die Lösungen mit Verweis auf die Karte:

```markdown
# Teil A – Fragen
## Kapitel 1 – Einteilung

**F1 (MC)** Welcher Begriff ist der Oberbegriff für Bodenmechanik und Grundbau?
- a) Felsmechanik
- b) Geotechnik

# Teil B – Lösungen

**F1:** b) Geotechnik · *Karte 1.1*
```

Fragen dürfen als `**F1 (MC)**` oder `**1. (MC)**` beginnen, Lösungen als `**F1:**` oder `**1.**`. „Teil A/B“ darf eine Haupt- oder Unterüberschrift sein. Fehlt eine Kapitelüberschrift, wird das Kapitel aus dem Kartenverweis (`*Karte 5.3*`) übernommen. Tabellen in der Frage (z. B. Messwerte) werden mit angezeigt. Mischtypen wie `Rechnen/Zuordnung` werden wie der erste bekannte Typ behandelt.

| Typ | Frage | Lösung in Teil B |
|---|---|---|
| `MC` / `MA` | Optionen `- a) …` | `b) …`, `a), c). Erklärung …` oder `a, b, d. Erklärung …` |
| `R/F` | Aussage (auch in „…“) | `Richtig.` / `Falsch. Korrektur …` |
| `Lücke` | Lücken als `______` | Lösungen mit `;` getrennt – oder die ganze Formel (`CU = d₆₀ / d₁₀; …`, `σ = σ' + u; …`), die Lücken werden dann zugeordnet. `c' + σ' · tan φ' (bzw. cᵤ + σ · tan φᵤ)` → beide Varianten zählen |
| `Zuordnung` | Tabelle (`1)`/`A)` links, `A)`/`1)`/`X)` in den Spalten) oder Liste `- a) …` | `1–B, 2–C`, `A–2, B–3`, `1–C–Y` oder `a) GK 1, b) GK 2` bzw. `direkt: a), c); indirekt: b)` |
| `Reihenfolge` | Liste `- A) …`, Liste `- Schritt` oder eine Zeile `breiig – fest – flüssig` | `C → D → A → B`, nummerierte Liste `1. Schritt` bzw. `fest – halbfest – …` |
| `Rechnen` | Aufgabe, ggf. Teilaufgaben `- a) …` | Rechenweg, Ergebnisse **fett** (`**zₐ = 6 m**`, `**0,25 = 25 %**`, Bereich `**6,4 m < zₐ < 9,6 m**`, Werteliste `nichtbindig **10 mm/h**, bindig **2 mm/h**`). Eine fette Einordnung (`**weit gestuft**`, `**weich**`, `**erfüllt**`, `**ungeeignet**`, `**locker**`) wird zur Auswahl zum Antippen. |
| `Anwenden` | Boden benennen / einordnen | Wie `Rechnen`: fette Einordnung (z. B. `**bindig**`, Kurzzeichen `**SW**`) wird zur Auswahl, sonst Selbstbewertung wie `Offen` |
| `Offen` | Frage | Musterlösung |

### Fragenkatalog (Multiple Choice mit Lösung direkt unter der Frage)

Für große Fragensammlungen ohne Karteikarten, z. B. `inhalte/allgemeinwissen-bau/quiz-grundlagen.md`:

```markdown
## Baustoffkunde

### BST-001: Welcher Klinkerbestandteil ist maßgeblich für die Frühfestigkeit verantwortlich?

- **A)** Calciumaluminatferrit (C4AF)
- **B)** Tricalciumaluminat (C3A)
- **C)** Tricalciumsilikat (C3S, Alit)
- **D)** Dicalciumsilikat (C2S, Belit)

> **Lösung: C** – Tricalciumsilikat (C3S, Alit)
> Alit (C3S) erhärtet schnell und liefert die Frühfestigkeit.
```

- Jede `##`-Überschrift mit Fragen wird ein Kapitel, ein Inhaltsverzeichnis ohne Fragen wird übersprungen.
- Die Kennung (`BST-001`) bleibt fest, die Antworten werden beim Quiz gemischt. Mehrere richtige Antworten: `**Lösung: A, C**`.
- Die `>`-Zeilen nach der Lösung sind die Erklärung. `f_yk`, `R^(2/3)` werden tief- bzw. hochgestellt.

### Klausurfragen

Dateiname `klausur.md` oder `klausur-<name>.md` (z. B. `inhalte/geotechnik/klausur-ws2324.md`); erkannt wird auch eine Datei mit `### Aufgabe 1 …`-Überschriften:

```markdown
## Klausur WS 2023/24

### Aufgabe 1 – Bodenklassifikation (6 Punkte)
Ein Boden hat w_L = 45 %, w_P = 20 %, w = 30 %.
a) Berechnen Sie I_P.
b) Berechnen Sie I_C und benennen Sie die Zustandsform.

**Lösung:**
a) I_P = 45 % − 20 % = **25 %**
b) I_C = (45 − 30) / 25 = **0,60** → steif
*Karte 4.6*
```

- `##`-Überschriften gruppieren die Aufgaben (z. B. nach Klausur). `## Kapitel 7 – …` ordnet die folgenden Aufgaben stattdessen einem Kapitel zu, dann gilt die Kapitel-Auswahl auch für sie; Aufgaben ohne Kapitel sind immer dabei.
- Punkte in Klammern (`(6 Punkte)`, `(4 P.)`) oder als Zeile `**Punkte:** 6`. Statt `**Lösung:**` geht auch `**Musterlösung:**`, `**Lösungsweg:**`, eine `>`-Zitatzeile oder ein `<details><summary>Lösung</summary>`-Block.
Alternativ als Fragenkatalog (so ist `inhalte/geotechnik/klausur.md` aufgebaut):

```markdown
## B – Baugrunderkundung

### Frage 5 – Tiefe und Anzahl der Kleinbohrungen

*Quelle: SS 2010 A1 b; Geo1-Klausur A1 b*

**Frage:** Wie tief sind die Kleinbohrungen zu führen …?

**Antwort:**
- **Tiefe**: zₐ ≥ 6 m ab Gründungssohle
  → also bis ca. 9 m unter GOK

*Herkunft:* 📘 Skript Teil 1 Kap. 3 · Karten Kap. 3 (Erkundungstiefen)
```

- `*Quelle: …*` (kursive Zeilen vor `**Frage:**`) erscheint unter der Frage, `*Herkunft:* …` unter der Lösung. 📘 ✅ ✏️ ⚠️ in der Herkunft werden als Markierung angezeigt; ⚠️ heißt „beim Prof bzw. in der Übung nachfragen“. Kartennummern in der Herkunft („Karten 7.4, 7.8“) werden zu Knöpfen.
- Skizzen: `data/bilder/<fach>/klausur-<nr>.svg` kommt zur Frage, `klausur-<nr>-loesung.svg` zur Lösung. Kommt dieselbe Nummer in einer Datei mehrmals vor, gehört die Gruppe dazu (`klausur-<gruppe>-<nr>…`); der Import nennt den genauen Dateinamen, wenn ein Platzhalter `*(Skizze: …)*` ohne Datei steht. Die Skizzen für `klausur.md` zeichnet `tools/skizzen/geotechnik_klausur.py`.
- Der Fortschritt wird pro Aufgabe gespeichert (Kennung `klausur-<nr>`, bei doppelten Nummern mit Gruppe, z. B. `klausur-ws-2023-24-1`); Nummern daher nachträglich nicht ändern.
- Abkürzungen aus den Kapitel-Dateien (z. B. `C_U`) werden in Klausurdateien nicht ersetzt, damit Begriffe wie „CU-Versuch“ so bleiben, wie sie in der Datei stehen.

### Prüfungsfragen (Führerschein-Stil)

Eine Datei in `inhalte/<fach>/` mit `- [ ]`/`- [x]`-Antworten (so ist `inhalte/abschlusspruefung/pruefungsfragen.md` aufgebaut):

```markdown
# Bereich a) Straßenbau

## S14-STB-06 – Entwurf & Trassierung

Welche Entwurfselemente werden im Lageplan verwendet?

- [ ] Gerade, Kuppe, Wanne
- [x] Gerade, Klothoide, Kreisbogen
- [ ] …

> **Erklärung:** Im Lageplan …
>
> *Quelle: Sommer 2014*
```

- `#` = Bereich (die erste `#`-Zeile ist der Titel der Datei, „Bereich “ am Anfang fällt weg), `## <Kennung> – <Thema>` = Frage. Die Kennung bleibt fest, an ihr hängt der Lernstand.
- Pro Frage ein `[x]` (Einfachauswahl wie in der IHK-Prüfung); stehen mehrere `[x]`, zählt jede davon als richtig.
- Skizzen: `data/bilder/<fach>/<Kennung>.svg` erscheint bei der Frage (darf die Lösung nicht verraten), `<Kennung>-loesung.svg` bei der Erklärung. Für die Abschlussprüfung zeichnet sie `tools/skizzen/abschlusspruefung.py`.
- Name, Symbol und Beschreibung des Fachs stehen in `data/<fach>.json` und bleiben beim Import erhalten.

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
