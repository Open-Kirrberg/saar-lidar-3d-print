# Karlsberg 1789 1:2300 – 30 tiles, one colour, Bambu Lab P1S

**Print this:** one `<id>_P1S_ready.3mf` per tile (table below). Each is a Bambu Studio project with every setting
inside: white **Bambu PETG Basic**, Textured PEI Plate, stock P1S 0.4 profile. Open it, click *Druckplatte slicen*,
then *Drucken*. Then print **98 bowtie keys** (`keys/bowtie_key.stl`) and plug the tiles together.

All 30 tiles together (real Bambu Studio CLI slices): **343.8 h, 7.71 kg PETG** (+ ≈ 50 g for the keys).

## What it shows

- **Area:** the whole Karlsberg, E 381000–383500 × N 5464500–5467500 (2.5 × 3 km): Schloss Karlsberg with the
  Orangerie, Marstall, Kasernen and Carlsdorf, the Karlsberger Hof and Bruchhof in the west, and the Karlslust
  landscape garden in the south-east with the Menagerie (KL-B43), the Bärenzwinger / Amphitheater (KL-B40), the
  Point de Vue (KL-B44) and the Tschifflik-Pavillon (KL-B42).
- **Size:** 5 × 6 tiles of 217.4 mm = **108.7 × 130.4 cm**. Scale 1:2300, height ×1.5 for terrain and buildings.
  Every tile is 500 m on a side.
- **Height:** ONE datum for all 30 tiles: 231 m NHN sits on the 4 mm base, so every seam joins. The tiles are 32 to
  96 mm tall, highest on the castle ridge (D5, C3).
- **Terrain:** the 1 m LiDAR DGM (LVGL-SL ALS 2025), one vertex per 0.5 m. It has no buildings of today. Roads and
  forest tracks (OSM) are 0.2 mm ridges, and streams (Lambsbach, Karlsbergbach, Heckbach) are 0.4 mm grooves.
- **Buildings:** the explorer's 1789 reconstruction (a hypothesis), 99 of its 103 buildings. Like the 1:5400
  showpiece, they come from 0.4 m grids (0.17 mm in the print), one per wall direction and turned by that angle, so
  walls are flat and roofs keep their ridges. A building that crosses a seam is cut flush there and its two halves
  sit on both tiles (9 seams, e.g. C2/C3 at the castle and D6/E6 at the Menagerie; caps match within 0.01 mm).
  - **Dropped:** 4 buildings are thinner than 0.8 mm in the print (1.84 m): KB-B23 Hundezwinger, KB-B27 walled
    Hofgärtnerei garden, KB-B39 Ehrenhofgitter, and KL-B45 Altertum (an artificial ruin).
  - **Not in the reconstruction export:** 14 catalogue entries are missing because they have no geometry in the
    1789 scene: the unlocated UP-* sites, KB-B13 Rotunde, KB-B14 retaining wall and KL-B49 Hymenäostempel.
- **Bottom:** mirror-engraved: N arrow, the tile label (e.g. **C3**), tile id, series, scale and datum. It reads
  correctly after turning the tile over its north–south axis.

## Tile layout (north up)

|   | A | B | C | D | E |
|---|---|---|---|---|---|
| 1 | E381_N5467 | E381.5_N5467 | E382_N5467 | E382.5_N5467 | E383_N5467 |
| 2 | E381_N5466.5 | E381.5_N5466.5 | E382_N5466.5 | E382.5_N5466.5 | E383_N5466.5 |
| 3 | E381_N5466 | E381.5_N5466 | **E382_N5466 (Schloss)** | E382.5_N5466 | E383_N5466 |
| 4 | E381_N5465.5 | E381.5_N5465.5 | E382_N5465.5 | E382.5_N5465.5 | E383_N5465.5 |
| 5 | E381_N5465 | E381.5_N5465 | E382_N5465 | E382.5_N5465 | E383_N5465 |
| 6 | E381_N5464.5 | E381.5_N5464.5 | E382_N5464.5 | E382.5_N5464.5 (Bärenzwinger) | E383_N5464.5 (Menagerie) |

