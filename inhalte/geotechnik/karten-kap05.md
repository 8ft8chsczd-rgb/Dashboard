# Karteikarten Geotechnik 1 – Teil 1, Kapitel 5

Stand: 30.11.2026 · Quelle: Skript Prof. Schoen, WS 2026/27 · Ergänzung zu „Karteikarten_Geotechnik1_Kap1-3.md“ und „Karteikarten_Geotechnik1_Kap4.md“

Aufbau jeder Karte: **Vorderseite** = Frage, **Rückseite** = Antwort (Stichpunkte, Skript-Begriffe fett, → für Folgerungen, 💡 Merkhilfe).
Kap. 5 = 26 Karten (5.1–5.26). Indizes als Unicode tiefgestellt, wo möglich (d₁₀, d₃₀, d₆₀); sonst mit Unterstrich (w_L, I_P, ρ_d).

---

## Kapitel 5 – Laborversuche

### Karte 5.1 – Korngrößenverteilung: Verfahren

**Vorderseite:** Was beschreibt die Korngrößenverteilung, und mit welchen Verfahren wird sie bestimmt?

**Rückseite:**

- Beziehung zwischen den **Massenanteilen der Korngrößengruppen** und der **Gesamtmasse** der Probe
- **Siebung**
  → für Korngrößen **> 0,063 mm**
- **Sedimentation** (Schlämmanalyse)
  → für Korngrößen **< 0,125 mm**, bis ca. 0,001 mm
- beide Bereiche vorhanden
  → **kombinierte Sieb- und Sedimentationsanalyse**

💡 Grob wird gesiebt, fein wird geschlämmt.

### Karte 5.2 – Siebanalyse

**Vorderseite:** Wie läuft eine Siebanalyse ab?

**Rückseite:**

1. Probe bei **105 °C** bis zur Gewichtskonstanz trocknen, wiegen
2. nennenswerter Feinanteil vorhanden
   → vorher über Sieb 0,063 mm **auswaschen**, Filtrat trocknen und wiegen
3. Probe auf den **Siebsatz** (Siebweiten von oben nach unten abnehmend)
4. rütteln, bis die Probe vollständig in Kornfraktionen zerlegt ist
5. **Siebrückstände wiegen**
   → Massendifferenz zur Ausgangsprobe **≤ 1 %**, sonst wiederholen
6. Rückstände in % der Trockenmasse
   → als **Körnungslinie** (Summenkurve) auftragen

- Siebweiten: 0,063 / 0,125 / 0,25 / 0,5 / 1 / 2 mm (Maschen), 4 / 8 / 16 / 31,5 / 63 mm (Lochplatten)
- Mindestprobenmenge hängt vom **Größtkorn** ab

### Karte 5.3 – Sedimentationsanalyse

**Vorderseite:** Nach welchem Prinzip funktioniert die Sedimentationsanalyse, und wie wird gemessen?

**Rückseite:**

- Gesetz von **Stokes**
  → große Körner sinken in Flüssigkeit **schneller** als kleine
  → man rechnet mit **äquivalenten Kugeldurchmessern**
- Probe in Wasser zur **Suspension** aufrühren, in Standzylinder (1000 cm³ = 1 l)
- **Dispergierungsmittel**
  → verhindert **Flockenbildung**, sonst sinken Flocken zu schnell
- Messung mit dem **Aräometer** (Verfahren nach Bouyoucos-Casagrande)
  → misst die **Dichte der Suspension**, die mit der Zeit abnimmt
  → hohe Dichte = großer Anteil der Probe **schwebt noch**, geringe Dichte = nur noch wenig Probe in Schwebe (die Körner schweben, sie lösen sich nicht)
- Ablesungen von **30 s bis 24 h**, dazu **Temperatur** messen
  → Auswertung mit dem **Nomogramm von Casagrande**

💡 Je länger gewartet, desto feiner die Körner, die noch schweben.

### Karte 5.4 – Kombinierte Sieb- und Sedimentationsanalyse

**Vorderseite:** Wie geht man vor, wenn eine Probe Grob- und Feinkorn enthält?

