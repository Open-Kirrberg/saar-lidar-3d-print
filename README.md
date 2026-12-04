# Saar LiDAR – 3D print files (Schloss Karlsberg and surroundings)

> **🖨️ Print Factory (Bambu Lab H2S): start here → [DRUCKANLEITUNG_H2S.md](DRUCKANLEITUNG_H2S.md)**
> Was gedruckt wird, in welcher Reihenfolge, welche Datei, wie lange und wie viel Filament, und der Zusammenbau.
> Every file to print is a ready `*_H2S_ready.3mf` Bambu Studio project in [`print/`](print).

Terrain models of the Saarpfalz near Homburg (Saar), made from the 2025 LiDAR elevation model. The main job is
**Schloss Karlsberg**: the castle as it may have looked in 1789 (a reconstruction), on today's terrain.

**3D preview of every tile:** https://open-kirrberg.github.io/saar-lidar-3d-print/
(German interface. Pick a series at the top left. Click a tile to see it and tick it off as printed. The ticks are
saved in your browser.)

---

## For the print shop – quick start

1. **Printer:** Bambu Lab **P1S** with the **0.4 mm** nozzle and the **stock** printer profile.
   No custom printer profile needed.
2. **Open** a `*_P1S_ready.3mf` file in **Bambu Studio** (version 2.x). Every setting is already inside the file.
3. Click **Slice plate**, then **Print**. Do **not** move the model on the plate: it is placed to stay clear of the
   front-left exclusion zone and the load line.
4. **No supports, no brim.** Every model is a heightfield with vertical side walls and a flat bottom.
5. After all tiles of a series are printed, print the **bowtie keys** (`keys/bowtie_key.stl`) and join the tiles
   (see *Assembly*).

**Bambu Lab H2S?** Use the `*_H2S_ready.3mf` file next to each P1S file instead (stock *Bambu Lab H2S 0.4 nozzle*
profile, same settings, model centred on the 340 × 320 mm plate). See *Bambu Lab H2S* below.

If you use another slicer (PrusaSlicer, OrcaSlicer, Cura) or another printer: use the plain `<id>.3mf` (mesh only,
no settings) with the settings in *Print settings* below. Each tile is 217.4 × 217.4 mm, so the bed must be at least
about **220 × 220 mm**.

## What to print (orders)

| # | Series | Folder | What | Size | Parts | Print time | Filament | Ready files |
|---|---|---|---|---|---|---|---|---|
| **1** | **Karlsberg 1789, 1:2300** | [`print/karlsberg-2300`](print/karlsberg-2300) | Large map of the whole Karlsberg with the 1789 castle buildings | **108.7 × 130.4 cm**, 32–96 mm tall | 30 tiles + 98 keys | **343.8 h** (sliced) | **7.71 kg PETG** white | ✅ `_P1S_ready.3mf` |
| **2** | **Karlsberg 1789, 1:5400** | [`print/karlsberg-5400`](print/karlsberg-5400) | One-plate showpiece: castle ridge and Karlsberger Hof | 17.2 × 22.0 cm, 5–39 mm tall | 1 plate | 7.0 h (1 colour) / 14.7 h (4 colours, AMS) | 169–239 g | ✅ `_P1S_ready.3mf` |
| 3 | Saarpfalz, 1:9200 | [`print/saarpfalz-9200`](print/saarpfalz-9200) | Overview terrain map, 2 km per tile | 3 × 4 tiles (65.2 × 87.0 cm) + 1 extra tile in the west | 13 tiles + 36 keys | not sliced | ≈ 2.9 kg (estimate) | mesh only |
| 4 | Detail, 1:2300 | [`print/detail-2300`](print/detail-2300) | Two small terrain sets: Karlsberg (2 tiles) and Merburg (4 tiles) | 217 mm tiles | 6 tiles + 10 keys | not sliced | ≈ 1.4 kg (estimate) | mesh only |
| 5 | Kirrberg, 1:11050 | [`print/kirrberg-11050`](print/kirrberg-11050) | Single tile of Kirrberg and surroundings (2.4 km) | 217 × 217 mm, max 23 mm | 1 tile | not sliced | ≈ 185 g (estimate) | mesh only |

