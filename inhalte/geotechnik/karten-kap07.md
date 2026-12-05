# Karteikarten Geotechnik 1 – Teil 1, Kapitel 7

Stand: 05.12.2026 · Quelle: Skript Prof. Schoen, WS 2026/27 · Ergänzung zu „Karteikarten_Geotechnik1_Kap1-3.md“ und den Dateien zu Kap. 4–6

Aufbau jeder Karte: **Vorderseite** = Frage, **Rückseite** = Antwort (Stichpunkte, Skript-Begriffe fett, → für Folgerungen, 💡 Merkhilfe).
Kap. 7 = 16 Karten (7.1–7.16). Indizes als Unicode tiefgestellt, wo möglich (σ₁, σ₃, k₀, cᵤ, φᵤ); sonst mit Unterstrich (τ_f, τ_r).

---

## Kapitel 7 – Festigkeitseigenschaften von Lockerböden

### Karte 7.1 – Bruch im Boden

**Vorderseite:** Wie versagt ein Boden, und wovon hängt ab, wie weit er vom Versagen entfernt ist?

**Rückseite:**

- Böden versagen **nicht auf Druck oder Zug**, sondern durch **Scherversagen**
  → z. B. eine abrutschende Böschung
- Versagen tritt **allmählich** ein, nicht schlagartig (anders als z. B. ein reißendes Spannglied)
  → Laststeigerung führt zu immer größeren Verformungen, bis keine Laststeigerung mehr möglich ist
- **Verformbarkeit** → vor allem **Gebrauchstauglichkeit**, **Festigkeit** → **Sicherheit gegen Versagen**
- Abstand zum Versagen hängt ab von:
  - den **wirksamen Spannungen**
  - den **Festigkeitseigenschaften**: Bodenart, Lagerungsdichte bzw. Konsistenz, Konsolidierungszustand

💡 Boden bricht immer durch Abscheren.

### Karte 7.2 – Hauptspannungen

**Vorderseite:** Was sind Hauptspannungen, und wie groß sind sie unter ebenem Gelände infolge Eigengewicht?

**Rückseite:**

- Spannungszustand im ebenen Fall durch **zwei Hauptspannungen σ₁ und σ₃** beschrieben (räumlich: drei), Richtungen **senkrecht** zueinander
- Hauptspannungen = **größte bzw. kleinste Normalspannungen** im Element
  → in Hauptspannungsrichtung wirken **keine Schubspannungen**
- unter ebenem Gelände, horizontal geschichtet, infolge Eigengewicht:
  - vertikal = größere Hauptspannung: **σ₁ = γ · z**
  - horizontal = kleinere Hauptspannung: **σ₃ = k₀ · γ · z**
  → k₀ = **Erdruhedruckbeiwert** (kommt in Geotechnik 2)
- meist reicht ein **ebener Schnitt** durch das räumliche System

### Karte 7.3 – Spannungen in einer geneigten Schnittebene

**Vorderseite:** Wie berechnet man Normal- und Schubspannung in einer um α geneigten Schnittebene?

**Rückseite:**

- in jeder Richtung außer den Hauptspannungsrichtungen wirken eine **Normalspannung σ** und eine **Schubspannung τ**
  → beide hängen nur von **σ₁, σ₃ und α** ab
- **σ(α) = (σ₁ + σ₃) / 2 + (σ₁ − σ₃) / 2 · cos 2α**
- **τ(α) = (σ₁ − σ₃) / 2 · sin 2α**
- α = 0° → σ = σ₁, α = 90° → σ = σ₃ (jeweils τ = 0)

💡 Mittelwert plus Halbdifferenz mal cos 2α, Schub ist Halbdifferenz mal sin 2α.

### Karte 7.4 – Mohrscher Spannungskreis

**Vorderseite:** Was zeigt der Mohrsche Spannungskreis, und wo liegt die größte Schubspannung?

**Rückseite:**

- grafische Darstellung von σ(α) und τ(α) im **τ-σ-Diagramm**
  → für jede Schnittrichtung direkt ablesbar