**Rückseite:**

- Körner > 0,125 mm → **Siebung**, Körner < 0,125 mm → **Sedimentation**
- Grobkorn (> 0,063 mm) **< ca. 20 %**
  → erst Sedimentation, danach Inhalt des Zylinders nass sieben
- Grobkorn **> ca. 20 %**
  → Grobkorn **vorher** durch Nasssiebung abtrennen, sonst verwirbeln große Körner die Suspension
  → Filtrat für die Sedimentation, Siebrückstände trocken sieben
- Massenanteile der Sedimentation auf die **Gesamtprobe** umrechnen:
  aₜₒₜ = a · (m_d,sed / m_d,ges)

### Karte 5.5 – Körnungslinie und d₁₀, d₃₀, d₆₀

**Vorderseite:** Wie liest man die Körnungslinie, was bedeuten d₁₀, d₃₀ und d₆₀, und was sagt die Form der Linie aus?

**Rückseite:**

- **Körnungslinie** = Summenkurve
  → x-Achse: Korngröße (logarithmisch), y-Achse: Massenanteil der Körner **kleiner** als diese Korngröße
- **dₓ** = Korngröße, bei der die Körnungslinie **x % Massenanteil** erreicht
  → bei x % auf der y-Achse waagerecht zur Linie, dann senkrecht runter und Korngröße ablesen
  → Beispiel: d₆₀ = 2 mm → **60 %** der Probe sind kleiner als 2 mm
- damit berechnen (Kap. 4):
  - **Ungleichförmigkeitszahl** CU = d₆₀ / d₁₀
    → Spannweite der Korngrößen: groß = viele verschiedene Korngrößen, klein = fast alle Körner gleich groß
  - **Krümmungszahl** CC = d₃₀² / (d₁₀ · d₆₀)
    → Verlauf der Linie zwischen d₁₀ und d₆₀: außerhalb 1–3 fehlen mittlere Korngrößen oder ein Bereich überwiegt
- Form der Linie:
  - **steil** → wenige Korngrößen → **eng gestuft** (CU < 6)
  - **flach** → viele Korngrößen → **weit gestuft** (CU ≥ 6, 1 ≤ CC ≤ 3)
  - **mit Knick / Stufe** → Korngrößen fehlen → **intermittierend gestuft**

💡 d₁₀ = „wirksame Korngröße“: Die feinsten 10 % bestimmen, wie gut Wasser durchkommt.

### Karte 5.6 – Ableitungen aus der Korngrößenverteilung

**Vorderseite:** Was kann man aus der Korngrößenverteilung ableiten?

**Rückseite:**

- **Benennung** des Bodens (Kap. 4)
- **Wasserdurchlässigkeit** abschätzen
  → nach **Hazen**: k = 116 · d₁₀²
- **Frostempfindlichkeit** beurteilen
- **Filterstabilität** beurteilen
  → z. B. mit der **Filterregel von Terzaghi**

💡 Kornverteilung = Steckbrief: Name, Durchlässigkeit, Frost, Filter.

### Karte 5.7 – Wassergehalt

**Vorderseite:** Wie ist der Wassergehalt definiert, und wie wird er bestimmt?

**Rückseite:**

- **w = m_w / m_d** (Masse Wasser / Masse trockene Probe)
  → m_w = m − m_d
- **Ofentrocknung** bei ca. **105 °C** bis zur Massenkonstanz
  → Temperatur genau einhalten, sonst entweicht **Kristallwasser** aus Tonmineralen
  → organische Proben bei **40–60 °C**
- Trocknungsdauer: Sand ca. 6 h, Ton ca. 12 h, plastischer Ton > 24 h
- typische Werte:
  - nichtbindig bis ca. 10 %
  - schwach bindig ca. 10–20 %
  - stark bindig ca. 20–100 %
  - organisch teils **w ≫ 100 %**

💡 Allein wenig aussagekräftig, aber wichtig für Konsistenz und Verdichtbarkeit.

### Karte 5.8 – Konsistenz und Zustandsgrenzen

