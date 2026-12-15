# Altklausur-Fragen Geotechnik 1 – Theorie und kleine Rechnungen

Stand: 15.12.2026 (überarbeitet) · Prof. Schoen · Quelle der Fragen: „Fragen Geo 1.pdf“ · Antworten: „Theorie-Fragen.pdf“ (geprüft) und Skript WS 2026/27

**Aufbau:** Jede Frage steht wortgetreu wie in der Klausur. Darunter: Quelle, Antwort, Herkunft der Antwort.
Fragen, die in mehreren Klausuren gleich oder fast gleich vorkommen, stehen nur einmal (Varianten sind angegeben). Rechenaufgaben mit anderen Zahlen bleiben eigene Aufgaben.

**Herkunft der Antwort:**
- 📘 = aus dem Skript ergänzt (keine Antwort in „Theorie-Fragen“)
- ✅ = Antwort aus „Theorie-Fragen“ bzw. Lösungsvorschlag übernommen und geprüft
- ✏️ = Antwort aus „Theorie-Fragen“ bzw. Lösungsvorschlag korrigiert oder ergänzt
- ⚠️ = nicht (mehr) im aktuellen Skript oder unsicher → beim Prof / in der Übung nachfragen
- **an das aktuelle Skript angepasst** = Frage beruhte auf einer alten Norm; Frage und Antwort sind auf den heutigen Stand umgestellt, der Originalwortlaut steht in der Quellenzeile (Fragen 6, 43, 49, 53)

**Klausuren:** SS 2010 · WS 2011/12 (27.02.2012) · WS 2012/13 (15.03.2013) · SS 2014 (02.10.2014) · „Geo1-Klausur“ (handschriftliche Abschrift, Jahr unbekannt) · Einzelaufgaben ohne Jahr

Weggelassen (große Rechnungen): Setzungsberechnung eines starren Einzelfundaments auf geschichtetem Baugrund (SS 2010, Aufgabe 2 a–c). Die Theorieteile d) und e) dieser Aufgabe sind enthalten (Frage 30, 31).

---

## A – Baugrund, Baugrundrisiko, Verantwortlichkeiten

### Frage 1 – Besonderheiten des Baugrunds

*Quelle: WS 2011/12 A1 e; Geo1-Klausur A1 e*

**Frage:** Welches sind die Besonderheiten des Baugrunds im Vergleich zu anderen im Bauwesen zum Einsatz kommenden Werkstoffen (Stahl, Beton, Stahlbeton, Holz, ...)?

**Antwort:**
- **natürlich entstanden**, nicht werkmäßig hergestellt
  → kann nicht ausgewählt oder nach Norm „bestellt“ werden, er ist einfach da
  → wird vom **Bauherrn bereitgestellt** (Baugrundrisiko liegt bei ihm)
- **inhomogen** (Schichten, Linsen, Störungen) und oft **anisotrop** (richtungsabhängige Eigenschaften)
- Eigenschaften **streuen stark** und sind nur **stichprobenartig** erkundbar
  → zwischen den Aufschlusspunkten bleibt immer ein Restrisiko
- **Mehrphasensystem**: Körner + Wasser + Luft
  → Verhalten hängt stark vom **Wassergehalt** und **Grundwasser** ab
- Verformungsverhalten **spannungsabhängig** und **nichtlinear**, fast immer **bleibender (plastischer) Anteil**
- **zeitabhängige** Verformungen: Konsolidierung, Kriechen (bindige Böden)
- kann praktisch **keine Zugspannungen** aufnehmen, versagt durch **Abscheren**
- Kennwerte und Verformungsberechnungen nur **Anhaltswerte** (Abweichung um Faktor 2 keine Seltenheit)

*Herkunft:* 📘 Skript Teil 1 Kap. 6.1, 6.4 und Kap. 3 · Karten 6.1, 6.15

### Frage 2 – Bauherr mit und ohne Baugrundgutachten

*Quelle: WS 2011/12 A1 a*

**Frage:** Zwei Bauherren lassen sich Angebote für die Erstellung jeweils eines Einfamilienhauses unterbreiten. Ein Bauherr hat zuvor ein Baugrundgutachten eingeholt, der andere hat dies nicht getan und sagt den Bietern, sie sollen Annahmen über die Baugrund- und Grundwasserverhältnisse treffen. Welche Vor- und Nachteile ergeben sich für die jeweiligen Bauherren und Bauunternehmen?

**Antwort:**
- **Bauherr mit Gutachten**
  → Vorteil: Angebote auf **gleicher Grundlage**, gut vergleichbar, realistisch kalkuliert; Gründung kann wirtschaftlich geplant werden; weniger **Nachträge**; Risiko überschaubar
  → Nachteil: **Kosten und Zeit** für das Gutachten vorab
- **Bauherr ohne Gutachten**
  → Vorteil: spart (scheinbar) die Gutachterkosten
  → Nachteil: Bieter treffen **unterschiedliche Annahmen** → Angebote nicht vergleichbar; entweder **Risikozuschläge** (teuer) oder zu günstige Annahmen und später **Nachträge**; das **Baugrundrisiko** trägt trotzdem der Bauherr (Baugrund = von ihm bereitgestellter „Baustoff“); Bauzeitverzögerungen und Umplanungen möglich
- **Bauunternehmen beim Bauherrn mit Gutachten**
  → Vorteil: klare **Kalkulationsgrundlage**, geringes Risiko; Abweichungen vom Gutachten → Nachtrag möglich
  → Nachteil: wenig „Spielraum“ für Nachträge, harter Preiswettbewerb
- **Bauunternehmen beim Bauherrn ohne Gutachten**
  → Nachteil: hohes **Kalkulationsrisiko**; eigene Annahmen können als Vertragsgrundlage gelten; Prüf- und Hinweispflicht
  → Vorteil: abweichende Verhältnisse können zu **Nachträgen** führen

*Herkunft:* 📘 ergänzt (Baugrundrisiko-Grundsatz aus dem Lösungsvorschlag zu Frage 8)

### Frage 3 – „Echtes“ Baugrundrisiko

*Quelle: Geo1-Klausur A1 a*

**Frage:** Ein Bauherr lässt sich Angebote für die Erstellung eines Hauses unterbreiten, bei denen die Bieter Annahmen über die Baugrund- und Grundwasserverhältnisse treffen, da kein Baugrundgutachten zur Verfügung stand. Bei der Bauausführung werden andere Verhältnisse angetroffen. Welche Konsequenzen ergeben sich daraus für den Bauherrn und die ausführende Baufirma. Erläutern Sie in diesem Zusammenhang den Begriff des „echten“ Baugrundrisikos!

**Antwort:**
- **Bauherr**: trägt das **Baugrundrisiko**
  → Baugrund ist der vom Bauherrn bereitgestellte Stoff (VOB/B, BGB)
  → muss **Mehrkosten** (Nachträge) und Verzögerungen bezahlen, z. B. für Wasserhaltung, tiefere Gründung, Bodenaustausch
  → hätte das Risiko durch ein Gutachten verkleinern können
- **Baufirma**: hat Anspruch auf **Nachträge** (Mehrvergütung, Bauzeitverlängerung)
  → muss Abweichungen **sofort anzeigen** und Bedenken anmelden (Prüf- und Hinweispflicht)
  → trägt selbst nur Folgen eigener Fehler (z. B. offensichtlich falsche Annahmen, fehlende Hinweise)
- **echtes Baugrundrisiko** = Risiko, dass **trotz fachgerechter und ausreichender Erkundung** unvorhersehbare Baugrundverhältnisse auftreten
  → niemand hat einen Fehler gemacht, Erkundung ist eben nur stichprobenartig
  → trägt immer der **Bauherr**

*Herkunft:* 📘 ergänzt · ⚠️ Rechtsfragen stehen nicht im aktuellen Skript (Kap. 3 nur kurz), ggf. Vorlesungsmitschrift prüfen

### Frage 4 – Risiken der stichprobenartigen Erkundung, „unechtes“ Baugrundrisiko

*Quelle: SS 2010 A1 a*

**Frage:** Welche Risiken ergeben sich für die am Bau Beteiligten aus dem Umstand, dass eine Baugrunderkundung immer nur stichprobenartig erfolgen kann. In welchen Fällen muss der Planer (Architekt) für die aus diesen Risiken möglicherweise enstandenen Folgekosten gerade stehen, in welchen Fällen der Baugrundgutachter und in welchen Fällen der Auftraggeber (Bauherr). Erläutern Sie in diesem Zusammenhang den Begriff des "unechten" Baugrundrisiko.

**Antwort:**
- Risiko: **zwischen den Aufschlusspunkten** können andere Verhältnisse vorliegen (Linsen, Störungen, Hohlräume, Grundwasser)
  → Mehrkosten, Bauzeitverlängerung, Schäden (Setzungen, Risse), Nachträge, Streit über die Haftung
- **Planer (Architekt)** haftet, wenn er
  → keine oder eine **unzureichende Erkundung veranlasst** bzw. nicht darauf hinwirkt
  → das Gutachten **falsch umsetzt** oder Empfehlungen nicht beachtet
- **Baugrundgutachter** haftet, wenn
  → Erkundung **nicht nach den Regeln der Technik** (zu wenig, zu flach, falsche Verfahren)
  → Ergebnisse **falsch ausgewertet** oder falsche Schlussfolgerungen gezogen
- **Bauherr** trägt die Kosten, wenn alles fachgerecht war und trotzdem andere Verhältnisse auftreten → **echtes Baugrundrisiko**
  → ebenso, wenn er sich **gegen eine Erkundung entscheidet**
- **unechtes Baugrundrisiko** = Schäden und Mehrkosten, die auf **Fehler** zurückgehen (fehlende, unzureichende oder falsch ausgewertete Erkundung, Planungs- oder Ausführungsfehler)
  → eigentlich kein Risiko, sondern **Verschulden** → haftet der Verantwortliche (Planer, Gutachter, Baufirma)

*Herkunft:* 📘 ergänzt · ⚠️ nicht im aktuellen Skript, ggf. Vorlesungsmitschrift prüfen

---

## B – Baugrunderkundung

### Frage 5 – Tiefe und Anzahl der Kleinbohrungen

*Quelle: SS 2010 A1 b; Geo1-Klausur A1 b; ähnlich WS 2011/12 A1 b (dort 8 x 11 m, 4 Kleinbohrungen vorgegeben)*

**Frage:** Für den Bau eines Einfamilienhauses (Abmessungen ca. 8x12m, Gründungstiefe ca. 3m unter GOK) ist ein Baugrunderkundung mittels Kleinbohrungen vorgesehen. Wie tief sind diese Kleinbohrungen zu führen, welche Anzahl an Kleinbohrungen empfehlen Sie und welche weiteren Baugrunduntersuchungen sind in jedem Fall empfehlenswert?