See also `layout.png`. Columns A–E run west to east and rows 1–6 north to south.

| Tile | File | Time | PETG | Height | Keys | Buildings |
|---|---|---|---|---|---|---|
| A1 | `E381_N5467_P1S_ready.3mf` | 8.8 h | 198 g | 32 mm | 2 | 0 |
| B1 | `E381.5_N5467_P1S_ready.3mf` | 11.0 h | 241 g | 68 mm | 2 | 0 |
| C1 | `E382_N5467_P1S_ready.3mf` | 12.7 h | 273 g | 83 mm | 2 | 1 |
| D1 | `E382.5_N5467_P1S_ready.3mf` | 11.7 h | 262 g | 86 mm | 2 | 2 |
| E1 | `E383_N5467_P1S_ready.3mf` | 11.8 h | 263 g | 72 mm | 0 | 0 |
| A2 | `E381_N5466.5_P1S_ready.3mf` | 9.1 h | 201 g | 32 mm | 4 | 2 |
| B2 | `E381.5_N5466.5_P1S_ready.3mf` | 11.4 h | 244 g | 63 mm | 4 | 1 |
| C2 | `E382_N5466.5_P1S_ready.3mf` | 13.3 h | 298 g | 87 mm | 4 | 19 |
| D2 | `E382.5_N5466.5_P1S_ready.3mf` | 12.6 h | 295 g | 90 mm | 4 | 3 |
| E2 | `E383_N5466.5_P1S_ready.3mf` | 12.5 h | 283 g | 89 mm | 2 | 0 |
| A3 | `E381_N5466_P1S_ready.3mf` | 8.3 h | 184 g | 33 mm | 4 | 3 |
| B3 | `E381.5_N5466_P1S_ready.3mf` | 12.4 h | 253 g | 63 mm | 4 | 8 |
| C3 | `E382_N5466_P1S_ready.3mf` | 11.6 h | 293 g | 95 mm | 4 | 26 |
| D3 | `E382.5_N5466_P1S_ready.3mf` | 11.7 h | 288 g | 93 mm | 4 | 4 |
| E3 | `E383_N5466_P1S_ready.3mf` | 12.2 h | 304 g | 89 mm | 2 | 0 |
| A4 | `E381_N5465.5_P1S_ready.3mf` | 7.7 h | 173 g | 32 mm | 4 | 2 |
| B4 | `E381.5_N5465.5_P1S_ready.3mf` | 11.9 h | 245 g | 65 mm | 4 | 6 |
| C4 | `E382_N5465.5_P1S_ready.3mf` | 12.5 h | 300 g | 92 mm | 4 | 7 |
| D4 | `E382.5_N5465.5_P1S_ready.3mf` | 11.6 h | 285 g | 92 mm | 4 | 1 |
| E4 | `E383_N5465.5_P1S_ready.3mf` | 11.9 h | 267 g | 78 mm | 2 | 0 |
| A5 | `E381_N5465_P1S_ready.3mf` | 10.5 h | 216 g | 56 mm | 4 | 0 |
| B5 | `E381.5_N5465_P1S_ready.3mf` | 11.8 h | 252 g | 61 mm | 4 | 0 |
| C5 | `E382_N5465_P1S_ready.3mf` | 12.3 h | 287 g | 91 mm | 4 | 0 |
| D5 | `E382.5_N5465_P1S_ready.3mf` | 12.0 h | 288 g | 96 mm | 4 | 4 |
| E5 | `E383_N5465_P1S_ready.3mf` | 12.2 h | 258 g | 79 mm | 2 | 0 |
| A6 | `E381_N5464.5_P1S_ready.3mf` | 11.1 h | 249 g | 72 mm | 4 | 0 |
| B6 | `E381.5_N5464.5_P1S_ready.3mf` | 12.4 h | 259 g | 77 mm | 4 | 0 |
| C6 | `E382_N5464.5_P1S_ready.3mf` | 11.1 h | 254 g | 85 mm | 4 | 0 |
| D6 | `E382.5_N5464.5_P1S_ready.3mf` | 12.5 h | 260 g | 79 mm | 4 | 12 |
| E6 | `E383_N5464.5_P1S_ready.3mf` | 11.0 h | 232 g | 57 mm | 2 | 2 |
| **Σ** | | **343.8 h** | **7706 g** | max 96 mm | **98** | 103 (99 printed) |