**Vorderseite:** Welche Zustandsformen kann ein bindiger Boden annehmen, und wo liegen die Zustandsgrenzen nach Atterberg?

**Rückseite:**

- mit steigendem Wassergehalt wird ein bindiger Boden immer weicher
  → **Tragfähigkeit nimmt ab**
- Zustandsformen: **fest – halbfest – steif – weich – breiig – flüssig**
  → steif, weich, breiig = **bildsamer Bereich**
- Zustandsgrenzen:
  - **Schrumpfgrenze w_S**: fest ↔ halbfest
  - **Ausrollgrenze w_P**: halbfest ↔ bildsam
  - **Fließgrenze w_L**: bildsam ↔ flüssig

💡 S – P – L: Schrumpfen, Plastisch, Liquid (flüssig), von trocken nach nass

### Karte 5.9 – Fließgrenze

**Vorderseite:** Wie wird die Fließgrenze w_L bestimmt?

**Rückseite:**

- Gerät nach **Casagrande**: Messingschale, die per Kurbel 1 cm angehoben wird und auf einen Hartgummiblock fällt
- Ablauf:
  1. Körner > 0,4 mm entfernen, Boden mit Wasser zu **Paste** aufbereiten
  2. in die Schale streichen (ca. 10 mm), **Furche** bis zum Grund ziehen
  3. Schale 2-mal pro Sekunde fallen lassen, bis sich die Furche auf **10 mm** schließt
  4. Schläge zählen (15–40), Wassergehalt bestimmen
  5. mit **4 verschiedenen Wassergehalten** wiederholen
- Schlagzahl über Wassergehalt halblogarithmisch auftragen, Ausgleichsgerade
  → **w_L = Wassergehalt bei 25 Schlägen**

### Karte 5.10 – Ausroll- und Schrumpfgrenze

**Vorderseite:** Wie werden Ausroll- und Schrumpfgrenze bestimmt, und was sagt die Schrumpfgrenze aus?

**Rückseite:**

**Ausrollgrenze w_P**

- Boden auf saugender Unterlage zu **3 mm dicken Walzen** ausrollen, zusammenkneten, wieder ausrollen
  → bis die Walzen bei 3 mm **zerbröckeln**, dann Wassergehalt bestimmen
- an **3 Teilproben**, Mittelwert = w_P (Abweichung ≤ 0,02)

**Schrumpfgrenze w_S**

- Probe mit ca. **1,1 · w_L** luftporenfrei in Ring, trocknen (erst Raumluft, dann 105 °C)
- Trockenmasse m_d und Trockenvolumen V_d bestimmen
  → w_S = (V_d / m_d − 1 / ρ_s) · ρ_w
- liegen w_P und w_S **dicht beieinander**
  → Boden kann bei Trockenheit **stark schrumpfen**

### Karte 5.11 – Plastizitätszahl und Konsistenzzahl

**Vorderseite:** Wie berechnet man Plastizitätszahl und Konsistenzzahl, und wie ordnet man die Konsistenz ein?

**Rückseite:**

- **Plastizitätszahl** I_P = w_L − w_P
  → Breite des bildsamen Bereichs
- **Konsistenzzahl** I_C = (w_L − w) / (w_L − w_P) = (w_L − w) / I_P
  → mit natürlichem Wassergehalt w
- Einordnung (Konsistenzbalken, mit Skript-Abb. 5.3.3 abgleichen):
  - I_C < 0 → flüssig
  - 0–0,5 → breiig
  - 0,5–0,75 → weich
  - 0,75–1,0 → steif
  - > 1,0 → halbfest (bis zur Schrumpfgrenze), darunter fest
- Grenzen werden an **aufbereiteten** Proben bestimmt
  → im ungestörten Zustand ist der Boden meist **günstiger**, als I_C vermuten lässt

💡 I_C = 1 bedeutet w = w_P, I_C = 0 bedeutet w = w_L.

### Karte 5.12 – Plastizitätsdiagramm nach Casagrande

**Vorderseite:** Wie werden feinkörnige Böden mit dem Plastizitätsdiagramm klassifiziert?

**Rückseite:**