**Antwort:**
- **Tiefe**: Erkundungstiefe zₐ ab **Gründungssohle**
  → Einzel- und Streifenfundamente: zₐ ≥ 3 · b_F **und** zₐ ≥ **6 m** → bei einem EFH ist meist 6 m maßgebend
  → Kleinbohrungen also bis ca. **3 m + 6 m = 9 m unter GOK**
  → bei einer Bodenplatte: zₐ ≥ 1,5 · b_B (hier 1,5 · 8 m = 12 m)
- **Anzahl**: Aufschlüsse an den **Bauwerksbegrenzungen**, Raster im Hochbau 20–40 m
  → für 8 x 12 m: **4 Kleinbohrungen**, je eine an den **Gebäudeecken** (mindestens 3)
- **weitere Untersuchungen** in jedem Fall:
  → **Rammsondierungen** (schwere Rammsonde) neben den Bohrungen: Lagerungsdichte, Konsistenz, Schichtgrenzen
  → **Grundwasserstand** messen (Bohrloch offen halten, ggf. Pegel)
  → **Bodenansprache** und **Laborversuche** an Proben (Korngröße, Wassergehalt, Konsistenzgrenzen)
  → bei Versickerung: Durchlässigkeit bzw. Versickerungsversuch

*Herkunft:* 📘 Skript Teil 1 Kap. 3 · Karten Kap. 3 (Erkundungstiefen, Erkundungsabstände)

### Frage 6 – Homogenbereiche (früher Bodenklassen)

*Quelle: WS 2011/12 A1 b (letzter Teil); Klausur unbekannt A2 (mit Lösungsvorschlag) · **an das aktuelle Skript angepasst***
*Original: „Wozu dient die im Baugrundgutachten anzugebende Einstufung der Böden in Boden- und Felsklassen nach DIN 18300?“ bzw. „Aus welchem Grunde erfolgt für die ermittelten Baugrundverhältnisse eine Einteilung in Bodenklassen nach DIN 18300?“ Die Bodenklassen sind abgeschafft, heute gelten Homogenbereiche.*

**Frage:** Wozu dient die im Baugrundgutachten anzugebende Einteilung von Boden und Fels in Homogenbereiche, und was muss für einen Homogenbereich angegeben werden? Was galt früher?

**Antwort:**
- **Homogenbereich** = begrenzter Bereich aus einer oder mehreren Schichten mit **vergleichbaren Eigenschaften für Erdarbeiten**
  → Einteilung nach dem **Zustand vor dem Lösen**: für Lösen, Laden, Fördern, Einbauen, Verdichten
  → umweltrelevante Inhaltsstoffe werden berücksichtigt
- **Zweck**: **Ausschreibung und Kalkulation** der Erdarbeiten
  → Bieter können die Kosten für Lösen, Transport und Einbau **kalkulieren**, Angebote werden vergleichbar
- **Angaben** (mit Bandbreite), z. B.: Korngrößenverteilung, Anteil Steine und Blöcke, Wassergehalt, Konsistenz, Lagerungsdichte, Bodengruppe
  → „Homogenbereich 1, 2 …“ sagt allein nichts über den Boden aus → **Baugrundgutachten** einsehen
- **früher**: **7 Bodenklassen** nach Lösbarkeit (1 Oberboden … 7 schwer lösbarer Fels)

*Herkunft:* ✏️ Lösungsvorschlag (Bodenklassen, Kalkulation des Aushubs) war für die alte Norm korrekt → auf Homogenbereiche umgestellt · Skript Teil 1 Kap. 4 · Karten 4.9, 4.10

### Frage 7 – Rammsondierung allein nicht ausreichend

*Quelle: Einzelaufgabe (Aufgabe 1 d, Jahr unbekannt)*

**Frage:** Aus welchen Gründen ist eine Baugrunduntersuchung ausschließlich auf der Basis von Rammsondierungen i. d. R. nicht ausreichend? In welchen besonderen Fällen kann dies jedoch ausreichend sein?

**Antwort:**
- Rammsondierung = **indirektes Verfahren**: misst nur den **Eindringwiderstand** (Schläge je 10 cm)
  → **keine Bodenproben**, Bodenart nicht ansprechbar, keine Laborversuche möglich
  → Lagerungsdichte, Konsistenz und Tragfähigkeit nur über **Erfahrungswerte** ableitbar, und dafür muss man die Bodenart schon kennen
  → **Grundwasser** nicht erkundbar
  → Steine oder Hindernisse täuschen hohe Festigkeit vor
- ausreichend, wenn der Baugrund **bereits bekannt** ist:
  → Ergänzung bzw. Verdichtung zwischen **direkten Aufschlüssen** (Bohrungen, Schürfe)
  → Gebiete mit bekannten, gleichmäßigen Verhältnissen und Erfahrungen aus der Nachbarschaft (einfache Fälle, GK 1)
  → **Kontrolle** von Verdichtung oder Lagerungsdichte bei bekannter Bodenart

*Herkunft:* ✏️ Antwort aus „Theorie-Fragen“ (Rammsondierung: indirekt, Schläge pro Eindringtiefe, Lagerungsdichte, Konsistenz, Schichtwechsel, Erfahrungswerte) korrekt, aber zu knapp → ergänzt · Karten Kap. 3 (Rammsondierung)

### Frage 8 – Ist eine Baugrunderkundung zwingend erforderlich?

*Quelle: Klausur unbekannt A2 a (mit Lösungsvorschlag). Zur Aufgabe gehört ein Hanggrundstück (Gebäude 12 x 18 m, 15 % Neigung); die Gemeinde fordert, dass Niederschlagswasser auf dem Grundstück versickert. Der Aufgabentext davor fehlt im Scan.*

**Frage:** Ist eine Baugrunderkundung zwingend erforderlich? Falls eine Baugrunduntersuchung durchgeführt wird: Von wem ist die Erkundung zu veranlassen? Falls nicht: Für welche am Bau Beteiligten können unerwartete Baugrundverhältnisse Schadenersatzforderungen nach sich ziehen und warum?

**Antwort:**
- nach den Regeln der Technik (EC 7) sind für **jede Baumaßnahme** geotechnische Untersuchungen nötig
  → nur bei **GK 1** mit bekannten Verhältnissen können örtliche Erfahrungen genügen
  → hier **auf jeden Fall erkunden**: Hanglage und Versickerungsforderung (Durchlässigkeit k muss bestimmt werden)
- **Veranlassen**: der **Entwurfsverfasser** (Planer) muss die Untersuchungen **rechtzeitig veranlassen** und ggf. den Sachverständigen für Geotechnik vorschlagen
  → **beauftragen und bezahlen** muss sie der **Bauherr**
- **ohne Erkundung**: Der **Bauherr** trägt das volle **Baugrundrisiko** und haftet für Schadenersatzforderungen
  → Rechtsprechung (VOB, BGB): Der Lieferant eines Stoffes trägt das Risiko für diesen Stoff, und der Baugrund ist der vom Bauherrn bereitgestellte Stoff
  → Ausnahmen nur durch vertragliche Vereinbarungen
  → der **Planer** kann haften, wenn er nicht auf die Erkundung hingewiesen hat

*Herkunft:* ✅ Lösungsvorschlag geprüft (korrekt) und um GK 1 und Planerhaftung ergänzt

### Frage 9 – Angaben des Baugrundsachverständigen

*Quelle: Klausur unbekannt A2 b (mit Lösungsvorschlag)*

**Frage:** Welche Angaben wird der Architekt im Normalfall von Baugrundsachverständigen erwarten dürfen?

**Antwort:**
- alle geotechnisch bedingten **Einwirkungen** sowie Baugrund- und Grundwassereigenschaften, die für die Baumaßnahme **und die betroffene Umgebung** maßgebend sind
- **Baugrund**:
  → **Schichtenfolge** und Mächtigkeit der Schichten (Lageplan und Schnitte)
  → Bodenart, **Bodengruppen**, **Homogenbereiche**
  → **Bodenkennwerte** aus Versuchen: Wichte, Scherparameter (φ', c'), Steifemodul Eₛ, Konsistenz, Lagerungsdichte
  → Gewinnungs- bzw. Lösbarkeit
- **Grundwasser**:
  → Tiefenlage, Anzahl der Grundwasserstockwerke, extreme Wasserstände (Bemessungswasserstand)
  → **Durchlässigkeit** (hier wichtig für die Versickerung), chemische Zusammensetzung (Betonangriff)
- **bautechnische Folgerungen**:
  → Gründungsempfehlung, **Bemessungswert des Sohlwiderstands**, zu erwartende **Setzungen**
  → Hinweise zu Baugrube, Wasserhaltung, Abdichtung, Frostschutz, Versickerung

*Herkunft:* ✏️ Lösungsvorschlag geprüft (korrekt) und um Kennwerte und Gründungsempfehlung ergänzt

### Frage 10 – Erkundung bei Festgestein in geringer Tiefe

*Quelle: Klausur unbekannt A2 c (mit Lösungsvorschlag; Skizze: Gebäude 12 x 18 m, Hang mit 15 % Neigung)*

**Frage:** Nach der Geologischen Karte sind als Baugrund bereits in geringen Tiefen Festgesteine zu erwarten. Welche Maßnahmen sollten zweckmäßigerweise zur Erkundung des Baugrunds durchgeführt werden (Ort, Art und Anzahl)? Skizzieren Sie in einer Grundrisszeichnung (mit Orientierung der Geländeneigung) die von Ihnen für notwendig erachteten Untersuchungen.

**Antwort:**
- **Art**: **Schürfe** (Baggerschürfe)
  → bei oberflächennahem, tragfähigem Fels genügen Schürfe auch für die Gründungsbeurteilung normaler Hochbauten
  → Felsoberfläche, Verwitterungsgrad und Klüftung direkt sichtbar
- **Ort und Anzahl**: Raster 20–40 m, Untersuchung an den **Bauwerksbegrenzungen**
  → für 12 x 18 m: ca. **4 Schürfe an den Gebäudeecken**
  → wichtig: **bergseitig und talseitig**, weil die Felsoberfläche am Hang unterschiedlich tief liegt
- **ergänzend indirekte Aufschlüsse**:
  → **Sondierungen** (Rammsondierung bis zur Felsoberfläche)
  → **geophysikalische Verfahren** (z. B. Refraktionsseismik für den Verlauf der Felsoberfläche)
  → ggf. eine **Kernbohrung**, wenn die Felsqualität in der Tiefe wichtig ist
