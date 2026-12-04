# Druckanleitung für die Print Factory – Bambu Lab H2S

Alles, was gedruckt werden muss, liegt fertig als **`*_H2S_ready.3mf`** im Ordner [`print/`](print). Jede Datei ist
ein Bambu-Studio-Projekt, in dem schon alle Einstellungen stecken: Drucker, Prozess, Filament, Druckplatte und
Position. Ihr müsst nichts einstellen.

**3D-Vorschau aller Kacheln:** https://open-kirrberg.github.io/saar-lidar-3d-print/ (Serie oben links wählen,
Kachel anklicken → Datei, Druckzeit, Filament; Häkchen „gedruckt“ zum Abhaken, gespeichert im Browser).

---

## 1. So druckt ihr eine Datei

1. **Drucker:** Bambu Lab **H2S** mit **0,4-mm-Düse**, Standardprofil. Kein eigenes Profil nötig.
2. **Platte:** **Textured PEI**.
3. Die `*_H2S_ready.3mf` in **Bambu Studio 2.x** öffnen (Doppelklick oder *Datei → Öffnen*).
4. **Druckplatte slicen** → **Drucken**. Das Modell **nicht verschieben, nicht drehen, nicht skalieren**.
   Es liegt schon mittig auf der Platte.
5. **Keine Stützen, kein Brim.** Alle Modelle haben einen flachen Boden und senkrechte Seitenwände.
6. Nach jeder Kachel: Boden kurz prüfen (Gravur lesbar?) und die Kachel mit ihrem Namen beschriften oder sortiert
   ablegen.

Falls Bambu Studio fragt, ob die Voreinstellungen aus dem Projekt übernommen werden sollen: **Ja / Projekt
verwenden**.

## 2. Was gedruckt wird (Reihenfolge)

| # | Serie | Ordner | Dateien | Material | Druckzeit H2S | Filament |
|---|---|---|---|---|---|---|
| **1** | **Karlsberg 1789, 1:2300** (Hauptauftrag) | [`print/karlsberg-2300`](print/karlsberg-2300) | 30 Kacheln + 1 Platte Schlüssel | **PETG weiß** | **340,0 h** | **7,76 kg** |
| **2** | **Karlsberg 1789, 1:5400** (Schaustück) | [`print/karlsberg-5400`](print/karlsberg-5400) | **1** Datei aus 3 Varianten | PLA oder PETG | 6,7–13,5 h | 169–271 g |
| 3 | Saarpfalz, 1:9200 | [`print/saarpfalz-9200`](print/saarpfalz-9200) | 13 Kacheln + 1 Platte Schlüssel | PLA | 110,8 h | 2,87 kg |
| 4 | Detail Merburg, 1:2300 | [`print/detail-2300`](print/detail-2300) | 4 Kacheln + 1 Platte Schlüssel | PLA | 32,8 h | 0,84 kg |
| 5 | Kirrberg, 1:11050 | [`print/kirrberg-11050`](print/kirrberg-11050) | 1 Kachel | PLA | 8,1 h | 194 g |

Die Zeiten und Gewichte stammen aus echten Slices mit Bambu Studio 02.08 für den H2S. Jede Kachel ist
217 × 217 mm groß und passt mit viel Rand auf die 340 × 320 mm große Platte.

**Nicht drucken:** die zwei Karlsberg-Kacheln in `detail-2300` (`E382_N5466`, `E382_N5465.5`). Serie 1 ersetzt sie.

### Serie 1 – Karlsberg 1:2300 (30 Kacheln, PETG weiß)

- **Dateien:** `print/karlsberg-2300/<id>_H2S_ready.3mf`, z. B. `E382_N5466_H2S_ready.3mf` = Kachel **C3** (das
  Schloss).