- Achsen: **w_L** (x) und **I_P** (y)
  → Lage des Punkts ergibt die **Bodengruppe**
- **A-Linie** trennt Ton (oberhalb) von Schluff (unterhalb)
- Fließgrenze bestimmt die Plastizität (mit Skript-Abb. 5.3.5 abgleichen):
  - w_L < 35 % → leicht plastisch (TL, UL)
  - 35–50 % → mittelplastisch (TM, UM)
  - > 50 % → ausgeprägt plastisch (TA, UA)

💡 Hoch im Diagramm = Ton, weit rechts = stark plastisch.

### Karte 5.13 – Korndichte

**Vorderseite:** Was ist die Korndichte, wie wird sie bestimmt, und wofür braucht man sie?

**Rückseite:**

- **Korndichte** ρ_s = m_d / V_k
  → Rohdichte der **festen Einzelkörner** (inkl. innerer Hohlräume)
- Bestimmung mit dem **Pyknometer**:
  1. Pyknometervolumen vorher mit Wasser **kalibrieren** (temperaturabhängig)
  2. trockene Probe einfüllen, wiegen → m_d
  3. mit destilliertem Wasser auffüllen, durch **Abkochen entlüften**, wiegen
  4. Wasservolumen berechnen → V_k = V_Pyknometer − V_Wasser
- Hilfsgröße für viele Versuche
  → Schrumpfgrenze, Sedimentation, Porenanteil, Proctor

💡 Quarzsand liegt bei etwa 2,65 g/cm³.

### Karte 5.14 – Feucht- und Trockendichte

**Vorderseite:** Wie sind Feucht- und Trockendichte definiert, und wie bestimmt man das Volumen der Probe?

**Rückseite:**

- **Feuchtdichte** ρ = m / V
  → Masse der feuchten Probe inkl. Wasser und Luft in den Poren
- **Trockendichte** ρ_d = m_d / V = **ρ / (1 + w)**
- Volumenbestimmung z. B.:
  - **Ausstechzylinder** (am häufigsten, Probe vor Austrocknen schützen)
  - Sandersatz-, Ballonverfahren, Tauchwägung
- benötigt für **Porenanteil, Sättigungsgrad** und die **Wichte**

### Karte 5.15 – Porenanteil und Porenzahl

**Vorderseite:** Was sind Porenanteil n und Porenzahl e, und wie hängen sie zusammen?

**Rückseite:**

- Boden = **Dreiphasensystem**: Feststoff V_k + Wasser V_W + Luft V_L
- **Porenanteil** n = Porenvolumen / **Gesamtvolumen**
  → n = 1 − ρ_d / ρ_s
- **Porenzahl** e = Porenvolumen / **Feststoffvolumen**
  → e = ρ_s / ρ_d − 1
- Umrechnung: **n = e / (1 + e)**, **e = n / (1 − n)**
- beide **ohne Einheit**

💡 n bezieht sich aufs Ganze, e auf die Körner. Deshalb ist e immer größer als n.

### Karte 5.16 – Sättigungsgrad

**Vorderseite:** Wie berechnet man den wasser- und luftgefüllten Porenanteil und den Sättigungsgrad?

**Rückseite:**

- wassergefüllter Porenanteil n_W = (ρ_d / ρ_w) · w
- luftgefüllter Porenanteil n_L = n − n_W
- **Sättigungsgrad** S_r = n_W / n = (ρ_d · w) / (ρ_w · n)
  → S_r = 1 bedeutet: alle Poren mit Wasser gefüllt

### Karte 5.17 – Lagerungsdichte

**Vorderseite:** Was beschreibt die Lagerungsdichte, und wie wird sie berechnet?

**Rückseite:**

- setzt den natürlichen Porenanteil eines **nichtbindigen** Bodens ins Verhältnis zur **lockersten** und **dichtesten** Lagerung im Labor
  → wichtiges Maß für die **Festigkeit** nichtbindiger Böden
- **Lagerungsdichte** D = (max n − n) / (max n − min n)
- **bezogene Lagerungsdichte** I_D = (max e − e) / (max e − min e)
- n nahe max n → **locker**, n nahe min n → **dicht**
  → Einteilung locker / mitteldicht / dicht laut Skript-Abb. 5.4.8