- **Mittelpunkt** bei (σ₁ + σ₃) / 2, **Radius** = (σ₁ − σ₃) / 2
- Schnittpunkte mit der σ-Achse = **Hauptspannungen**
  → α = 0° bzw. 180° → σ₁, α = 90° bzw. 270° → σ₃
- **größte Schubspannung** max τ = (σ₁ − σ₃) / 2 bei **α = 45°** bzw. 135°

💡 max τ = Radius = oberster Punkt des Kreises.

### Karte 7.5 – Kohäsion und scheinbare Kohäsion

**Vorderseite:** Was ist Kohäsion, und was ist scheinbare Kohäsion? Erkläre beides am Beispiel eines Grabens.

**Rückseite:**

- Grabenaushub → an der freien Wand gilt **σ₃ = 0**
- **bindiger Boden**: Grabenwand bleibt bis zu einer bestimmten Tiefe stehen
  → Ursache: **mineralische Bindungskräfte** zwischen den Tonmineralen
- **Kohäsion c** [kN/m²] = maximal aufnehmbare Scherspannung bei **Normalspannung null**
  → **max τ = c**, solange τ ≤ c, kein Versagen
- **trockener nichtbindiger Boden**: Wand bricht **sofort** nach
- **feuchter nichtbindiger Boden**: Wand bleibt ebenfalls eine Zeit lang stehen
  → **scheinbare Kohäsion** = Haftkräfte durch Feuchtigkeit (Adhäsion)
  → geht verloren, wenn der Boden **austrocknet** oder **unter Wasser** gesetzt wird

💡 Sandburg: feucht hält sie, trocken oder unter Wasser fällt sie zusammen.

### Karte 7.6 – Reibung

**Vorderseite:** Wie wirkt Reibung im Boden, und was ist der Reibungswinkel?

**Rückseite:**

- in trockenen nichtbindigen Böden: **keine Kohäsion**, aber **Reibung** zwischen den Körnern
- Reibung wirkt nur, wenn eine **Normalspannung** senkrecht zur Schnittebene wirkt
  → Körner müssen gegeneinandergedrückt werden
- **max T = N · tan φ** bzw. **max τ = σ · tan φ**
  → φ = **Winkel der inneren Reibung** (Reibungswinkel)
- in Wirklichkeit steigt max τ meist leicht **unterproportional** mit σ

💡 Ohne Auflast keine Reibung.

### Karte 7.7 – Scherparameter c und φ

**Vorderseite:** Wie lautet die Scherfestigkeit bei Kohäsion und Reibung, und was bedeuten c', φ' und cᵤ, φᵤ?

**Rückseite:**