- **Skizze**: Grundriss mit Gebäude, Pfeil für die Hangneigung (15 %), Schürfe an den vier Ecken

*Herkunft:* ✏️ Lösungsvorschlag geprüft; Korrektur: **Luftbildaufnahmen** sind kein indirekter Aufschluss (eher Voruntersuchung bzw. Unterlagenauswertung); Hinweis bergseitig/talseitig ergänzt

### Frage 11 – Erkundigungen vor der Baugrunderkundung

*Quelle: Klausur unbekannt A2 (mit Lösungsvorschlag)*

**Frage:** Welche Erkundigungen sollten vor der Durchführung der Baugrunderkundung durchgeführt werden, damit Schäden durch die Erkundung vermieden werden?

**Antwort:**
- Lage von **Leitungen, Kabeln** und **unterirdischen Bauwerken** bei den zuständigen Stellen erfragen (Versorger, Leitungsauskunft)
- **Kampfmittel**: Ortung und ggf. Beseitigung mit den zuständigen Stellen (Kampfmittelräumdienst) klären
- Lage der **Fundamente von Nachbargebäuden**
- außerdem sinnvoll: Hinweise auf **Altlasten**, Zugänglichkeit des Geländes

*Herkunft:* ✅ Lösungsvorschlag (inkl. handschriftlicher Ergänzung „Lage Fundamente Nachbargebäude“) korrekt · Altlasten ergänzt

### Frage 12 – Darstellung der Erkundungsergebnisse

*Quelle: Klausur unbekannt A2 (mit Lösungsvorschlag)*

**Frage:** Wie werden die Erkundungsergebnisse dargestellt?

**Antwort:**
- Lage der **Aufschlusspunkte** in einem **Lageplan**
- Ergebnisse der Aufschlüsse in **maßstäblichen Schnitten**, gemeinsam und **höhengerecht**
  → Bohrungen als **Schichtenprofile** (Säulen) mit Kurzzeichen und Bodenbeschreibung, Grundwasserstände eingetragen
  → Sondierungen als **Sondierdiagramme** (z. B. Schlagzahlen je 10 cm) neben den Bohrprofilen

*Herkunft:* ✅ Lösungsvorschlag korrekt (dort mit DIN 4023 / DIN 4094) · Karten Kap. 3 (Aufbereitung und Darstellung)

---

## C – Laborversuche und Feldversuche zu Bodenkennwerten

### Frage 13 – Sedimentationsanalyse

*Quelle: Einzelaufgabe (Aufgabe 1 a, Jahr unbekannt)*

**Frage:** Erläutern Sie Prinzip und Durchführung der Sedimentationsanalyse!

**Antwort:**
- **Prinzip**: Gesetz von **Stokes**
  → große Körner sinken in einer Flüssigkeit **schneller** als kleine (äquivalente Kugeldurchmesser)
  → für Korngrößen **< 0,125 mm** (bis ca. 0,001 mm)
- **Durchführung**:
  1. Probe mit Wasser und **Dispergierungsmittel** (verhindert Flockenbildung) zu einer **Suspension** aufrühren, in einen Standzylinder (1 l) füllen
  2. **Aräometer** einsetzen: misst die **Dichte der Suspension**
     → hohe Dichte = viele Körner schweben noch, mit der Zeit nimmt die Dichte ab
  3. Ablesungen von **30 s bis 24 h**, dazu die **Temperatur** messen
  4. Auswertung mit dem **Nomogramm von Casagrande** → Massenanteile und Korngrößen → **Körnungslinie**

*Herkunft:* 📘 Skript Kap. 5 · Karte 5.3

### Frage 14 – Sieb-, Sedimentations- oder kombinierte Analyse

*Quelle: SS 2010 A1 e*

**Frage:** In welchen Fällen ist bei der Korngrößenbestimmung eine Siebanalyse (ohne Sedimentationsanalyse), wann eine reine Sedimentationsanalyse und wann eine kombinierte Sieb- und Sedimentationsanalyse erforderlich?

**Antwort:**
- **nur Siebanalyse**: Boden praktisch **ohne Feinkorn** (Körner > 0,063 mm, z. B. Sand, Kies)
  → kleine Feinkornanteile vorher **auswaschen**
- **nur Sedimentationsanalyse**: Boden praktisch **nur aus Feinkorn** (< 0,125 mm, z. B. Schluff, Ton)
- **kombinierte Analyse**: nennenswerte Anteile **sowohl grob als auch fein**
  → Grobkorn > ca. 20 % → Grobkorn vorher nass absieben, Feinkorn in die Sedimentation
  → Grobkorn < ca. 20 % → erst Sedimentation, danach Zylinderinhalt nass sieben

*Herkunft:* 📘 Skript Kap. 5 · Karten 5.1, 5.4

### Frage 15 – Konsistenzgrenzen

*Quelle: Einzelaufgabe (Aufgabe 1 b, Jahr unbekannt)*

**Frage:** Erläutern Sie die Bestimmung der Konsistenzgrenzen und nennen Sie die zur Bestimmung der Konsistenzzahl I_c und der Plastizitätszahl I_p erforderlichen Kenngrößen!

**Antwort:**
- **Fließgrenze w_L** (Casagrande-Gerät):
  → Bodenpaste in die Schale, Furche ziehen, Schale fallen lassen, bis sich die Furche auf **10 mm** schließt
  → mit 4 Wassergehalten wiederholen → **w_L = Wassergehalt bei 25 Schlägen**
- **Ausrollgrenze w_P**:
  → Boden zu **3-mm-Walzen** ausrollen, bis sie zerbröckeln → Wassergehalt bestimmen (Mittel aus 3 Proben)
- **Schrumpfgrenze w_S**: Probe trocknen, Trockenvolumen und -masse bestimmen
- **erforderliche Kenngrößen**:
  → **I_P = w_L − w_P** → braucht w_L und w_P
  → **I_C = (w_L − w) / (w_L − w_P)** → braucht w_L, w_P und den **natürlichen Wassergehalt w**

*Herkunft:* 📘 Skript Kap. 5 · Karten 5.9–5.11

### Frage 16 – Lockerste und dichteste Lagerung

*Quelle: Einzelaufgabe (Aufgabe 1 a, Jahr unbekannt)*

**Frage:** Erläutern Sie stichpunktartig Prinzip und Durchführung der beiden Laborversuche zur Bestimmung der lockersten und dichtesten Lagerung! Wozu dient die Lagerungsdichte in der Praxis als Beurteilungskriterium?

**Antwort:**
- **lockerste Lagerung** (max n):
  → trockenen Boden möglichst **locker** in einen Zylinder mit bekanntem Volumen einfüllen (Sand mit Trichter, Kies mit Schaufel, geringe Fallhöhe)
  → abstreifen, wiegen, 3 Versuche mitteln → min ρ_d → max n = 1 − min ρ_d / ρ_s
- **dichteste Lagerung** (min n):
  → Probe in **5 Lagen** einbauen, jede Lage mit Wasser überspülen und **rütteln**
  → Füllhöhe messen → max ρ_d → min n = 1 − max ρ_d / ρ_s
- **Lagerungsdichte** D = (max n − n) / (max n − min n)
- **Praxis**: Maß für **Festigkeit und Tragfähigkeit** nichtbindiger Böden und ihr **Setzungsverhalten**
  → Voraussetzung z. B. für die Tabellenwerte des Sohlwiderstands (D ≥ 0,3 bzw. ≥ 0,45)
  → Kontrolle von Verdichtungen

*Herkunft:* 📘 Skript Kap. 5 und Teil 2 Kap. 7 · Karten 5.17, 5.18

### Frage 17 – Glühverlust

*Quelle: Einzelaufgabe (Aufgabe 1 c, Jahr unbekannt)*

**Frage:** Erläutern Sie die Versuchsdurchführung zur Bestimmung des Glühverlustes eines Bodens. Wozu dienen die durch diesen Versuch gewonnenen Ergebnisse?

**Antwort:**
- Probe bei **105 °C** trocknen und wiegen → m_d
- bei **550 °C** 1–3 h **glühen**, wiegen → m_gl
- **V_gl = (m_d − m_gl) / m_d** (Massenverlust, kein Volumen)
- **Zweck**: Maß für den **Anteil organischer Substanz**
  → Benennung als **organischer Boden**: > 3 % (nichtbindig) bzw. > 5 % (bindig)
  → solche Böden sind als Baugrund **ungeeignet**: organische Anteile zersetzen sich → **Setzungen**
- bei Tonen kann das Ergebnis durch andere Reaktionen **verfälscht** werden

*Herkunft:* 📘 Skript Kap. 5 · Karte 5.25

### Frage 18 – Direkte und indirekte Dichtebestimmung im Feld

*Quelle: Einzelaufgabe (Aufgabe 1 a, 20 Punkte, Jahr unbekannt)*

**Frage:** Nennen Sie je zwei direkte und indirekte Verfahren zur Dichtebestimmung des Bodens im Feld. Erläutern Sie den wesentlichen Unterschied zwischen den direkten und den indirekten Verfahren und nennen Sie die jeweiligen Vor- und Nachteile!

**Antwort:**
- **direkte Verfahren**: z. B. **Ausstechzylinder**, **Sandersatz-**, **Ballon-** oder **Gipsersatzverfahren**
  → Masse und Volumen einer **entnommenen Probe** werden direkt gemessen → ρ = m / V
  → Vorteil: **genau**, keine Kalibrierung nötig
  → Nachteil: **aufwendig und langsam**, nur punktuell, Probe wird gestört, bei Steinen schwierig
- **indirekte Verfahren**: z. B. **radiometrische Messung (Isotopensonde)**, Sondierungen (Ramm- oder Drucksonde)
  → Dichte wird über eine **andere Messgröße** ermittelt (Strahlungsschwächung, Eindringwiderstand) und über **Korrelationen** umgerechnet
  → Vorteil: **schnell**, viele Messungen, ohne Probenentnahme
  → Nachteil: **Kalibrierung** bzw. Erfahrungswerte nötig, ungenauer; Isotopensonde: Strahlenschutz

*Herkunft:* 📘 ergänzt (Skript Kap. 5 nennt nur die direkten Verfahren) · ⚠️ indirekte Verfahren nicht ausführlich im Skript · Karte 5.14

### Frage 19 – Gipsersatzverfahren

*Quelle: Einzelaufgabe (Aufgabe 1 a, 25 Punkte, Jahr unbekannt)*

**Frage:** Zu welchem Zweck wird das sogenannte Gipsersatzverfahren eingesetzt? Beschreiben Sie die Vorgehensweise dieses Verfahrens und nennen Sie mindestens zwei alternative Verfahren.