💡 D = 0 ist lockerste, D = 1 dichteste Lagerung.

### Karte 5.18 – Lockerste und dichteste Lagerung im Versuch

**Vorderseite:** Wie bestimmt man im Labor die lockerste und die dichteste Lagerung?

**Rückseite:**

**Lockerste Lagerung (max n)**

- trockene Probe möglichst **locker** in Zylinder mit bekanntem Volumen einfüllen
  → Sand mit Trichter, Kies mit Schaufel, **geringe Fallhöhe**
- Überstand abstreifen, wiegen, **3 Versuche** mitteln → min ρ_d
  → max n = 1 − min ρ_d / ρ_s

**Dichteste Lagerung (min n)**

- Probe in **5 Lagen** einbauen, jede Lage mit Wasser überspülen und **rütteln**
- Wasser absaugen, Füllhöhe messen → max ρ_d
  → min n = 1 − max ρ_d / ρ_s

Achtung: Im Skript steht bei min n fälschlich min ρ_d.

### Karte 5.19 – Proctordichte

**Vorderseite:** Was sind Proctordichte und optimaler Wassergehalt?

**Rückseite:**

- **Proctordichte** ρ_Pr = größte Trockendichte, die ein Boden mit einer **festgelegten Verdichtungsenergie** erreicht
- **optimaler Wassergehalt** w_Pr = Wassergehalt, bei dem diese Dichte erreicht wird
- einfacher Proctorversuch: ca. **0,6 MNm/m³**
  → entspricht üblichen Verdichtungsgeräten auf der Baustelle
- modifizierter Versuch: ca. **2,7 MNm/m³**
  → schwere Geräte, selten durchgeführt

💡 Zu trocken: Körner reiben. Zu nass: Wasser nimmt Platz ein. Dazwischen liegt das Optimum.

### Karte 5.20 – Proctorversuch: Durchführung

**Vorderseite:** Wie läuft der Proctorversuch ab, und wie wertet man ihn aus?

**Rückseite:**

1. Probe mit Wassergehalt **deutlich unter** dem erwarteten Optimum lagenweise in den Versuchszylinder einbauen
   → mit genormtem **Stampfer** (definiertes Fallgewicht, Fallhöhe) verdichten
2. Aufsatzring ab, abstreifen, wiegen → ρ = m / V
3. Wassergehalt bestimmen → ρ_d = ρ / (1 + w)
4. Wassergehalt um **Δw = 2–3 %** erhöhen, wiederholen
   → mindestens **4-mal**, bis die Masse im Zylinder deutlich abnimmt
5. ρ_d über w auftragen, **Ausgleichsparabel**
   → **Scheitel** = Proctordichte ρ_Pr und optimaler Wassergehalt w_Pr

### Karte 5.21 – Verdichtungsgrad

**Vorderseite:** Was ist der Verdichtungsgrad, welcher Wert wird meist gefordert, und was zeigt die Proctorkurve noch?

**Rückseite:**

- **Verdichtungsgrad** D_Pr = ρ_d / ρ_Pr
  → Maß für die **Güte der Verdichtung** im Erdbau
- üblich gefordert: **D_Pr ≥ 0,95** (95 %)
  → sonst spätere **Sackungen** möglich
- Form der Proctorkurve zeigt die **Empfindlichkeit gegenüber Wassergehaltsschwankungen**
  → grobkörnig: flache Kurve, gut verdichtbar über weiten Wassergehaltsbereich
  → feinkörnig: steile Kurve, schon ein Regenschauer erschwert die Verdichtung

### Karte 5.22 – Bodenwichten

**Vorderseite:** Welche Bodenwichten gibt es, und wie werden sie berechnet?

**Rückseite:**