- **Range:** 7.7 to 13.3 h and 173 to 304 g per tile. A tile is 159 to 475 layers.
- **Keys** counts the keys for the tile's inner east and north edges, so each key is counted once.
- **Terrain-only tiles (13):** A1, B1, A5, B5, C5, A6, B6, C6 and E1–E5 have no reconstruction building (only
  terrain, roads, streams). A1–A4 are the low Bruchhof / Homburg side (≈ 32 mm tall).

## Bambu Lab H2S

For an H2S, print `<id>_H2S_ready.3mf` instead: same mesh and settings, stock *Bambu Lab H2S 0.4 nozzle* profile,
*0.20mm Standard @BBL H2S* + the changes below, *Bambu PETG Basic @BBL H2S*, Textured PEI, tile centred on the
340 × 320 mm plate (X 61.3–278.7, Y 51.3–268.7). All 30 tiles: **338.2 h, 7.71 kg** (P1S: 343.8 h). The PETG flow
rate, not the printer, limits the speed. Numbers per tile (Bambu Studio 02.08 CLI) are also in `h2s.json`.

| Tile | File | Time | PETG |
|---|---|---|---|
| A1 | `E381_N5467_H2S_ready.3mf` | 8.7 h | 198 g |
| B1 | `E381.5_N5467_H2S_ready.3mf` | 10.8 h | 241 g |
| C1 | `E382_N5467_H2S_ready.3mf` | 12.5 h | 273 g |
| D1 | `E382.5_N5467_H2S_ready.3mf` | 11.5 h | 263 g |
| E1 | `E383_N5467_H2S_ready.3mf` | 11.6 h | 262 g |
| A2 | `E381_N5466.5_H2S_ready.3mf` | 9.0 h | 201 g |
| B2 | `E381.5_N5466.5_H2S_ready.3mf` | 11.3 h | 244 g |
| C2 | `E382_N5466.5_H2S_ready.3mf` | 13.0 h | 296 g |
| D2 | `E382.5_N5466.5_H2S_ready.3mf` | 12.5 h | 295 g |
| E2 | `E383_N5466.5_H2S_ready.3mf` | 12.4 h | 282 g |
| A3 | `E381_N5466_H2S_ready.3mf` | 8.1 h | 184 g |
| B3 | `E381.5_N5466_H2S_ready.3mf` | 12.2 h | 253 g |
| C3 | `E382_N5466_H2S_ready.3mf` | 11.3 h | 293 g |
| D3 | `E382.5_N5466_H2S_ready.3mf` | 11.3 h | 289 g |
| E3 | `E383_N5466_H2S_ready.3mf` | 11.9 h | 306 g |
| A4 | `E381_N5465.5_H2S_ready.3mf` | 7.5 h | 173 g |
| B4 | `E381.5_N5465.5_H2S_ready.3mf` | 11.8 h | 246 g |
| C4 | `E382_N5465.5_H2S_ready.3mf` | 12.2 h | 301 g |
| D4 | `E382.5_N5465.5_H2S_ready.3mf` | 11.4 h | 285 g |
| E4 | `E383_N5465.5_H2S_ready.3mf` | 11.8 h | 267 g |
| A5 | `E381_N5465_H2S_ready.3mf` | 10.4 h | 216 g |
| B5 | `E381.5_N5465_H2S_ready.3mf` | 11.6 h | 252 g |
| C5 | `E382_N5465_H2S_ready.3mf` | 12.1 h | 287 g |
| D5 | `E382.5_N5465_H2S_ready.3mf` | 11.8 h | 289 g |
| E5 | `E383_N5465_H2S_ready.3mf` | 12.1 h | 257 g |
| A6 | `E381_N5464.5_H2S_ready.3mf` | 10.9 h | 249 g |
| B6 | `E381.5_N5464.5_H2S_ready.3mf` | 12.2 h | 260 g |
| C6 | `E382_N5464.5_H2S_ready.3mf` | 10.9 h | 254 g |
| D6 | `E382.5_N5464.5_H2S_ready.3mf` | 12.5 h | 261 g |
| E6 | `E383_N5464.5_H2S_ready.3mf` | 10.9 h | 231 g |
| **Σ** | | **338.2 h** | **7.71 kg** |