**Antwort:**
- **Zweck**: **Dichtebestimmung im Feld** (Feuchtdichte, mit Wassergehalt Trockendichte)
  → v. a. bei **grob- oder gemischtkörnigen, steinigen** Böden, in die kein Ausstechzylinder getrieben werden kann
- **Vorgehen**:
  1. Oberfläche einebnen
  2. Loch ausheben, den **ausgehobenen Boden vollständig auffangen** und wiegen → m (Wassergehalt bestimmen)
  3. Loch mit **Gipsbrei** ausgießen
  4. nach dem Aushärten den **Gipskörper** ausbauen und sein **Volumen** bestimmen (z. B. Wasserverdrängung)
  5. ρ = m / V, ρ_d = ρ / (1 + w)
- **Alternativen**: Sandersatzverfahren, Ballonverfahren, Wasserersatzverfahren, Ausstechzylinder

*Herkunft:* 📘 ergänzt · ⚠️ Gipsersatz steht nicht ausdrücklich im Skript

### Frage 20 – Konsolidierung

*Quelle: Einzelaufgabe (Jahr unbekannt)*

**Frage:** Was versteht man unter der Konsolidierung eines Bodens und in welchen Böden ist sie zu berücksichtigen?

**Antwort:**
- **Konsolidierung** = Abbau des **Porenwasserüberdrucks** Δu bis zum hydrostatischen Porenwasserdruck
  → bei Lastaufbringung trägt zuerst das **inkompressible Porenwasser** die Last
  → das Wasser entweicht langsam, die Last geht auf das **Korngerüst** (wirksame Spannung σ') über
  → der Boden setzt sich **mit Zeitverzug** (Primärsetzung)
- Modell: **Kolben-Feder-Modell** (Federn = Korngerüst, Bohrungen = Durchlässigkeit)
- zu berücksichtigen bei **wassergesättigten bindigen Böden** (geringe Durchlässigkeit)
  → Dauer: Tage bis Jahre (Frankfurter Ton bis ca. 2 Jahre)
  → bei nichtbindigen Böden fließt das Wasser sofort ab → keine Rolle

*Herkunft:* ✅ Antwort aus „Theorie-Fragen“ („Boden setzt sich erst mit der Zeit unter Lasteinwirkung, Porenwasser nimmt erst Last auf und entweicht langsam“) korrekt → um Δu, σ' und Bodenarten ergänzt · Karten 6.4, 6.5

---

## D – Kleine Rechnungen zu Bodenkennwerten

### Frage 21 – Wichte, Wassergehalt und Sättigungsgrad aus Volumenanteilen

*Quelle: Einzelaufgabe (Aufgabe 1 b, Jahr unbekannt)*

**Frage:** Berechnen Sie die Wichte γ, den Wassergehalt w und den Sättigungsgrad S_r eines Bodens, von dem Ihnen folgende Werte bekannt sind: Kornvolumen V_K = 720,58 cm³ (Korndichte ρ_s = 2,62 g/cm³), Luftvolumen V_L = 253,76 cm³, Wasservolumen V_W = 313,17 cm³

**Antwort:**
- m_d = V_K · ρ_s = 720,58 · 2,62 = **1887,9 g**; m_W = 313,17 g (ρ_w = 1 g/cm³)
- V = 720,58 + 253,76 + 313,17 = **1287,51 cm³**
- ρ = (1887,9 + 313,17) / 1287,51 = **1,710 g/cm³** → **γ ≈ 17,1 kN/m³** (g = 10 m/s²)
- **w** = m_W / m_d = 313,17 / 1887,9 = **0,166 = 16,6 %**
- **S_r** = V_W / (V_W + V_L) = 313,17 / 566,93 = **0,55**

*Herkunft:* 📘 berechnet · Karten 5.7, 5.14–5.16, 5.22

### Frage 22 – Wichte aus Volumenanteilen

*Quelle: Einzelaufgabe (e, Jahr unbekannt)*

**Frage:** Berechnen Sie die Wichte γ eines Bodens, von dem Ihnen folgende Werte bekannt sind: Kornvolumen V_K = 628,32 cm³ (Korndichte ρ_s = 2,65 g/cm³), Luftvolumen V_L = 314,16 cm³, Wasservolumen V_W = 235,62 cm³

**Antwort:**
- m = 628,32 · 2,65 + 235,62 = 1665,05 + 235,62 = **1900,67 g**
- V = 628,32 + 314,16 + 235,62 = **1178,10 cm³**
- ρ = 1900,67 / 1178,10 = **1,613 g/cm³** → **γ ≈ 16,1 kN/m³**

*Herkunft:* 📘 berechnet · Karte 5.22

### Frage 23 – Konsistenz eines Lehmbodens

*Quelle: Einzelaufgabe (Aufgabe 1 c, Jahr unbekannt)*

**Frage:** Für einen Lehmboden wurden im Labor folgende Wassergehalte ermittelt: w_L = 0,45; w_P = 0,22; w = 0,3. Welche Konsistenz weist der Boden auf?

**Antwort:**
- I_P = 0,45 − 0,22 = **0,23**
- I_C = (0,45 − 0,30) / 0,23 = **0,65**
- 0,5 ≤ I_C < 0,75 → **weich**

*Herkunft:* 📘 berechnet · Karte 5.11 (Grenzen mit Skript-Abb. 5.3.3 abgleichen)

### Frage 24 – Trockenwichte bei lockerster und dichtester Lagerung, Lagerungsdichte

*Quelle: Einzelaufgabe (Aufgabe 1 d, Jahr unbekannt)*

**Frage:** Für eine ungestörte Bodenprobe mit einem Volumen von 330 cm³ wurde eine Trockenmasse von m_d = 560,6 g und eine Kornwichte γ_s = 26,5 kN/m³ bestimmt. Bei dichtester Lagerung hat der Boden einen Porenanteil von n = 0,30, bei lockerster Lagerung beträgt die Porenzahl e = 0,67. Wie groß ist die Trockenwichte γ_d bei lockerster und dichtester Lagerung und wie groß ist die Lagerungsdichte?

**Antwort:**
- natürlich: ρ_d = 560,6 / 330 = 1,699 g/cm³ → γ_d = 16,99 kN/m³
  → n = 1 − 16,99 / 26,5 = **0,359**
- **lockerste Lagerung**: max n = e / (1 + e) = 0,67 / 1,67 = **0,401**
  → **γ_d,min** = (1 − 0,401) · 26,5 = **15,87 kN/m³**
- **dichteste Lagerung**: min n = 0,30
  → **γ_d,max** = (1 − 0,30) · 26,5 = **18,55 kN/m³**
- **D** = (0,401 − 0,359) / (0,401 − 0,30) = **0,42** → **mitteldicht** (üblich: 0,3–0,5; mit Skript-Abb. 5.4.8 abgleichen)

*Herkunft:* 📘 berechnet · Karten 5.15, 5.17, 5.22

### Frage 25 – Lagerungsdichte aus Entnahmestutzen

*Quelle: Einzelaufgabe (Aufgabe 1 b, Jahr unbekannt)*

**Frage:** Mit einem Entnahmestutzen (V = 765,8 cm³) wurde eine Bodenprobe mit der Trockenmasse m_d = 1285,3 g entnommen. An einer Teilprobe (m_d = 805,9 g) wurde sowohl die lockerste (V = 538,7 cm³) als auch die dichteste (V = 441,9 cm³) Lagerung bestimmt. Die Korndichte beträgt ρ_s = 2,65 g/cm³. Berechnen und benennen Sie die Lagerungsdichte!

**Antwort:**
- natürlich: ρ_d = 1285,3 / 765,8 = 1,678 g/cm³ → n = 1 − 1,678 / 2,65 = **0,367**
- lockerste: min ρ_d = 805,9 / 538,7 = 1,496 g/cm³ → max n = **0,435**
- dichteste: max ρ_d = 805,9 / 441,9 = 1,824 g/cm³ → min n = **0,312**
- **D** = (0,435 − 0,367) / (0,435 − 0,312) = **0,56** → **dicht** (üblich: D > 0,5; mit Skript-Abb. 5.4.8 abgleichen)

*Herkunft:* 📘 berechnet · Karten 5.17, 5.18

### Frage 26 – Kontaminierter Boden (WS 2012/13)

*Quelle: WS 2012/13 A1 c*

**Frage:** Ein kontaminierter Boden soll zu 62 % aus Feststoff (ρ_s = 2,66 g/cm³), zu 28 % aus Öl (ρ_Öl = 1,21 g/cm³) und ansonsten aus Luft bestehen. Berechnen Sie Porenanteil, Porenzahl, den Ölsättigungsgrad des kontaminierten Bodens, sowie die Wichte des trockenen und des kontaminierten Bodens. Wie groß ist die Wichte des gesättigten Bodens, wenn anstelle der Luftporen Wasser im Boden wäre?

**Antwort:** (Anteile als Volumenanteile, Luft = 10 %)
- **n** = 1 − 0,62 = **0,38**
- **e** = 0,38 / 0,62 = **0,61**
- **Ölsättigungsgrad** = V_Öl / V_Poren = 0,28 / 0,38 = **0,74**
- **γ_d** = 0,62 · 26,6 = **16,5 kN/m³**
- **γ kontaminiert** = 16,49 + 0,28 · 12,1 = **19,9 kN/m³**
- **γ gesättigt** (Luft → Wasser): 19,88 + 0,10 · 10 = **20,9 kN/m³**

*Herkunft:* 📘 berechnet (Annahme: Volumenprozent, g = 10 m/s²) · Karten 5.15, 5.16, 5.22

### Frage 27 – Kontaminierter Boden (SS 2014)

*Quelle: SS 2014 A1 c*

**Frage:** Ein kontaminierter Boden soll zu 55 % aus Feststoff (ρ_s = 2,67 g/cm³), zu 26 % aus Öl (ρ_Öl = 1,19 g/cm³) und ansonsten aus Luft bestehen. Berechnen Sie Porenanteil, Porenzahl, den Ölsättigungsgrad des kontaminierten Bodens, sowie die Wichte des trockenen und des kontaminierten Bodens. Wie groß ist die Wichte des gesättigten Bodens, wenn anstelle der Luftporen Wasser im Boden wäre?

**Antwort:** (Luft = 19 %)
- **n** = **0,45**; **e** = 0,45 / 0,55 = **0,82**
- **Ölsättigungsgrad** = 0,26 / 0,45 = **0,58**
- **γ_d** = 0,55 · 26,7 = **14,7 kN/m³**
- **γ kontaminiert** = 14,69 + 0,26 · 11,9 = **17,8 kN/m³**
- **γ gesättigt** = 17,78 + 0,19 · 10 = **19,7 kN/m³**

*Herkunft:* 📘 berechnet · Karten 5.15, 5.16, 5.22

### Frage 28 – Auftrieb einer Hohlkugel

*Quelle: Einzelaufgabe (d, Jahr unbekannt)*

**Frage:** Wie groß ist die auf eine Kugel mit dem Außenradius r_a = 1 m einwirkende Auftriebskraft, wenn sie sich vollständig unterhalb des Wasserspiegels befindet? Ab welcher Schalenstärke ist die Kugel mit dem Außenradius r_a = 1 m einzig aufgrund ihres Eigengewichtes auftriebssicher (η_a = 1,0), falls das Schalenmaterial eine Dichte ρ = 7,85 g/cm³ aufweist?

**Antwort:**
- **Auftrieb** = verdrängtes Wasservolumen · γ_w
  → V = 4/3 · π · 1³ = 4,19 m³ → **A = 4,19 · 10 = 41,9 kN** (mit g = 9,81: 41,1 kN)
- **Auftriebssicherheit** mit η = 1,0: Eigengewicht G ≥ A
  → 78,5 · 4/3 · π · (r_a³ − r_i³) ≥ 10 · 4/3 · π · r_a³
  → r_a³ − r_i³ = r_a³ / 7,85 → r_i³ = 1 − 0,1274 = 0,8726 → r_i = 0,9556 m
  → **Schalenstärke t ≥ 1,0 − 0,9556 = 0,044 m ≈ 4,4 cm**

*Herkunft:* 📘 berechnet

---

## E – Zusammendrückbarkeit und Setzungen

### Frage 29 – Steifemodul und zeitlicher Setzungsverlauf

*Quelle: WS 2012/13 A1 b; SS 2014 A1 b*

**Frage:** Welcher Bodenkennwert beschreibt die Zusammendrückbarkeit eines Bodens und wie wird er im Labor bestimmt? Von welcher Eigenschaft bzw. welcher bodenmechanischen Kenngröße des Bodens hängt der zeitliche Verlauf der Setzungen ab und mit welchem Begriff wird dieses zeitabhängige Setzungsverhalten von Böden beschrieben?

**Antwort:**
- Kennwert: **Steifemodul Eₛ**
- Bestimmung im **Kompressionsversuch (Oedometerversuch)**:
  → Probe im **starren Ring** (behinderte Seitendehnung), Filtersteine oben und unten
  → stufenweise belasten, jeweils Abklingen der Setzung abwarten
  → **Druck-Setzungslinie** (s' = s / hₐ über σ) → Eₛ = Δσ / Δs' (Sekantenmodul)
- zeitlicher Verlauf hängt von der **Wasserdurchlässigkeit k** ab
- Begriff: **Konsolidierung** (Primärsetzung), danach ggf. **Kriechen** (Sekundärsetzung)

*Herkunft:* 📘 Skript Kap. 6 · Karten 6.5, 6.7–6.10

### Frage 30 – Setzung bei anderer Gründungstiefe

*Quelle: SS 2010 A2 d (Starres Einzelfundament 4,00 x 2,00 x 1,50 m, bündig mit GOK, V = 1,60 MN; Baugrund geschichtet: bis 3 m Eₛ = 15 MN/m², 3–5 m Eₛ = 8 MN/m², 5–8 m Eₛ = 30 MN/m², darunter Fels)*

**Frage:** Wie würde sich die Setzung qualitativ verändern, wenn für das unter a) berechnete Fundament - bei gleicher Auflast - eine größere bzw. kleinere Gründungstiefe gewählt würde?

**Antwort:**
- **größere Gründungstiefe** → **kleinere Setzung**
  → größere **Aushubentlastung**: setzungswirksame Spannung σ_z,0 = σ − γ · d wird kleiner
  → die zusammendrückbare Schicht bis zum Fels (8 m) wird dünner
  → Achtung hier: rückt die Sohle näher an die weiche Schicht (3–5 m, Eₛ = 8 MN/m²), wirken dort höhere Zusatzspannungen; insgesamt überwiegt aber meist die Entlastung, und wird die weiche Schicht durchgründet, sinkt die Setzung deutlich
- **kleinere Gründungstiefe** → **größere Setzung** (weniger Entlastung, dickere zusammendrückbare Schicht)

*Herkunft:* 📘 Skript Teil 2 Kap. 3.4 (setzungswirksame Spannung, Vorbelastung)

### Frage 31 – Maßnahmen zur Verringerung von Setzungen

*Quelle: SS 2010 A2 e*

**Frage:** Welche Maßnahmen können zur Verringung von Fundamentensetzungen ganz allgemein ergriffen werden?

**Antwort:**
- **Sohlspannung verringern**: Fundamentfläche vergrößern, Lasten reduzieren (leichtere Bauweise)
- **tiefer gründen**: Aushubentlastung nutzen, weiche Schichten durchgründen
- **Boden verbessern**: Bodenaustausch, Verdichtung, Vorbelastung bzw. Überschüttung (vorwegnehmen der Konsolidierung)
- **Tiefgründung**: Pfähle bis in tragfähige Schichten
- **Setzungsunterschiede** begrenzen: steife Gründungsplatte, Bauwerksfugen
- Grundwasserabsenkung unter dem Bauwerk vermeiden

*Herkunft:* 📘 ergänzt

### Frage 32 – Setzungsdifferenz zum Nachbarfundament

*Quelle: SS 2010 A2 b und c (gekürzt: Theorie-Kern ohne die große Setzungsberechnung)*

**Frage:** In einem Achsabstand (d.h. von Fundamentmitte) von 5,00 m steht ein weiteres Fundament für das eine Setzung von 1,0 cm berechnet wurde. Ist die daraus resultierende Setzungsdifferenz zwischen den beiden Fundamenten unbedenklich zur Vermeidung jeglicher Risse in einem auf den beiden Fundamenten aufstehenden Bauwerk? Bei welcher Belastung des unter a) berechneten Fundaments würde sich eine unbedenkliche Setzungsdifferenz zum Nachbarfundament zur Vermeidung jeglicher Risse ergeben?