- Böden mit bindigen und nichtbindigen Anteilen: **max τ = c + σ · tan φ**
- **φ', c'** (wirksame Scherparameter, zu σ' passend)
  → nichtbindige Böden und bindige Böden **nach** der Konsolidierung
- **φᵤ, cᵤ** (u = unkonsolidiert)
  → bindige Böden, die unter der Last **noch nicht konsolidiert** sind
- typische Werte (Skript-Tabelle 7.6):
  → nichtbindige Böden: **keine Kohäsion**, dafür meist **höherer Reibungswinkel** als bindige Böden

### Karte 7.8 – Mohr-Coulombsches Bruchgesetz

**Vorderseite:** Wie lautet das Mohr-Coulombsche Bruchgesetz, wann tritt Bruch ein, und unter welchem Winkel?

**Rückseite:**

- **max τ = c' + σ' · tan φ'** bzw. **max τ = cᵤ + σ · tan φᵤ**
  → im τ-σ-Diagramm die **Bruchgerade**: Neigung φ, Achsenabschnitt c
- **Grenzgleichgewicht**: Mohrscher Kreis **berührt** die Bruchgerade in einem Punkt
- Kreis **unterhalb** der Bruchgeraden → kein Versagen
- Kreis **über** die Bruchgerade hinaus → **nicht möglich**, der Boden versagt schon beim Berühren
- **Bruchwinkel α = 45° + φ / 2** (gegenüber der Richtung von σ₃)
  → **unabhängig von der Kohäsion**

💡 Kreis berührt Gerade = Bruch.

### Karte 7.9 – Versuche zur Bestimmung der Scherparameter

**Vorderseite:** Mit welchen Versuchen bestimmt man die Scherparameter, und wonach wählt man den Versuch aus?

**Rückseite:**

- **Feld**: Flügelsondierung
- **Labor**:
  - **direkter Scherversuch** (Rahmenscherversuch)
  - einaxialer Druckversuch
  - **dreiaxialer Druckversuch** (Triaxialversuch)
  - Laborflügelsondierung
- Auswahl nach **Bodenart, Genauigkeitsanforderungen und Kosten**
  → Triaxialversuch wegen hohem Aufwand und Kosten in der Praxis eher **selten**

### Karte 7.10 – Rahmenscherversuch: Prinzip und Aufbau

**Vorderseite:** Wie funktioniert der Rahmenscherversuch, und wie ist das Gerät aufgebaut?

**Rückseite:**

- Versuch mit **kontrollierter Scherspannung** und **erzwungener Lage der Scherfläche**
- Probe zwischen **zwei übereinanderliegenden Rahmen**
  → unterer Rahmen wird mit **konstanter Geschwindigkeit** verschoben, am oberen Rahmen wird die Gegenkraft gemessen
- Rahmengröße: **6 cm** (bindig), **10 cm** (nichtbindig), Großrahmen **≥ 30 cm** (z. B. Schotter, Geokunststoffe)
- **sägezahnförmiger Filterstein** (oder Filterstein mit Zahnrost) oben und unten
  → Scherkraft gleichmäßig einleiten und Wasser abfließen lassen (kein Porenwasserüberdruck)
- **Wasserbassin** → Probe trocknet nicht aus
- **Kopfplatte mit Zentrierkugel** → Vertikallast
- Probe: bindig mind. **Güteklasse 2** (besser 1), nichtbindig Güteklasse 4, wenn mit Felddichte eingebaut

### Karte 7.11 – Rahmenscherversuch: Durchführung

**Vorderseite:** Wie läuft der Rahmenscherversuch ab, und was wird gemessen?

**Rückseite:**

- mind. **drei Versuche** mit unterschiedlichen Auflastspannungen
  → üblich **100, 200 und 300 kN/m²**, angepasst an die erwarteten Spannungen
- abscheren mit **konstanter Geschwindigkeit**, bis die Scherkraft **deutlich abnimmt** oder **nicht mehr zunimmt**
- alle Teilversuche mit **gleicher Schergeschwindigkeit**
  → Scherfestigkeit vieler Böden hängt von der Geschwindigkeit ab
- laufend messen:
  - **Scherkraft T**
  - **Verschiebungsweg l**
  - **Änderung der Probendicke Δh**

### Karte 7.12 – CD-, CU- und UU-Versuch

**Vorderseite:** Was bedeuten CD-, CU- und UU-Versuch, und welche Scherparameter liefern sie?

**Rückseite:**

- **CD** (consolidated drained, konsolidiert und entwässert) → **φ', c'**
  → meist **zuverlässiger**, aber **langwierig**: Probe muss auch beim Abscheren konsolidiert bleiben
  → sehr langsam abscheren: nichtbindig ca. **10 mm/h**, schwach bindig **6 mm/h**, bindig **2 mm/h**
- **CU** (consolidated undrained, konsolidiert und wassergesättigt) → **φ', c'**
  → **Porenwasserüberdruck** muss laufend gemessen werden, um σ' zu bestimmen (oft fehlerbehaftet)
- **UU** (unconsolidated undrained, unkonsolidiert und wassergesättigt) → **φᵤ, cᵤ**
  → bei völliger Wassersättigung i. A. **φᵤ = 0**

💡 Erster Buchstabe: vorher konsolidiert? Zweiter Buchstabe: beim Abscheren entwässert?

### Karte 7.13 – Dichte und lockere Böden beim Abscheren

**Vorderseite:** Wie unterscheidet sich das Scherverhalten von dichten und lockeren Böden? Was sind Dilatanz und Kontraktanz?

**Rückseite:**

- **dicht gelagert nichtbindig / fest bindig**:
  → **Bruchscherfestigkeit τ_f** schon nach **kleinem** Scherweg
  → danach **Abfall** auf die **Gleit- oder Restscherfestigkeit τ_r** (Gefüge lockert auf bzw. Schwächezone)
  → Probenhöhe nimmt zu: **Dilatanz** (Volumenzunahme)
- **locker gelagert nichtbindig / weich bindig**:
  → Scherspannung steigt **allmählich**, Maximum erst bei **großem** Scherweg
  → **kein Abfall**: τ_f = τ_r
  → Probenhöhe nimmt ab: **Kontraktanz** (Volumenabnahme)
- Erklärung am nichtbindigen Boden:
  → locker: Körner bewegen sich beim Scheren **nach unten** in eine dichtere Lagerung
  → dicht: Körner müssen sich **übereinander hinweg nach oben** bewegen → höherer Scherwiderstand

💡 Dicht dehnt sich (Dilatanz), locker zieht sich zusammen (Kontraktanz).

### Karte 7.14 – Auswertung: Schergerade

**Vorderseite:** Wie bestimmt man aus dem Rahmenscherversuch die Scherparameter?

**Rückseite:**

- maximale Schubspannungen **τ_f** (bzw. τ_r) über den zugehörigen Normalspannungen **σ'** (bzw. σ) auftragen
- Punkte mit einer **Ausgleichsgeraden** verbinden = **Schergerade**
  → Punkte liegen in der Praxis nicht genau auf einer Linie, Abweichungen minimieren
- **Neigung** der Schergeraden = **Reibungswinkel** φ' bzw. φᵤ
- **Schnittpunkt mit der τ-Achse** = **Kohäsion** c' bzw. cᵤ

### Karte 7.15 – Triaxialversuch: Prinzip und Aufbau

**Vorderseite:** Was ist das Besondere am Triaxialversuch, und wie ist er aufgebaut?

**Rückseite:**

- **freie Ausbildung der Scherzone**
  → bildet die Verhältnisse im Boden **am besten** ab
- **zylindrische Probe**, axial belastet, Seitendehnung durch **Stützdruck** teilweise behindert
  → nahezu beliebige Spannungszustände möglich
- Probe: bindig mind. **Güteklasse 1** (auch aufbereitete Proben möglich)
  → Durchmesser ≥ **10 × Größtkorn** (bindig 3,5 oder 5 cm, nichtbindig 10 cm), Höhe / Durchmesser = **2,5**
- Aufbau: **Fußplatte, Plexiglaszylinder, Kopfplatte**
  → Probe mit **Gummihülle** auf Filterstein, mit Gummiringen abgedichtet
  → **Druckstempel** → Vertikallast, **Zellflüssigkeit** → Seitendruck

### Karte 7.16 – Triaxialversuch: Durchführung und Auswertung

**Vorderseite:** Wie läuft der Triaxialversuch ab, und wie erhält man die Scherparameter?

**Rückseite:**

- Phasen: **Sättigung → Konsolidierung → Abscheren**
  → CD-, CU- und UU-Versuche möglich
- Abscheren: **Zelldruck σ₃** einstellen, dann **σ₁** über den Stempel steigern bis zum **Bruch**
- mind. **drei Versuche** mit unterschiedlichen Zelldrücken σ₃
  → jeder Versuch liefert ein Wertepaar σ₁ / σ₃ im Bruch = ein **Mohrscher Kreis**
- **Tangente** an die drei Kreise = **Bruchgerade**
  → daraus φ' und c'

💡 Rahmenscherversuch: Punkte → Gerade durch die Punkte. Triaxialversuch: Kreise → Gerade an die Kreise.