- Wichte = Dichte · Erdbeschleunigung, **g ≈ 10 m/s²**, γ_w = 10 kN/m³
- **Kornwichte** γ_s = ρ_s · g
- **Trockenwichte** γ_d = (1 − n) · γ_s
- **wassergesättigt** γ_r = γ_d + n · γ_w
- **unter Auftrieb** γ' = (1 − n) · (γ_s − γ_w)
- **feucht** γ = (1 + w) / (1 + e) · γ_s
- immer: **γ_r − γ' = γ_w = 10 kN/m³**
  → γ − γ' ist höchstens 10 kN/m³

💡 γ' brauchst du unter dem Grundwasserspiegel, γ darüber.

### Karte 5.23 – Wasserdurchlässigkeit

**Vorderseite:** Wie ist der Durchlässigkeitsbeiwert k definiert, und wovon hängt er ab?

**Rückseite:**

- Gesetz von **Darcy**: k = v / i
  → Durchflussrate steigt **linear** mit dem hydraulischen Gefälle
- **Filtergeschwindigkeit** v = q / A
  → tatsächliche Fließgeschwindigkeit in den Poren ist **größer**
- **hydraulisches Gefälle** i = h / l
  → Höhenunterschied der Standrohrspiegel / Länge der Messstrecke
- k hängt ab von **Größe, Anzahl und Vernetzung der Poren**
  → also von Korngrößen, Kornverteilung, Lagerungsdichte, Porenanteil, Sättigung

💡 Größenordnungen: Kies ~10⁻² m/s, Sand ~10⁻⁴ m/s, Schluff ~10⁻⁷ m/s, Ton < 10⁻⁹ m/s (mit Skript-Abb. 5.5.5 abgleichen)

### Karte 5.24 – Durchlässigkeitsversuch

**Vorderseite:** Wie wird die Durchlässigkeit im Labor mit konstantem Gefälle bestimmt, und worauf muss man achten?

**Rückseite:**

- Probe im Zylinder, oben und unten **Lochplatte + Siebgewebe** (gegen Auswaschen)
- **Überlaufgefäß** erzeugt konstantes Gefälle
  → zwei **Standrohre** zeigen den Druckunterschied → i
- durchflossene Wassermenge im Messzylinder mit Zeit messen → q
- mehrmals mit unterschiedlichem Gefälle wiederholen
- worauf achten:
  - **entlüftetes Wasser** (Luftbläschen verstopfen Poren)
  - **Temperatur**: 10 °C Unterschied → ca. 25 % Abweichung
  - Probengröße: 5- bzw. 10-faches Größtkorn
  - **Umläufigkeit** am Zylinderrand vermeiden

### Karte 5.25 – Glühverlust

**Vorderseite:** Was gibt der Glühverlust an, wie wird er bestimmt, und ab wann ist ein Boden als Baugrund ungeeignet?

**Rückseite:**

- Maß für den **Anteil organischer Substanz**
  → V_gl = (m_d − m_gl) / m_d
- Probe bei 105 °C trocknen, dann bei **550 °C** 1–3 h glühen, Massenverlust wiegen
- „V“ ist irreführend: **Massenverlust**, kein Volumen
  → aber 10 % Glühverlust kann bis zu **50 % Volumenverlust** bedeuten
- als Baugrund **ungeeignet**: nichtbindig > 3 %, bindig > 5 %
  → organische Anteile zersetzen sich, **Setzungen**
- bei Tonen können andere Reaktionen das Ergebnis **verfälschen**

### Karte 5.26 – Mindest-Güteklassen der Proben

**Vorderseite:** Welche Güteklasse muss eine Bodenprobe für die einzelnen Laborversuche mindestens haben?

**Rückseite:**

- **Güteklasse 4**: Korngrößenverteilung, Zustandsgrenzen, Korndichte, Lagerungsdichte (locker/dicht), Proctor, Glühverlust
- **Güteklasse 3**: Wassergehalt, Konsistenz eines Bodens
- **Güteklasse 2**: Feucht- und Trockendichte
- **Güteklasse 1**: Durchlässigkeit
  → Güteklasse 4 reicht, wenn die Probe im Versuch auf die erforderliche Dichte gebracht wird

💡 Alles, was die natürliche Lagerung braucht (Dichte, Durchlässigkeit), braucht eine fast ungestörte Probe.