**Antwort:**
- zur Vermeidung jeglicher Risse: Winkelverdrehung **≤ 1/500**
  → zulässige Setzungsdifferenz: Δs = 5,00 m / 500 = **1,0 cm**
  → das Fundament aus a) darf sich also höchstens **1,0 + 1,0 = 2,0 cm** setzen
- Belastung für s = 2,0 cm: Setzung ist (bei gleicher Setzungseinflusstiefe) näherungsweise **proportional** zur setzungswirksamen Spannung
  → zul. σ_z,0 = vorh. σ_z,0 · 2,0 cm / s(a), daraus die zulässige Last V (Fundamenteigengewicht abziehen)

*Herkunft:* 📘 Skript Teil 2 Kap. 3.4.1 (1/500) · ⚠️ Zahlenwert hängt von der weggelassenen Rechnung a) ab

### Frage 33 – Direkte und indirekte Setzungsberechnung, Superposition, Grenztiefe

*Quelle: WS 2012/13 A1 a; SS 2014 A1 a*

**Frage:** Worin unterscheiden sich das direkte und das indirekte Verfahren zur Ermittlung der Setzungen? Was bedeutet bei Setzungsberechnungen die Gültigkeit des Superpositionsprinzips? In welchen Fällen wird bei der Setzungsberechnung die Bestimmung der Grenztiefe erforderlich und wie ist sie definiert?