**Series 1 and 2 are fully prepared and checked** (real Bambu Studio slices). Each has its own detailed guide:
[`print/karlsberg-2300/PRINTING.md`](print/karlsberg-2300/PRINTING.md) and
[`print/karlsberg-5400/PRINTING.md`](print/karlsberg-5400/PRINTING.md).

Series 3–5 are older terrain-only tiles (no 1789 buildings). They have no ready project file. The filament numbers
are estimates for PLA (±10 %). The Karlsberg tiles of series 4 are superseded by series 1.

![Karlsberg 1:2300 tile layout](print/karlsberg-2300/layout.png)

## Series 1 – Karlsberg 1:2300 (30 tiles)

- **Files:** one `<id>_P1S_ready.3mf` per tile, for example `E382_N5466_P1S_ready.3mf` (= tile **C3**, the castle).
  The tile id is the south-west corner in UTM km (E 382.0 / N 5466.0).
- **Material:** Bambu **PETG Basic, white** (#FFFFFF), one colour. Textured PEI plate.
- **Per tile:** 7.7–13.3 h, 173–304 g, 159–475 layers. Tallest tile 96 mm.
- **Grid:** columns **A–E** run west → east, rows **1–6** north → south. The label (e.g. `C3`) is engraved
  (mirrored) on the bottom of every tile, together with a north arrow.
- **Keys:** 98 bowtie keys (+ a few spares), ≈ 0.5 g each, many per plate.
- **All heights share one datum**, so any tile can be reprinted later and still fits.

The complete table (time, grams, height and keys per tile) is in
[`print/karlsberg-2300/PRINTING.md`](print/karlsberg-2300/PRINTING.md).

## Series 2 – Karlsberg 1:5400 (1 plate)

Pick **one** of these three:

| File | Colours | Material | Time | Filament |
|---|---|---|---|---|
| `karlsberg-5400_1farbig_PETG_P1S_ready.3mf` | 1 | PETG | 8.5 h | 169 g |
| `karlsberg-5400_1farbig_P1S_ready.3mf` | 1 | PLA | 7.0 h | 176 g |
| `karlsberg-5400_P1S_ready.3mf` | 4 (AMS) | PLA | 14.7 h | 239 g, 315 colour changes |

4-colour slots: **1** terrain green `#5E7F45`, **2** castle ivory `#E9E3D3`, **3** roads sand `#B9A27D`,
**4** water blue `#3F7FBF`. Map them to your spools in the print dialog. Do not change the order of the parts.

## Print settings (all series)

Inside the ready files. Use these for the mesh-only files or another slicer:

| Setting | Value |
|---|---|
| Printer | Bambu Lab P1S, 0.4 mm nozzle, stock profile |
| Plate | Textured PEI |
| Process | *0.20mm Standard @BBL X1C* (0.20 mm layers) |
| Walls | 3 |
| Top layers | 6 (1.2 mm) |
| Infill | **Lightning, 10 %** |
| Supports | off |
| Brim | none |
| Prime tower | off |
| Placement | centred on the plate (X/Y ≈ 19.3–236.7 mm); keep clear of the front-left exclusion zone |

## Bambu Lab H2S

Every series comes as H2S projects: `<id>_H2S_ready.3mf` for every tile (series 1 and 2: same mesh and settings as
the `_P1S_ready.3mf` files; series 3–5: the settings below in PLA), plus one ready plate of bowtie keys per tiled
series (`keys/bowtie_keys_<n>x_H2S_ready.3mf`, 10 % spares). The preview site shows the H2S files and times. All
re-sliced with the Bambu Studio 02.08 CLI:

| Setting | Value |
|---|---|
| Printer | Bambu Lab **H2S**, 0.4 mm nozzle, stock profile (*Bambu Lab H2S 0.4 nozzle*) |
| Process | *0.20mm Standard @BBL H2S* + the changes in *Print settings* (lightning 10 %, 3 walls, 6 top layers) |
| Filament | *Bambu PETG Basic @BBL H2S* / *Bambu PLA Basic @BBL H2S* (the H2S variants of the P1S presets) |
| Plate | Textured PEI, model centred on the 340 × 320 mm plate (the H2S has no front-left exclusion zone) |

| Series | P1S | H2S |
|---|---|---|
| Karlsberg 1:2300, 30 tiles | 343.8 h, 7.71 kg | **338.2 h, 7.71 kg** |
| Karlsberg 1:5400, 1 colour PLA | 7.0 h, 176 g | **6.7 h, 176 g** |
| Karlsberg 1:5400, 1 colour PETG | 8.5 h, 169 g | **8.1 h, 169 g** |
| Karlsberg 1:5400, 4 colours (AMS) | 14.7 h, 239 g | **13.5 h, 271 g** (more purge per colour change) |
| Saarpfalz 1:9200, 13 tiles | not sliced | **110.1 h, 2.85 kg PLA** |
| Detail 1:2300, 6 tiles | not sliced | **49.8 h, 1.35 kg PLA** (Merburg only: 32.5 h, 0.84 kg) |
| Kirrberg 1:11050, 1 tile | not sliced | **8.1 h, 194 g PLA** |

The time saved is small: the volumetric flow of the filament limits these prints, not the printer's speed. The two
one-colour 1:5400 files use the *monotonic* top surface pattern instead of the stock *monotonic line*, because Bambu
Studio 02.08 fails to slice that model with *monotonic line* on the H2S plate. Per-file numbers are in
`print/<series>/h2s.json`. To rebuild: `python3 tools/make_h2s_ready.py` (needs Bambu Studio 2.x).

## Assembly (tiled series)

1. Lay all tiles **upside down**, sorted by the label engraved on the bottom (A1 at the north-west corner). Upside
   down, west and east are swapped, so place them mirrored.
2. Each inner edge has **2 bowtie recesses** on the bottom (at ¼ and ¾ of the edge). The outer border has none.
3. Press one key into each pair of recesses that meet. Glue is optional (PETG: CA glue or epoxy).
4. Turn the finished map over.

## Quality checks before delivery

- Bottom engraving readable (label + north arrow), so the order of the tiles is clear.
- Side walls straight, edges not warped: the tiles must sit flat and close without gaps.
- Small buildings complete (the castle buildings are only 1–8 mm big). Small blocks next to roads are **1789
  buildings, not print errors**.
- Keys fit snugly (0.15 mm clearance). If they are too tight, scale the key to 98 % in X/Y.

## Folder contents

```
print/
  series.json                  list of the series (read by the preview site)
  <series>/
    PRINTING.md                detailed guide (series 1 and 2)
    <id>_P1S_ready.3mf         Bambu Studio project, all settings inside   ← print this (P1S)
    <id>_H2S_ready.3mf         the same for the Bambu Lab H2S              ← print this (H2S)
    h2s.json                   H2S slice results (time, grams, layers per file)
    <id>.3mf                   mesh only, no settings (other slicers)
    <id>.png                   top-view render of the tile
    layout.png                 tile layout of the series
    keys/bowtie_key.stl        connector key (same file in every series)
    keys/bowtie_keys_<n>x_H2S_ready.3mf   one H2S plate with all keys of the series (+10 % spares)
    index.json                 metadata (coordinates, heights, buildings, slice results)
    preview/<id>.glb           light 3D preview for the website
tools/make_h2s_ready.py        builds the _H2S_ready files from the mesh-only 3MFs
index.html, assets/            the 3D preview site (GitHub Pages)
```

## Sources and licences

- Terrain: © GeoBasis-DE/LVGL-SL (2026), [dl-de/by-2-0](https://www.govdata.de/dl-de/by-2-0), data processed.
  Saarpfalz series also: © GeoBasis-DE/LVermGeoRP (2022, 2026), dl-de/by-2-0, www.lvermgeo.rlp.de, data processed
  (incl. LoD2 buildings).
- Roads and streams: © OpenStreetMap contributors ([ODbL](https://opendatacommons.org/licenses/odbl/)).
- Schloss Karlsberg 1789: reconstruction from the [Saar LiDAR Explorer](https://open-kirrberg.github.io/saar-lidar-explorer/)
  ([source](https://github.com/Open-Kirrberg/saar-lidar-explorer)). It is a **hypothesis**, not a finding.

Please keep this attribution with the printed model (e.g. on a small label or card).

*Schauen, nicht graben.* Look, don't dig: the terrain shows historic remains. Please don't dig there.
