# Karteikarten Geotechnik 1 – Teil 1, Kapitel 6

Stand: 04.12.2026 · Quelle: Skript Prof. Schoen, WS 2026/27 · Ergänzung zu „Karteikarten_Geotechnik1_Kap1-3.md“, „…_Kap4.md“ und „…_Kap5.md“

Aufbau jeder Karte: **Vorderseite** = Frage, **Rückseite** = Antwort (Stichpunkte, Skript-Begriffe fett, → für Folgerungen, 💡 Merkhilfe).
Kap. 6 = 16 Karten (6.1–6.16). Indizes als Unicode tiefgestellt, wo möglich (Eₛ, Eᵥ₁, σᵥ', hₐ); sonst mit Unterstrich (γ_w, D_Pr, ε_x).

---

## Kapitel 6 – Formänderungseigenschaften von Böden

### Karte 6.1 – Besonderheiten der Verformung von Böden

**Vorderseite:** Was ist bei der Verformung von Böden anders als bei Stahl oder Beton?

**Rückseite:**

- Druck → Boden wird **zusammengedrückt** (gestaucht), **Zug** nur in sehr geringem Umfang und nur von bindigen Böden
- Verformungseigenschaften **streuen stark** und sind **spannungsabhängig**
- fast jede Belastung hinterlässt einen **bleibenden Verformungsanteil**
  → Verformung = **elastischer + plastischer** Anteil
- Ursache: Zusammendrückung fast nur durch **Verminderung des Porenvolumens** und Kornumlagerungen
  → die Körner selbst sind praktisch nicht zusammendrückbar
  → die Porenverminderung ist nur zu einem kleinen Teil reversibel
- wassergesättigte, feinkörnige Böden: Zusammendrückung mit **Zeitverzug**
  → erst muss das Wasser aus den Poren

💡 Die Körner werden nicht gestaucht, sie rücken zusammen.

### Karte 6.2 – Wirksame, neutrale und totale Spannung

**Vorderseite:** Was sind wirksame, neutrale und totale Spannung, und wie hängen sie zusammen?

**Rückseite:**

- **wirksame Spannung σ'** = Korn-zu-Korn-Spannung
  → maßgebend für die **Setzung** (setzungswirksam)
- **neutrale Spannung u** = **Porenwasserdruck**
  → wirkt in **alle Richtungen gleich groß**
- **totale Spannung σ** = beide zusammen
  → **σ = σ' + u** bzw. **σ' = σ − u**

💡 Das Wasser trägt mit, drückt die Körner aber nicht zusammen. Setzung macht nur σ'.

### Karte 6.3 – Vertikalspannungen vor der Lastaufbringung

**Vorderseite:** Wie berechnet man σᵥ', u und σᵥ in der Tiefe z vor der Lastaufbringung (über und unter dem Grundwasser)?

**Rückseite:**

- **über dem Grundwasser**: σᵥ' = γ · z
  → γ = Wichte des feuchten Bodens, u = 0
- **unter dem Grundwasser** (z = Tiefe unter dem Wasserspiegel): σᵥ' = γ' · z
  → γ' = Wichte unter Auftrieb
- **Porenwasserdruck** u = γ_w · z
- **totale Spannung** σᵥ = σᵥ' + u = γ' · z + γ_w · z
- Grundwasser in Tiefe z₁, Schichten übereinander: Anteile **Schicht für Schicht aufsummieren**
  → σᵥ' = γ · z₁ + γ' · (z − z₁)
  → u = γ_w · (z − z₁), beginnt erst am Grundwasserspiegel

💡 Über Wasser mit γ, unter Wasser mit γ' und dazu u.

### Karte 6.4 – Lastaufbringung bei nichtbindigen und bindigen Böden

**Vorderseite:** Wie verteilt sich eine neue Auflast p auf wirksame Spannung und Porenwasserdruck, bei nichtbindigen und bei bindigen Böden?

**Rückseite:**

- Lastaufbringung → **totale Spannung steigt sofort** um p
- im ersten Moment trägt das **inkompressible Porenwasser** die Last
- **nichtbindig**: Wasser fließt **schneller ab**, als die Last aufgebracht wird
  → Last geht **sofort** auf die wirksamen Korn-zu-Korn-Spannungen
- **bindig**: geringe Durchlässigkeit, Wasser fließt **sehr langsam** ab
  → im Moment der Lastaufbringung: Δu = p und Δσ' = 0
  → Umlagerung auf σ' dauert Tage bis **Jahre** (Frankfurter Ton: bis ca. 2 Jahre)
- **Porenwasserüberdruck Δu** = Porenwasserdruck infolge Auflast, zusätzlich zum hydrostatischen Druck

💡 Sand: sofort. Ton: mit Verspätung.

### Karte 6.5 – Konsolidierung

**Vorderseite:** Was ist Konsolidierung, und wie erklärt man sie mit dem Kolben-Feder-Modell?

**Rückseite:**

- **Konsolidierung** = Abbau des **Porenwasserüberdrucks** Δu bis zum hydrostatischen Porenwasserdruck
  → die Last wandert vom Wasser auf das Korngerüst
- **Kolben-Feder-Modell**: wassergefüllter Kolben mit Federn (Federn = **Korngerüst**)
  1. Kopfplatte ohne Bohrungen → Wasser kann nicht entweichen, **Federn unbelastet**
  2. Kopfplatte mit Bohrungen → Wasser entweicht allmählich, **Federn werden belastet**
  3. Endzustand → **Federn tragen die gesamte Last**
- Größe und Anzahl der Bohrungen = **Wasserdurchlässigkeit** des Bodens
  → bestimmt, wie schnell die Konsolidierung abläuft
- in Geotechnik 1 wird nur der **Endzustand** (Endsetzung) betrachtet

### Karte 6.6 – Grundgleichungen der Elastizitätstheorie

**Vorderseite:** Was besagen das Hookesche Gesetz und die Querdehnzahl, und warum wendet man sie bei Böden trotzdem an?

**Rückseite:**

- **elastisch**: Verformung bildet sich bei Entlastung **vollständig zurück**, **linear-elastisch**: Verformung steigt linear mit der Last
  → trifft auf Böden im Allgemeinen **nicht** zu
  → wird trotzdem näherungsweise verwendet, weil die Bodenkennwerte ohnehin stark streuen
- **Hookesches Gesetz**: ε = σ / E
- einaxial: Stauchung ε_x = σ_x / E, Querdehnung ε_y = ε_z = −ν · σ_x / E
- **Querdehnzahl ν** (Poissonzahl): 0 ≤ ν ≤ 0,5
  → ν = 0: Verformung nur in Lastrichtung, keine Querdehnung
  → ν = 0,5: **Volumenkonstanz** (inkompressibel, z. B. Wasser)
  → ν < 0,5: Volumen nimmt ab
  → Lockerböden meist **0,2 < ν < 0,3**

### Karte 6.7 – Kompressionsversuch: Prinzip

**Vorderseite:** Was wird im Kompressionsversuch (Oedometerversuch) gemacht, und welche Anforderungen gelten für die Probe?

**Rückseite:**

- üblicher **Laborversuch** für die Zusammendrückbarkeit
- Probe in **starrem Ring**, stufenweise **vertikal belastet**
  → kann seitlich nicht ausweichen: **behinderte Seitendehnung**
- Probe mind. **Güteklasse 2** (besser 1)
  → nichtbindig ggf. Güteklasse 4, wenn mit der Felddichte eingebaut
- Abmessungen: Durchmesser ≥ **35 mm**, Höhe ≥ **12 mm**, Durchmesser / Höhe ≥ **2,5**
- **Filtersteine** oben und unten → Porenwasser kann entweichen
- **Wasserbehälter** → Probe trocknet nicht aus

💡 Oedometer = Boden im Ring: Er kann nur nach unten, nicht zur Seite.

### Karte 6.8 – Kompressionsversuch: Durchführung

**Vorderseite:** Wie läuft der Kompressionsversuch ab?

**Rückseite:**

1. erste Laststufe = Spannung, die **vor der Belastung** im Baugrund wirkt
   → weitere Stufen bis zur erwarteten **Höchstspannung + Aufschlag**, ggf. mit Ent- und Wiederbelastung
2. vor jeder neuen Laststufe muss die Zusammendrückung **abgeklungen** sein
   → bei starkem Kriechen (Ton) ersatzweise eine Grenzrate, z. B. 0,1 mm/Tag, dann dauert der Versuch mehrere Tage
3. bei bindigen Böden den **zeitlichen Verlauf** messen (15 s, 30 s, 1, 2, 5, 15, 30 min, 1, 2, 8, 24 h)
   → daraus zeitlicher Setzungsverlauf und ggf. Durchlässigkeit k
4. Auswertung als **Druck-Setzungslinie** und **Zeit-Setzungslinie**

### Karte 6.9 – Druck-Setzungslinie und Steifemodul

**Vorderseite:** Was zeigt die Druck-Setzungslinie, und wie bestimmt man den Steifemodul Eₛ?

**Rückseite:**

- **bezogene Setzung** s' = s / hₐ (Setzung / Ausgangshöhe der Probe) = Stauchung ε
- s' über der Auflastspannung σ aufgetragen = **Druck-Setzungslinie**
  → wird mit steigender Last **flacher**: Die Poren werden kleiner, bis das Korngefüge sehr dicht ist
  → bei Entlastung geht nur ein **kleiner Teil** der Verformung zurück, also kein elastisches Verhalten
- **Steifemodul Eₛ** = Neigung der Druck-Setzungslinie (spannungsabhängig)
- üblich als **Sekantenmodul** zwischen zwei Spannungen aus der Aufgabe (z. B. vor und nach der Lastaufbringung)
  → **Eₛ = Δσ / Δs' = (σ₂ − σ₁) / (s'₂ − s'₁)**
- alternativ **Tangentenmodul** bei der mittleren Spannung
- Erst-, Ent- und Wiederbelastung ergeben **unterschiedliche** Eₛ

💡 Großes Eₛ = steifer Boden = wenig Setzung.

### Karte 6.10 – Zeit-Setzungslinie: Sofort-, Primär- und Sekundärsetzung

**Vorderseite:** Welche Setzungsanteile zeigt die Zeit-Setzungslinie, und was ist jeweils die Ursache?

**Rückseite:**

- **Sofortsetzung**: unmittelbar nach der Lastaufbringung
  → Ursache: Einbaustörungen der Probe (Randstörungen, unebene Oberfläche), Zusammendrückung der **Porenluft**
  → bei **nichtbindigen** Böden der **Hauptanteil**
- **Primärsetzung** (Konsolidationssetzung)
  → Ursache: langsames **Entweichen des Porenwassers**, Umlagerung von Δu auf σ'
  → bei **bindigen** Böden der **Hauptanteil**
- **Sekundärsetzung**: nach Abschluss der Primärsetzung
  → Ursache: **Kriechen**, viskose Verformung der Kornmatrix (Körner gleiten auf ihrem Wasserfilm)
  → besonders bei **Tonen**

💡 Sofort = Luft, Primär = Wasser, Sekundär = Kriechen.

### Karte 6.11 – Plattendruckversuch: Zweck und Grenzen

**Vorderseite:** Wofür wird der statische Plattendruckversuch eingesetzt, und wo liegen seine Grenzen?

**Rückseite:**

- **Feldversuch** zur Ermittlung von **Zusammendrückbarkeit und Tragfähigkeit**
  → hauptsächlich **Gütekontrolle** bei Straßenunterbau und Flächenbefestigungen
- Boden kann seitlich teilweise ausweichen: **teilweise behinderte Seitendehnung**
- erfasst den Boden nur bis ca. **1,5 × Plattendurchmesser** Tiefe
  → für tiefere Schichten ungeeignet
- einwandfrei nur auf grob- und gemischtkörnigen Böden und auf feinkörnigen ab **steifer** Konsistenz
  → nur wenige Körner größer als **¼ Plattendurchmesser**

### Karte 6.12 – Plattendruckversuch: Aufbau und Durchführung

**Vorderseite:** Wie ist der Plattendruckversuch aufgebaut, und wie läuft er ab?

**Rückseite:**

- runde **Lastplatte** Ø 300, 600 oder 762 mm (meist **300 mm**)
- Belastung mit **Hydraulikzylinder**, Widerlager = beladener **Lkw oder Bagger**
- Setzung mit **Messuhr** in Plattenmitte, befestigt an einer **Messbrücke**
  → Auflager der Messbrücke **außerhalb der Einsenkmulde** (ca. 2–3 × Plattendurchmesser über den Plattenrand hinaus)
- Ablauf bei Ø 300 mm:
  1. **Erstbelastung** in 4–6 gleichen Stufen bis **σₘₐₓ = 0,5 MN/m²** oder **5 mm** Setzung
     → vor jeder Stufe die Setzung abklingen lassen (oder Rate < 0,02 mm/min)
  2. **Entlastung** in den Stufen 0,5 · σₘₐₓ, 0,25 · σₘₐₓ und 0
  3. **Zweitbelastung** nur bis zur **vorletzten Stufe** der Erstbelastung
     → im Spannungsbereich der Vorbelastung bleiben
  4. wieder stufenweise entlasten, ggf. ein 3. Zyklus

### Karte 6.13 – Verformungsmodul Eᵥ₁ und Eᵥ₂

**Vorderseite:** Wie wertet man den Plattendruckversuch aus, und was sind Eᵥ₁ und Eᵥ₂?

**Rückseite:**

- Setzung über der Last auftragen (**Druck-Setzungslinie**), Ausgleichskurve, Be- und Entlastung mit Richtungspfeilen
- **Verformungsmodul Eᵥ** statt Eₛ, weil die Seitendehnung nur **teilweise** behindert ist
- Neigung im Bereich **0,3 · σₘₐₓ bis 0,7 · σₘₐₓ** ablesen
  → **Eᵥ = 1,5 · r · Δσ₀ / Δs** (r = Plattenradius)
- genauer: Ausgleichskurve als **Polynom 2. Grades** (Methode der kleinsten Fehlerquadrate)
  → Eᵥ = 1,5 · r / (a₁ + a₂ · σ₀ₘₐₓ)
- **Eᵥ₁** = Erstbelastung, **Eᵥ₂** = Zweitbelastung

💡 Eᵥ₂ / Eᵥ₁ klein = Zweitbelastung kaum steifer als Erstbelastung = Boden war schon gut verdichtet.

### Karte 6.14 – Verdichtungskontrolle mit dem Plattendruckversuch

**Vorderseite:** Wie weist man mit dem Plattendruckversuch die Proctordichte nach?

**Rückseite:**

- nach **ZTVE-StB** bei **grobkörnigen** Bodengruppen: aus Eᵥ auf D_Pr schließen
- **zwei Kriterien** müssen erfüllt sein:
  - **Eᵥ₂ ≥ Mindestwert** (Tabelle A)
  - **Eᵥ₂ / Eᵥ₁ ≤ Höchstwert** (Tabelle B)
  → nachgewiesen ist die **geringere** der beiden Proctordichten
- Ausnahme: **Eᵥ₁ ≥ 0,6 × Wert aus Tabelle A**
  → dann sind auch höhere Verhältnisse Eᵥ₂ / Eᵥ₁ zulässig
- Werte aus den Skript-Beispielen (mit den Tabellen abgleichen):
  - GW: Eᵥ₂ ≥ 100 MN/m² und Eᵥ₂ / Eᵥ₁ ≤ 2,3 → D_Pr ≥ 100 %, Eᵥ₂ / Eᵥ₁ ≤ 2,5 → D_Pr ≥ 98 %
  - SE: Eᵥ₂ ≥ 80 MN/m² → D_Pr ≥ 100 %, Eᵥ₂ / Eᵥ₁ ≤ 2,6 → D_Pr ≥ 97 %

💡 GW mit Eᵥ₁ = 50 und Eᵥ₂ = 120: 120 ≥ 100 passt, aber 120 / 50 = 2,4 > 2,3 → nur D_Pr ≥ 98 %.

### Karte 6.15 – Elastizitäts-, Verformungs- und Steifemodul

**Vorderseite:** Wie unterscheiden sich E, Eᵥ und Eₛ, und wie genau sind Verformungsberechnungen?

**Rückseite:**

- **E** (Elastizitätsmodul): Seitendehnung **frei**
- **Eᵥ** (Verformungsmodul, Plattendruckversuch): Seitendehnung **teilweise behindert**
- **Eₛ** (Steifemodul, Kompressionsversuch): Seitendehnung **vollständig behindert**
  → Umrechnung über ν gilt nur für elastisches, **isotropes** Material, bei Böden oft unbefriedigend
- **isotrop** = Eigenschaften in alle Richtungen gleich, **anisotrop** = richtungsabhängig
- **nichtbindige** Böden haben i. d. R. einen **höheren** Eₛ als bindige (typische Werte: Skript-Tabelle 6.4.4)
- Verformungsberechnungen ergeben nur **Anhaltswerte**
  → Abweichungen um den **Faktor 2** sind keine Seltenheit

💡 Eₛ = im Ring (Labor), Eᵥ = unter der Platte (Feld), E = Theorie.

### Karte 6.16 – Andere Verformungen des Baugrunds

**Vorderseite:** Welche Verformungen des Baugrunds entstehen nicht direkt durch Lasten?

**Rückseite:**

- **Senkung**: durch unterirdische Hohlräume
  → Bergbau, ausgebrochene Hohlräume, natürliche Hohlräume, Abpumpen von Gas, Erdöl oder Wasser
  → meist **berechenbar** (zumindest die Größenordnung)
- **Erdfall** (Tagesbruch, Doline): Einsturz unterirdischer Hohlräume
  → **nicht vorausberechenbar**, nur Erfahrungsregeln oder Verzicht auf Bebauung
- **Setzung infolge Erschütterungen**: bei **locker** gelagerten Böden
  → durch Erdbeben oder dynamische Einwirkungen aus dem Bauwerk
- **Setzung infolge Schrumpfen**: v. a. **ausgeprägt plastische Tone**, bis **10 %** der Schichtdicke
  → Gegenmaßnahme: **tiefere Gründung** (1,5–2,0 m)
- **Hebung infolge Wurzeldruck**: v. a. kleine Bauwerke (Fertiggaragen, Stützmauern)

💡 Eine Senkung kann man berechnen, einen Erdfall nicht.