**Antwort:**
- **indirekt (mittelbar)**: erst die **Spannungen σ_z im Boden** berechnen (Nomogramme, Einflusswerte i), dann die Stauchungen über die Tiefe integrieren
  → s = σ_z,0 · d_s · (i₀ + 4 · i₁ + i₂) / (6 · Eₛ) (Kepler'sche Fassformel)
- **direkt (unmittelbar)**: Setzung direkt mit **Setzungsbeiwerten f** aus Nomogrammen
  → s = σ_z,0 · b · f / Eₛ, kein Spannungsverlauf nötig, schneller
- **Superposition**: Spannungen und Setzungen aus **Teilflächen** oder **mehreren Lasten** dürfen **addiert bzw. subtrahiert** werden
  → so lassen sich Punkte innerhalb und außerhalb der Lastfläche, zusammengesetzte Flächen und Nachbarfundamente erfassen
- **Grenztiefe (Setzungseinflusstiefe t_s)**: nötig, wenn der Boden mit der Tiefe **gleichbleibend zusammendrückbar** ist (keine wenig zusammendrückbare Schicht wie Fels darunter)
  → Definition: Tiefe, in der die **setzungswirksame Zusatzspannung σ_z = 20 % der Überlagerungsspannung σ_ü** ist (0,2 · σ_ü = σ_z)
  → liegt eine wenig zusammendrückbare Schicht höher, darf deren **Oberkante** als Grenztiefe genommen werden

*Herkunft:* ✏️ Antwort aus „Theorie-Fragen“ („Grenztiefe d_s = Tiefe, bis zu der die Setzungsberechnung geführt wird“) korrekt, aber ohne Definition → 20-%-Kriterium ergänzt · Skript Teil 2 Kap. 3.4.4–3.4.7 · Karten 8.6–8.8

### Frage 34 – Tiefe der Spannungsänderungen bei gleichbleibender Zusammendrückbarkeit

*Quelle: Einzelaufgabe (d, Jahr unbekannt)*

**Frage:** Bis in welche Tiefe sind die Spannungsänderungen im Boden infolge einer Fundamentlast bei der Berechnung der Setzungen zu berücksichtigen, wenn der Boden eine mit der Tiefe nahezu gleichbleibende Zusammendrückbarkeit aufweist?

**Antwort:**
- bis zur **Setzungseinflusstiefe (Grenztiefe) t_s**
  → dort ist die setzungswirksame Spannung **σ_z = 0,2 · σ_ü** (20 % der Überlagerungsspannung aus Eigengewicht)
- t_s wird ab der **Gründungssohle** gemessen, σ_ü ab **Geländeoberkante**
- Ermittlung durch Probieren (auf 0,5 m genau); Startwert bei Einzelfundamenten 2 · b bis 3 · b
- liegen darunter noch stark zusammendrückbare Schichten, gilt das 20-%-Kriterium **nicht**

*Herkunft:* 📘 Skript Teil 2 Kap. 3.4.4

### Frage 35 – Setzung eines starren Fundaments mit der Steinbrenner-Tafel

*Quelle: Einzelaufgabe (Jahr unbekannt)*

**Frage:** Wie kann die Setzung eines mittig belasteten, starren Fundaments berechnet werden, wenn nur ein Diagramm zur Berechnung der Spannungen unter dem Eckpunkt einer schlaffen Rechtecklast (Steinbrenner-Tafel) zur Verfügung steht?

**Antwort:**
- unter einem starren Fundament ist die Setzung **konstant**; sie ist gleich der Setzung der schlaffen Last im **kennzeichnenden Punkt**
  → kennzeichnender Punkt beim Rechteck: **x_k = 0,37 · a, y_k = 0,37 · b** (von der Mitte aus)
- Lastfläche mit dem **Superpositionsprinzip** in **4 Teilflächen** zerlegen, die alle eine **Ecke im kennzeichnenden Punkt** haben
  → Teilflächen: 0,87a × 0,87b, 0,13a × 0,87b, 0,87a × 0,13b, 0,13a × 0,13b
- für jede Teilfläche σ_z bzw. i₁ mit der Steinbrenner-Tafel ablesen und **addieren**
- damit Setzung berechnen (z. B. Kepler'sche Fassformel bis zur Grenztiefe)

*Herkunft:* 📘 Skript Teil 1 Kap. 8 · Karten 8.4–8.6

### Frage 36 – Kompressionsversuch: Steifemoduli für Ent- und Wiederbelastung

*Quelle: Einzelaufgabe (Aufgabe 3, 20 Punkte, Jahr unbekannt)*

**Frage:** An einer bindigen Bodenprobe mit dem Durchmesser d = 5,97 cm und der Höhe h = 2,1 cm wurde ein Kompressionsversuch durchgeführt. Die Messergebnisse sind im untenstehenden Diagramm aufgetragen. Zeichnen Sie das Spannungs-Dehnungs-Diagramm (σ - s' -Diagramm)! Ermitteln Sie die Steifemoduli für die Entlastung und die Wiederbelastung für den Spannungsbereich 100 kN/m² ≤ σ ≤ 350 kN/m²!

Messwerte (P in kN / s in mm): 0,0/1,7 · 0,14/2,1 · 0,28/2,4 · 0,56/2,7 · 0,98/2,9 · 1,40/3,05 · Entlastung: 0,98/2,95 · 0,56/2,85 · 0,28/2,65 · 0,14/2,4 · 0,0/2,1 · Wiederbelastung: 0,14/2,4 · 0,28/2,7 · 0,56/2,95 · 0,98/3,05 · 1,40/3,15 · 2,10/3,3

**Antwort:**
- Fläche A = π · 5,97² / 4 = 27,99 cm² = 0,002799 m²
  → σ = P / A: 0,14 kN → 50, 0,28 → **100**, 0,56 → 200, 0,98 → **350**, 1,40 → 500, 2,10 → 750 kN/m²
- **Diagramm**: s' = (s − 1,7 mm) / 21 mm über σ auftragen (Nullablesung 1,7 mm), Erstbelastung, Entlastung und Wiederbelastung mit Richtungspfeilen
- **Entlastung** (350 → 100 kN/m²): Δs = 2,95 − 2,65 = 0,30 mm → Δs' = 0,30 / 21 = 0,01429
  → **Eₛ,Ent = 250 / 0,01429 ≈ 17 500 kN/m² = 17,5 MN/m²**
- **Wiederbelastung** (100 → 350 kN/m²): Δs = 3,05 − 2,70 = 0,35 mm → Δs' = 0,01667
  → **Eₛ,Wieder = 250 / 0,01667 = 15 000 kN/m² = 15,0 MN/m²**

*Herkunft:* 📘 berechnet · Karte 6.9

### Frage 37 – Plattendruckversuch: erforderliche Verformungsmoduln für D_Pr = 98 %

*Quelle: SS 2010 A1 c*

**Frage:** Bei einer Straßenbaumaßnahme wird für den Straßenunterbau eine Verdichtung von D_Pr = 98 % verlangt. Zum Einsatz kommt ein eingestufter Sand. Welche Verformungsmodule der Erst- und der Zweitbelastung muss ein Plattendruckversuch mindestens aufweisen, wenn die obige Forderung erfüllt werden soll?

**Antwort:** („eingestufter“ ist vermutlich ein Tippfehler für **eng gestufter Sand, SE**)
- Nachweis nach ZTVE-StB über **zwei Kriterien**: Eᵥ₂ ≥ Mindestwert **und** Eᵥ₂ / Eᵥ₁ ≤ Höchstwert
- SE, D_Pr ≥ 98 %: **Eᵥ₂ ≥ 70 MN/m²** und **Eᵥ₂ / Eᵥ₁ ≤ 2,5**
  → **Eᵥ₁ ≥ 70 / 2,5 = 28 MN/m²**
- Ausnahme: ist Eᵥ₁ ≥ 0,6 · 70 = 42 MN/m², sind auch höhere Verhältnisse Eᵥ₂ / Eᵥ₁ zulässig
- zum Versuch: **Feldversuch** mit Lastplatte (meist Ø 300 mm), Erst- und Zweitbelastung, Eᵥ = 1,5 · r · Δσ₀ / Δs im Bereich 0,3–0,7 · σₘₐₓ

*Herkunft:* ✏️ Antwort aus „Theorie-Fragen“ zum Plattendruckversuch („direkter Versuch, auf Baustelle, Ermittlung der Setzung, Tragfähigkeit bzw. Verdichtung“) → korrigiert: es ist ein **Feldversuch**, ermittelt wird der **Verformungsmodul Eᵥ**, daraus Verdichtung und Tragfähigkeit · ⚠️ Tabellenwerte (70 MN/m², 2,5) mit den ZTVE-Tabellen im Skript (Kap. 6.4.2, Tab. A und B) abgleichen · Karten 6.11–6.14

---

## F – Scherfestigkeit

### Frage 38 – Scheinbare Kohäsion

*Quelle: Einzelaufgabe (Aufgabe 2 a, Jahr unbekannt)*

**Frage:** In welchen Böden kann eine sog. „scheinbare Kohäsion“ auftreten und in welchen Fällen kann sie auch dort verloren gehen?

**Antwort:**
- in **feuchten nichtbindigen Böden** (z. B. feuchter Sand)
  → Haftkräfte durch Feuchtigkeit (**Adhäsion**, Kapillarkräfte) kleben die Körner zusammen
  → Grabenwand bleibt eine Zeit lang stehen
- geht verloren, wenn der Boden
  → **austrocknet**
  → **unter Wasser** gesetzt wird (vollständig gesättigt)

*Herkunft:* 📘 Skript Kap. 7.3 · Karte 7.5

### Frage 39 – Direkter Scherversuch: Scherparameter mit Diagramm

*Quelle: Einzelaufgabe (Jahr unbekannt)*

**Frage:** Erläutern Sie anhand eines Diagramms, wie mit Hilfe von direkten Scherversuchen die Scherparameter eines Bodens festgelegt werden!

**Antwort:**
- mind. **3 Versuche** mit unterschiedlichen Normalspannungen (üblich **100, 200, 300 kN/m²**), gleiche Schergeschwindigkeit
- je Versuch die **maximale Scherspannung τ_f** ablesen (bzw. Restscherfestigkeit τ_r)
- **Diagramm**: τ_f über σ' auftragen, Punkte durch eine **Ausgleichsgerade** (Schergerade) verbinden
  → **Neigung** = Reibungswinkel **φ'**
  → **Schnittpunkt mit der τ-Achse** = Kohäsion **c'**
- CD- oder CU-Versuch → φ', c'; UU-Versuch → φᵤ, cᵤ

*Herkunft:* ✏️ Antwort aus „Theorie-Fragen“ („3 Durchgänge mit unterschiedlichen Normalspannungen; Parameter: Kohäsion, Reibungswinkel, Scherfestigkeit“) korrekt, aber ohne Diagramm-Auswertung → ergänzt; Hinweis: die **Scherfestigkeit** ist kein dritter Parameter, sondern das Ergebnis τ = c' + σ' · tan φ' · Karten 7.11, 7.14

### Frage 40 – Triaxialversuch: Scherparameter mit Diagramm, Bruchgesetz

*Quelle: WS 2012/13 A1 e; SS 2014 A1 e*

**Frage:** Erläutern Sie anhand eines Diagramms, wie mit Hilfe von dreiaxialen Druckversuchen die Scherparameter φ und c festgelegt werden! Welches Bruchgesetz wird hierzu am häufigsten herangezogen?

**Antwort:**
- mind. **3 Versuche** mit unterschiedlichen **Zelldrücken σ₃**, jeweils σ₁ bis zum **Bruch** steigern
- jedes Wertepaar σ₁ / σ₃ im Bruch = ein **Mohrscher Spannungskreis** (Mittelpunkt (σ₁ + σ₃)/2, Radius (σ₁ − σ₃)/2)
- **Diagramm**: die drei Kreise ins τ-σ-Diagramm, gemeinsame **Tangente** = Bruchgerade
  → Neigung = **φ**, Achsenabschnitt = **c**
- Bruchgesetz: **Mohr-Coulomb**: τ = c' + σ' · tan φ'

*Herkunft:* 📘 Skript Kap. 7.4, 7.5.2 · Karten 7.8, 7.16

### Frage 41 – Einaxialer Druckversuch

*Quelle: SS 2010 A1 d*

**Frage:** Erläutern Sie stichpunktartig die Durchführung eines einaxialen Druckversuches. Wurde bei der vertikalen Bruchspannung von σ = 120 kN/m² ein Bruchflächenwinkel von 70° festgestellt. Welche Scherparameter des Bodens können aus diesem Versuchsergebnis abgeleitet werden? Handelt es sich um einen bindigen oder nicht bindigen Boden?

**Antwort:**
- **Durchführung**:
  → zylindrische Probe **ohne seitliche Stützung** (σ₃ = 0), Höhe ca. 2 × Durchmesser
  → axial mit konstanter Vorschubgeschwindigkeit belasten bis zum **Bruch**
  → Kraft und Stauchung messen → **einaxiale Druckfestigkeit q_u**, Bruchflächenwinkel messen
- **Reibungswinkel**: α = 45° + φ / 2 → **φ = 2 · (70° − 45°) = 50°**
- **Kohäsion** (Mohrscher Kreis mit σ₃ = 0 berührt die Bruchgerade):
  → σ₁ = 2 · c · tan(45° + φ/2) → c = 120 / (2 · tan 70°) ≈ **21,8 kN/m²**
- **bindiger Boden**: c > 0
  → ein nichtbindiger Boden (c = 0) könnte ohne Seitendruck gar nicht stehen
- (φ = 50° ist für einen bindigen Boden unrealistisch hoch; ein wassergesättigter Ton würde unter 45° brechen, φᵤ = 0)

*Herkunft:* ✏️ aus „Theorie-Fragen“ („c = 0 → nichtbindig, c ≠ 0 → bindig“) übernommen, mit Einschränkung: auch feuchter Sand kann scheinbare Kohäsion haben · Rechnung 📘 · ⚠️ einaxialer Druckversuch nur kurz im Skript erwähnt · Karte 7.8

### Frage 42 – Triaxialversuch: φ' und c' aus einem Versuch mit Bruchwinkel

*Quelle: Einzelaufgabe (Aufgabe 4, 10 Punkte, Jahr unbekannt)*

**Frage:** An einer zylindrischen Bodenprobe wurde ein Triaxialversuch durchgeführt. Bei Erreichen einer vertikalen Auflastspannung von σ_v = 80 kN/m² versagte die Probe unter einem Bruchwinkel von α = 55°. Der Seitendruck betrug konstant σ_h = 20 kN/m². Ermitteln Sie die Scherparameter φ' und c'!

**Antwort:**
- **φ'**: α = 45° + φ'/2 → **φ' = 2 · (55° − 45°) = 20°**
- **c'** aus der Bruchbedingung in Hauptspannungen: σ₁ = σ₃ · tan²(45° + φ'/2) + 2 · c' · tan(45° + φ'/2)
  → tan 55° = 1,428; tan² 55° = 2,040
  → 80 = 20 · 2,040 + 2 · c' · 1,428 → **c' ≈ 13,7 kN/m²**
- grafisch: Kreis mit σ₃ = 20 und σ₁ = 80 zeichnen, Gerade mit Neigung 20° tangential anlegen, c' an der τ-Achse ablesen

*Herkunft:* 📘 berechnet (Formel aus Mohr-Coulomb hergeleitet, steht so nicht auf den Karten) · Karten 7.4, 7.8

---

## G – Gründungen (Teil 2)

### Frage 43 – Zulässige Ausmitte beim Streifenfundament

*Quelle: Einzelaufgabe (c, Jahr unbekannt) · **an das aktuelle Skript angepasst***
*Original mit drei Fällen: c1) ständige Lasten, c2) ständige Lasten und regelmäßig auftretende Verkehrslasten, c3) ständige Lasten und alle Verkehrslasten. Das aktuelle Skript unterscheidet nur noch ständige und ständige + veränderliche Einwirkungen.*