## Assembly

- **Recesses:** every tile has bowtie recesses on the bottom, 2 per **inner** edge, at ¼ and ¾ of the edge. The
  outer border has none: corner tiles have 4 recesses, edge tiles 6 and inner tiles 8.
- **Keys:** `keys/bowtie_key.stl` is 1.85 mm thick with 0.15 mm clearance. Print 98 of them, plus spares, in
  PETG: about 0.5 g each, many per plate.
- **Join:** lay the tiles upside down by label (A1 at the north-west, E6 at the south-east) and press a key into each
  pair of recesses. Glue (PETG: CA or epoxy) is optional.

## Settings (inside each ready 3MF; checked with the Bambu Studio 02.08 CLI)

- **Printer and plate:** P1S 0.4 nozzle, Textured PEI Plate. **Filament:** Bambu PETG Basic, white #FFFFFF, slot 1.
- **Process:** 0.20mm Standard @BBL X1C, with these changes: *Füllmuster* Blitz (lightning) 10 %, 3 *Wandschleifen*
  (wall loops), 6 top layers / 1.2 mm, prime tower off.
- **Supports and brim:** supports off and no brim. Everything is a heightfield with vertical walls.
- **Placement:** each tile is centred at plate X/Y 19.3–236.7 mm, clear of the front-left exclusion zone (stock
  profile). The tallest tile (96 mm) is far below the 250 mm build height.
- **One object per tile:** each tile is one object made of several parts: *Gelaende* plus *Gebaeude 1789 (n)* for
  the turned building grids. All parts are on slot 1, and the slicer unions them.
- **Material saver:** not applied. The heaviest tile is 304 g (E3), far below the 500 g threshold. The lightning
  infill already leaves the block hollow: sparse infill is about 95 g of it, walls 109 g and bridges 48 g. A pocket
  in the underside would need a ~200 mm bridge or supports.

## Rebuild

```bash
# reconstruction export (saar-lidar-explorer-v2/zones/schloss-karlsberg)
pnpm run export:explorer -- --out <d> && pnpm run export:print -- --in <d>/buildings.glb --out <d>
# tiles + previews + index.json (≈ 12 min), then the Bambu CLI slices (sequential, ≈ 11 min)
cd pipeline
uv run python print_recon_tiles.py --series karlsberg-2300 --recon <d>
uv run python print_recon_tiles.py --series karlsberg-2300 --slice-only
```

Use `--tiles C3 D6` for single tiles (labels or ids). The datum is frozen in `index.json` (`setDatum_m`), so
rebuilt tiles keep joining the old ones. The config is `[series.karlsberg-2300]` + `[recon.karlsberg-2300]` in
`pipeline/print3d.toml`.

**Viewer data:** `preview/<id>.glb` (≤ 150 k triangles; nodes *terrain* and *buildings*; tile mm frame written
Y-up, see `index.json` `previewFrame`) and `index.json` (`label`, `col`/`row`, `print`, `buildings`, `totals`,
`layoutUTM`, `model_mm`).

Sources: LVGL-SL DGM1 2025 (dl-de/by-2-0), OSM (ODbL), the Schloss Karlsberg 1789 reconstruction (hypothesis, Saar
LiDAR Explorer). *Schauen, nicht graben.*