- **Filament:** Bambu **PETG Basic, weiß**, für alle 30 Kacheln dieselbe Farbe.
- **Pro Kachel:** 7,5–13,0 h, 173–306 g, 32–96 mm hoch.
- **Raster:** Spalten **A–E** von West nach Ost, Reihen **1–6** von Nord nach Süd. Die Tabelle mit allen Kacheln
  (Name ↔ Datei, Zeit, Gramm) steht in [`print/karlsberg-2300/PRINTING.md`](print/karlsberg-2300/PRINTING.md#bambu-lab-h2s).
- **Schlüssel:** `print/karlsberg-2300/keys/bowtie_keys_108x_H2S_ready.3mf`, eine Platte mit 108 Schlüsseln
  (98 nötig + 10 Reserve), 1,8 h, 48 g PETG.

![Lageplan Karlsberg 1:2300](print/karlsberg-2300/layout.png)

### Serie 2 – Karlsberg 1:5400 (eine Platte, nur EINE Variante drucken)

| Datei | Farben | Material | Zeit | Filament |
|---|---|---|---|---|
| `karlsberg-5400_1farbig_PETG_H2S_ready.3mf` | 1 | PETG | 8,1 h | 169 g |
| `karlsberg-5400_1farbig_H2S_ready.3mf` | 1 | PLA | 6,7 h | 176 g |
| `karlsberg-5400_H2S_ready.3mf` | 4 (AMS) | PLA | 13,5 h | 271 g, 315 Farbwechsel |

Für die 4-Farben-Variante im Druckdialog die AMS-Slots zuordnen: **1** Gelände grün `#5E7F45`, **2** Schloss
elfenbein `#E9E3D3`, **3** Wege sand `#B9A27D`, **4** Wasser blau `#3F7FBF`.

### Serien 3–5 (PLA)

- **Saarpfalz 1:9200:** 13 Kacheln `print/saarpfalz-9200/<id>_H2S_ready.3mf` (6,1–9,2 h, 179–243 g),
  Schlüssel `keys/bowtie_keys_40x_H2S_ready.3mf` (40 Stück, 0,7 h).
- **Detail Merburg 1:2300:** `E381.5_N5463`, `E382_N5463`, `E381.5_N5463.5`, `E382_N5463.5` (je `_H2S_ready.3mf`),
  Schlüssel `keys/bowtie_keys_14x_H2S_ready.3mf` (14 Stück, 0,3 h).
- **Kirrberg 1:11050:** `print/kirrberg-11050/E380.3_N5461.25_H2S_ready.3mf`.
- Eine Farbe ist für diese Serien nicht festgelegt. In den Dateien ist **weiß** eingestellt, jede einfarbige
  PLA-Rolle geht.

## 3. Einstellungen (zur Info, alles schon in den Dateien)

| Einstellung | Wert |
|---|---|
| Drucker | Bambu Lab H2S 0.4 nozzle (Standardprofil) |
| Prozess | 0.20mm Standard @BBL H2S (0,2 mm Schichten) |
| Wände | 3 |
| Obere Schichten | 6 (1,2 mm) |
| Füllung | Blitz (Lightning), 10 % |
| Stützen / Brim / Prime Tower | aus / keins / aus |
| Filament | Bambu PETG Basic @BBL H2S bzw. Bambu PLA Basic @BBL H2S |
| Platte | Textured PEI |

Die beiden einfarbigen 1:5400-Dateien nutzen als obere Oberfläche das Muster *Monoton* statt *Monotone Linie*.
Mit *Monotone Linie* bricht Bambu Studio 02.08 dieses Modell auf dem H2S ab.

## 4. Zusammenbau (Serien 1, 3, 4)

1. Alle Kacheln **mit der Oberseite nach unten** hinlegen, nach der Gravur auf dem Boden sortiert. Die Gravur ist
   gespiegelt: Kachel-Name, Nordpfeil und Kachel-ID. Weil die Kacheln umgedreht liegen, sind West und Ost vertauscht.
2. Jede **innere** Kante hat unten **2 Aussparungen** (bei ¼ und ¾ der Kante). Der äußere Rand hat keine.
3. In jedes Paar aufeinandertreffender Aussparungen einen Schlüssel drücken. Kleben ist optional (PETG:
   Sekundenkleber oder Epoxid).
4. Fertige Karte umdrehen.

## 5. Qualitätskontrolle vor der Auslieferung

- Gravur auf dem Boden lesbar (Name + Nordpfeil), damit die Reihenfolge klar ist.
- Seitenwände gerade, Kanten nicht verzogen: Die Kacheln müssen flach liegen und ohne Spalt aneinanderpassen.
- Kleine Gebäude vollständig (die Schlossgebäude sind im Druck nur 1–8 mm groß). Kleine Blöcke neben Wegen sind
  **Gebäude von 1789, keine Druckfehler**.
- Schlüssel sitzen stramm (0,15 mm Spiel). Sind sie zu stramm: Schlüssel in X/Y auf 98 % skalieren und neu drucken.

## 6. Hinweise

- **Alle Kacheln einer Serie haben dieselbe Höhenbasis.** Eine einzelne Kachel kann später nachgedruckt werden und
  passt trotzdem.
- **Andere Drucker oder Slicer:** Die Dateien `<id>.3mf` (ohne `_ready`) enthalten nur das Modell. Die
  Einstellungen dazu stehen oben. Für den Bambu Lab P1S liegen noch die `*_P1S_ready.3mf` bei.
- **Namensnennung:** Bitte dem fertigen Modell ein kleines Kärtchen mit den Quellen beilegen (siehe
  [README → Sources and licences](README.md#sources-and-licences)).
- *Schauen, nicht graben.* Das Gelände zeigt historische Spuren. Bitte dort nicht graben.