**Frage:** Mit welcher maximalen Ausmitte darf die Lastresultierende die Sohlfläche eines Streifenfundaments schneiden, wenn ... c1) ... sie sich aus ständigen Einwirkungen ergibt? c2) ... sie sich aus ständigen und veränderlichen Einwirkungen ergibt?

**Antwort:** (charakteristische Einwirkungen, Nachweis der Gebrauchstauglichkeit)
- **c1) ständige Einwirkungen**: **keine klaffende Sohlfuge**
  → Resultierende innerhalb der **1. Kernweite** → **e_max ≤ b/6**
- **c2) ständige + veränderliche Einwirkungen**: Sohlfläche muss **mindestens bis zum Schwerpunkt** überdrückt bleiben (klaffende Fuge höchstens bis zur Mitte)
  → Resultierende innerhalb der **2. Kernweite** → **e_max ≤ b/3**
- beim Rechteckfundament mit zweiachsiger Ausmitte: 1. Kernweite = **Raute**, 2. Kernweite = **Ellipse** (siehe Fragen 44–47)

*Herkunft:* 📘 Skript Teil 2 Kap. 3.2

### Frage 44 – Zweiachsige Ausmitte (WS 2011/12)

*Quelle: WS 2011/12 A1 d*

**Frage:** Ein Fundament mit den Kantenlängen a = 4,0 m und b = 3,0 m wird durch eine Vertikallast von 1000 kN (einschließlich Fundamenteigengewicht und Bodenauflast) belastet. In Richtung der längeren Fundamentseite weist die Vertikallast eine Ausmitte von e_a = 0,4 m auf. Wie groß darf die Lastausmitte e_b in Richtung der kürzeren Fundamentseite werden (zweiachsige Ausmitte), wenn es sich bei der Vertikallast um eine ständige Last handelt und wie groß, wenn es sich um die Gesamtlast handelt?

**Antwort:** (die Lastgröße spielt keine Rolle)
- e_a / a = 0,4 / 4,0 = 0,10
- **ständige Last** → 1. Kernweite (Raute): e_a/a + e_b/b ≤ 1/6
  → e_b ≤ 3,0 · (1/6 − 0,10) = **0,20 m**
- **Gesamtlast** → 2. Kernweite (Ellipse): (e_a/a)² + (e_b/b)² ≤ 1/9
  → e_b ≤ 3,0 · √(1/9 − 0,01) = **0,95 m**

*Herkunft:* 📘 Skript Teil 2 Kap. 3.2

### Frage 45 – Zweiachsige Ausmitte (Geo1-Klausur)

*Quelle: Geo1-Klausur A1 d*

**Frage:** Ein Fundament mit den Kantenlängen a = 3,0 m und b = 2,0 m wird durch eine Vertikallast von 1000 kN (einschließlich Fundamenteigengewicht und Bodenauflast) belastet. In Richtung der längeren Fundamentseite weist die Vertikallast eine Ausmitte von e_a = 0,35 m auf. Wie groß darf die Lastausmitte e_b in Richtung der kürzeren Fundamentseite werden (zweiachsige Ausmitte), wenn es sich bei der Vertikallast um eine ständige Last handelt und wie groß, wenn es sich um die Gesamtlast handelt?

**Antwort:**
- e_a / a = 0,35 / 3,0 = 0,117
- **ständig**: e_b ≤ 2,0 · (1/6 − 0,117) = **0,10 m**
- **Gesamtlast**: e_b ≤ 2,0 · √(1/9 − 0,0136) = **0,62 m**

*Herkunft:* 📘 Skript Teil 2 Kap. 3.2

### Frage 46 – Zweiachsige Ausmitte (WS 2012/13)

*Quelle: WS 2012/13 A1 d*

**Frage:** Ein Einzelfundament mit den Kantenlängen a = 3,5 m und b = 2,0 m wird durch eine Vertikallast von 1400 kN (einschließlich Fundamenteigengewicht und Bodenauflast) belastet. In Richtung der kürzeren Fundamentseite weist die Vertikallast eine Ausmitte von e_b = 0,25 m auf. Wie groß darf die Lastausmitte e_a in Richtung der längeren Fundamentseite werden (zweiachsige Ausmitte), wenn es sich bei der Vertikallast um eine ständige Last handelt und wie groß, wenn es sich um die Gesamtlast handelt?

**Antwort:**
- e_b / b = 0,25 / 2,0 = 0,125
- **ständig**: e_a ≤ 3,5 · (1/6 − 0,125) = **0,15 m**
- **Gesamtlast**: e_a ≤ 3,5 · √(1/9 − 0,0156) = **1,08 m**

*Herkunft:* 📘 Skript Teil 2 Kap. 3.2 (im Scan sind die Indizes handschriftlich korrigiert; hier gilt: e_b gegeben, e_a gesucht)

### Frage 47 – Zweiachsige Ausmitte (SS 2014)

*Quelle: SS 2014 A1 d*

**Frage:** Ein Einzelfundament mit den Kantenlängen b_L = 3,0 m und b_B = 2,0 m wird durch eine Vertikallast von 1000 kN (einschließlich Fundamenteigengewicht und Bodenauflast) belastet. In Richtung der kürzeren Fundamentseite weist die Vertikallast eine Ausmitte von e_a = 0,10 m auf. Wie groß darf die Lastausmitte e_b in Richtung der längeren Fundamentseite werden (zweiachsige Ausmitte), wenn es sich bei der Vertikallast um eine ständige Last handelt und wie groß, wenn es sich um die Gesamtlast handelt?

**Antwort:**
- Ausmitte in Richtung der kurzen Seite: 0,10 / 2,0 = 0,05
- **ständig**: Ausmitte in Richtung der langen Seite ≤ 3,0 · (1/6 − 0,05) = **0,35 m**
- **Gesamtlast**: ≤ 3,0 · √(1/9 − 0,0025) = **0,99 m**

*Herkunft:* 📘 Skript Teil 2 Kap. 3.2 (Achtung: hier ist e_a die Ausmitte in Richtung der **kürzeren** Seite)

### Frage 48 – Sohlwiderstand (früher: zulässige Bodenpressungen) und Fundamentbreite

*Quelle: WS 2011/12 A1 c; Geo1-Klausur A1 c · Hinweis: „zulässige Bodenpressung“ heißt im aktuellen Skript **Bemessungswert des Sohlwiderstands σ_R,d** (Regelfallverfahren); die Frage ist inhaltlich unverändert gültig*

**Frage:** Warum sind die zulässigen Bodenpressungen bei nichtbindigen Böden von der Gründungsbreite abhängig, bei bindigen Böden bis zu einer Breite von 2 m hingegen nicht? Warum nehmen die zulässigen Bodenpressungen bei nichtbindigen Böden im Falle setzungsempfindlicher Bauwerke mit zunehmender Fundamentbreite ab, während sie im Falle setzungsunempfindlicher Böden [gemeint: Bauwerke] mit der Fundamentbreite zunehmen?

**Antwort:**
- **nichtbindig**: Tragfähigkeit vor allem aus **Reibung**
  → im Grundbruch wirkt das **Breitenglied** (γ₂ · b' · N_b): je breiter, desto größer der Bruchwiderstand → breitenabhängig
- **bindig**: Tragfähigkeit vor allem aus **Kohäsion** (Anfangszustand φᵤ ≈ 0 → N_b = 0)
  → Kohäsionsglied hängt nicht von der Breite ab
  → Tabellenwerte beruhen auf **Setzungsberechnungen**; bis 2 m sind die Setzungen (2–4 cm) unkritisch → konstant
  → erst ab 2 m Abminderung um 10 % je Meter (größere Setzungen)
- **setzungsunempfindlich** (Tabelle A 6.1): Werte aus **Grundbruchberechnungen** → mit der Breite **zunehmend** (Breitenglied)
- **setzungsempfindlich** (Tabelle A 6.2): Werte aus **Setzungsbegrenzung** (ca. 1–2 cm)
  → bei gleicher Sohlpressung reicht der Spannungseinfluss breiterer Fundamente **tiefer** → größere Setzung
  → damit die Setzung begrenzt bleibt, muss die Pressung mit der Breite **abnehmen**

*Herkunft:* 📘 Skript Teil 2 Kap. 4 und 7

### Frage 49 – Gleitsicherheit und Erdwiderstand

*Quelle: Einzelaufgabe (Aufgabe 1 b, 25 Punkte, Jahr unbekannt) · **an das aktuelle Skript angepasst***
*Original: „Warum darf beim Nachweis der Gleitsicherheit ein evtl. vorhandener Erdwiderstand höchstens zur Hälfte seines Maximalwertes angesetzt werden?“ Die „Hälfte“ stammt aus einer älteren Norm; im aktuellen Skript ist es ein Drittel.*

**Frage:** Warum darf beim Nachweis der Gleitsicherheit ein evtl. vorhandener Erdwiderstand ohne gesonderten Verschiebungsnachweis höchstens zu einem Drittel angesetzt werden? Warum sollte der Gleitsicherheitsnachweis möglichst ohne Ansatz des Erdwiderstands erfüllt sein?

**Antwort:**
- der **volle Erdwiderstand** wird erst bei **großen Verschiebungen** des Fundaments mobilisiert
  → solche Verschiebungen wären für das Bauwerk **nicht verträglich**
- ohne Nachweis der Verschiebungen gilt deshalb (mind. mitteldicht bzw. mind. steif):
  → höchstens **2/3 des Gleitwiderstands** in der Sohle **und** höchstens **1/3 des Erdwiderstands** vor der Stirnseite
  → mehr nur mit Nachweis, dass keine bauwerksunverträglichen Verschiebungen auftreten
- **möglichst ohne Erdwiderstand**, weil
  → sichergestellt sein muss, dass der Boden vor dem Fundament **dauerhaft bleibt** (spätere Aufgrabungen, Leitungsgräben → im Zweifel nicht ansetzen)
  → ohne Erdwiderstand entfällt der Nachweis der Verschiebungen in der Sohlfläche
- in Vorlesung und Klausur wird nur **ohne Erdwiderstand** gerechnet

*Herkunft:* 📘 Skript Teil 2 Kap. 3.3 und 5.1

### Frage 50 – Nachweise bei plötzlicher ausmittiger Belastung auf wassergesättigtem bindigem Boden

*Quelle: Einzelaufgabe (Aufgabe 1 c, 25 Punkte, Jahr unbekannt)*

**Frage:** Ein Fundament sei auf einem wassergesättigten, bindigen Boden gegründet. Welche Standsicherheitsnachweise sind erforderlich, wenn plötzlich eine Vertikallast das Fundament ausmittig belastet?

**Antwort:**
- „plötzlich“ + wassergesättigt bindig → **Anfangszustand (unkonsolidiert)** maßgebend
  → Scherparameter **cᵤ, φᵤ = 0**, Bemessungssituation BS-T
- **Grundbruch** im Anfangszustand (mit cᵤ, φᵤ = 0) und im Endzustand (mit c', φ')
  → wegen der Ausmitte mit **reduzierter Fläche A' = a' · b'** (a' = a − 2e_a, b' = b − 2e_b)
- **Kippen** (EQU) bzw. Lage der Sohldruckresultierenden (keine klaffende Fuge unter ständiger Last, 1. und 2. Kernweite)
- **Gleiten** nicht nötig, da keine Horizontallast
- zusätzlich Gebrauchstauglichkeit: **Setzung und Schiefstellung**

*Herkunft:* 📘 Skript Teil 2 Kap. 2–6

### Frage 51 – Grundbruchgleichung: drei Tragfähigkeitskomponenten

*Quelle: Einzelaufgabe (b, Jahr unbekannt)*

**Frage:** Benennen Sie die in der Grundbruchgleichung nach DIN 4017 aufgeführten drei additiven Tragfähigkeitskomponenten und erläutern sie, in welcher Weise die Scherfestigkeit des Bodens in der Grundbruchgleichung berücksichtigt wird.

**Antwort:**
- R_n,k = a' · b' · (γ₂ · b' · N_b + γ₁ · d · N_d + c · N_c)
  → **Breitenglied** γ₂ · b' · N_b: Eigengewicht des Bodens **unter** der Sohle (Bruchkörper)
  → **Tiefenglied** γ₁ · d · N_d: Auflast des Bodens **seitlich** über der Sohle (Einbindetiefe d)
  → **Kohäsionsglied** c · N_c: Kohäsion des Bodens
- Scherfestigkeit:
  → **Reibungswinkel φ** über die **Tragfähigkeitsbeiwerte N_b, N_d, N_c** (steigen stark mit φ, z. B. 30°: 10 / 18 / 30)
  → **Kohäsion c** direkt im Kohäsionsglied
  → bei φᵤ = 0: N_b = 0, N_d = 1, N_c = 5,14
- dazu Form-, Neigungs- (und ggf. Gelände-, Sohlneigungs-) Beiwerte

*Herkunft:* 📘 Skript Teil 2 Kap. 4

### Frage 52 – Ortbetonrammpfähle

*Quelle: Einzelaufgabe (e, Jahr unbekannt)*

**Frage:** Erläutern Sie die Herstellungsweise von Ortbetonrammpfählen und nennen Sie Vorteile gegenüber anderen Rammpfählen und gegenüber Bohrpfählen.

**Antwort:**
- **Herstellung**:
  1. Stahlrohr mit verlorener **Fußplatte** oder Betonpfropfen in den Boden **rammen** (Boden wird verdrängt)
  2. ggf. Fuß **aufweiten** (Betonpfropfen ausrammen, z. B. Franki-Pfahl)
  3. **Bewehrungskorb** einstellen, **betonieren**
  4. Rohr **ziehen** (Beton wird dabei verdichtet)
- **Vorteile gegenüber Fertigrammpfählen**: Länge an die angetroffene Tragschicht **anpassbar** (kein Kürzen oder Verlängern), keine Transport- und Rammbeanspruchung des Pfahls, **aufgeweiteter Fuß** → hohe Tragfähigkeit
- **Vorteile gegenüber Bohrpfählen**: Boden wird **verdrängt und verdichtet** statt ausgebohrt → höhere Mantelreibung und Spitzendruck; **kein Aushub** zu entsorgen; keine Auflockerung; schneller

*Herkunft:* 📘 ergänzt · ⚠️ Pfähle kommen im Skript nur am Rand vor (Pfahlgründung mit Mantelreibung und Spitzendruck, kombinierte Pfahl-Plattengründung, Erkundungstiefe, Probebelastung, Bohrpfahlwände); die **Herstellung von Ortbetonrammpfählen** steht nicht drin

### Frage 53 – Bohrpfahl: Nachweise

*Quelle: Einzelaufgabe (c, Jahr unbekannt) · **an die aktuellen Regeln angepasst***
*Original: „… Erläutern Sie die beiden hierzu nach DIN 4014 erforderlichen Nachweise.“ DIN 4014 ist zurückgezogen; heute gelten EC 7 und DIN 1054 mit dem Teilsicherheitskonzept aus dem Skript (Teil 2 Kap. 2).*

**Frage:** Ein Bohrpfahl soll in der Lage sein, eine Last aufzunehmen und unter dieser Last keine Setzungen s ≥ s_zul erfahren. Erläutern Sie die beiden hierzu erforderlichen Nachweise. Über welche Anteile trägt der Pfahl seine Last in den Boden ab?

**Antwort:**
- **Lastabtragung**: über **Mantelreibung** an der Umfangsfläche und/oder **Spitzendruck** in der Pfahlaufstandsfläche
- **1. Nachweis der Tragfähigkeit (ULS, GEO-2)**:
  → Bemessungswert der Einwirkung ≤ Bemessungswert des Pfahlwiderstands: F_d = F_G,k · γ_G + F_Q,k · γ_Q ≤ R_d = R_k / γ_R
  → R_k = Spitzenwiderstand + Mantelwiderstand, aus **Probebelastungen** oder Erfahrungswerten
- **2. Nachweis der Gebrauchstauglichkeit (SLS)**: mit **charakteristischen** Lasten (γ = 1,0)
  → Setzung aus der **Widerstands-Setzungs-Linie** ablesen: s(F_k) ≤ s_zul

*Herkunft:* 📘 ergänzt mit dem Teilsicherheitskonzept aus Teil 2 Kap. 2 und den Pfahl-Grundbegriffen aus Teil 2 Kap. 1 · ⚠️ Pfahlnachweise selbst stehen nicht ausführlich im Skript

---

## H – Zusatzfragen aus „Theorie-Fragen“ (nicht in den Altklausuren)

### Frage 54 – Lockerböden

*Quelle: „Theorie-Fragen.pdf“, Punkt 2*

**Frage:** Wie entstehen Lockerböden, welches Gefüge haben sie, und welche Arten gibt es?

**Antwort:**
- **Entstehung**: **Verwitterung** von Festgestein (physikalisch, chemisch, biologisch), anschließend **Transport** und **Ablagerung**
- **Gefüge**:
  → **Einzelkorngefüge**: nichtbindige Böden (Sand, Kies)
  → **Wabengefüge**: Ton, im **Süßwasser** abgesetzt
  → **Flockengefüge**: Ton, im **Salzwasser** abgesetzt
- **Arten**: Kies, Sand, Schluff, Ton, organische Böden (Torf, Mudde)

*Herkunft:* ✏️ Antwort aus „Theorie-Fragen“ **korrigiert**: dort steht beim Wabengefüge „Salzwasser“ → richtig ist **Süßwasser**; „Kettengefüge“ steht nicht im Skript und wurde gestrichen; Transport und Ablagerung ergänzt · Skript Teil 1 Kap. 2

### Frage 55 – Festgesteine

*Quelle: „Theorie-Fragen.pdf“, „Mögliche weitere Theorie-Fragen“ Punkt 1*

**Frage:** Wie entstehen Festgesteine, und welche drei Hauptgruppen gibt es?

**Antwort:**
- **Magmatite**: aus **magmatischem Schmelzfluss** erstarrt (Tiefen- und Ergussgesteine)
- **Sedimentgesteine**: aus **Abtragung, Transport und Ablagerung** und anschließender Verfestigung
- **Metamorphite**: **Umwandlung** vorhandener Gesteine durch **Druck und Temperatur**
- Festgestein laut Skript: Masseverlust < 20 % nach 24 h Wasserlagerung

*Herkunft:* ✅ Antwort aus „Theorie-Fragen“ korrekt („Eruptivgestein“ = Ergussgestein, gehört zu den Magmatiten) · Skript Teil 1 Kap. 2 · Karten Kap. 2

---

Nicht übernommen aus „Theorie-Fragen“: der Punkt „Berechnung von Spannungen (Normalkraft N, Moment M, Fläche A, Kohäsion c, Reibungswinkel, Wichte)“, weil er keine Frage und keine verwertbare Antwort enthält.
