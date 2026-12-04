# Schloss Karlsberg 1:5400 – one plate, Bambu Lab P1S

**Print this:**

- **one colour:** `karlsberg-5400_1farbig_P1S_ready.3mf` (7.0 h, 176 g). Roads are 0.2 mm ridges and streams
  0.4 mm grooves in the terrain itself.
- **four colours (AMS):** `karlsberg-5400_P1S_ready.3mf` (14.7 h, 239 g). Map slots 1–4 to your spools in the print
  dialog.

Both are Bambu Studio projects with every setting inside. Open one, click *Druckplatte slicen*, then *Drucken*.

**Bambu Lab H2S:** use the `_H2S_ready.3mf` file of the same name instead (stock H2S 0.4 profile, model centred on
the 340 × 320 mm plate). See *H2S* below.

## What it shows

- **Window:** 930 × 1190 m (E 381440–382370, N 5465670–5466860). It covers exactly the Karlsberger Hof in the valley
  (west) and the castle ridge, from the Chevau-leger-Kaserne (south) to the Lazarett (north).
- **Size:** 172.2 × 220.4 mm, z 4 to ≈ 38 mm (191 layers). Scale 1:5400, height ×1.5 for terrain and buildings.
  The datum (244 m NHN) sits at the 4 mm base. "KARLSBERG" is mirror-engraved on the bottom.
- **Terrain:** the 1 m LiDAR DGM (LVGL-SL ALS 2025), with one vertex per DGM cell (0.185 mm). It has no buildings
  of today: Bruchhof's houses and streets are left out. Only its levelled plots remain in the terrain at the
  north-west edge.

| Slot | Part | Colour | Content |
|---|---|---|---|
| 1 | Gelaende | green `#5E7F45` | LiDAR terrain |
| 2 | Schloss 1789 | ivory `#E9E3D3` | the explorer's reconstruction (a hypothesis): Corps de logis, wings, Orangerie, Marstall, Reithalle, Jägerhaus, Lazarett, Kasernen, and the Baumagazin = today's **Karlsberger Hof** with the Meierei; 66 of 70 buildings. 4 thin walls (< 0.8 mm) are dropped, e.g. the garden wall of the Hofgärtnerei |
| 3 | Strassen | sand `#B9A27D` | OSM main road (1.0 mm) and forest tracks (0.6 mm) |
| 4 | Wasser | blue `#3F7FBF` | OSM streams + the pond outflow |

The Corps de logis prints 3.3 × 7.4 mm. The castle comes from 0.4 m grids (0.07 mm), one per wall direction and
turned by that angle (15 directions, −22° to +20°). Walls are flat, with no stair steps, and roofs keep their ridges.
The castle has 3 parts, "Schloss 1789" and "Schloss 1789 (2)/(3)", because the slicer joins overlapping parts.

**Small blocks on or beside roads** are 1789 buildings, not errors: the Wachhäuser at the Ehrenhof and at the
valley entrance, the Carlsdorf houses beside the main road, and the Marstall, Jägerhaus and Cavaliershaus where
forest tracks run today. Today's road stops at them.

## Settings (inside the ready 3MF; checked with the Bambu Studio 02.08 CLI)

- **Printer and plate:** P1S 0.4 nozzle, Textured PEI Plate.
- **Process:** 0.20mm Standard @BBL X1C, with these changes: lightning infill 10 %, 3 walls, 6 top layers / 1.2 mm.
- **Colour changes:** prime tower off (no room beside the tile), flush into infill on.
- **Supports and brim:** supports off and no brim. Nothing needs support: every surface is a heightfield with
  vertical walls.
- **Placement:** the model is centred at plate X 41.9–214.1 and Y 17.8–238.2. Measured in the G-code, that is clear
  of the front-left exclusion zone and the load line.
- **Smooth PEI plate:** change the plate type in the top bar before slicing.

## Variants (stock P1S, settings above)

| Colours | How | Time | Filament | Changes |
|---|---|---|---|---|
| 4 (`_P1S_ready`) | – | 14.7 h | 239 g | 315 |
| 3 | set "Wasser" to slot 3 | 13.7 h | 227 g | 269 |
| 2 | castle, roads and water all on slot 2 | 11.1 h | 208 g | 153 |
| 1 (`_1farbig_P1S_ready`) | separate file: roads as ridges, streams as grooves | 7.0 h | 176 g | 0 |

**Keep the part order** (Gelaende, Strassen, Wasser, Schloss): in Bambu Studio the later part wins where parts
overlap.

## H2S

Same mesh and settings, stock *Bambu Lab H2S 0.4 nozzle* + *0.20mm Standard @BBL H2S*, the H2S filament presets,
Textured PEI, model at plate X 83.9–256.1, Y 49.8–270.2 (Bambu Studio 02.08 CLI):

| File | Colours | Material | Time | Filament |
|---|---|---|---|---|
| `karlsberg-5400_1farbig_PETG_H2S_ready.3mf` | 1 | PETG | 8.1 h | 169 g |
| `karlsberg-5400_1farbig_H2S_ready.3mf` | 1 | PLA | 6.7 h | 176 g |
| `karlsberg-5400_H2S_ready.3mf` | 4 (AMS) | PLA | 13.5 h | 271 g (178 / 35 / 48 / 10 g), 315 changes |

- The 4-colour print uses ≈ 30 g more than on the P1S: the H2S purges more filament at each colour change.
- The two one-colour files use the **monotonic** top surface pattern. With the stock *monotonic line*, Bambu Studio
  02.08 fails to slice this model on the H2S plate ("Infill failed").
- Rebuild: `python3 tools/make_h2s_ready.py --only karlsberg-5400 karlsberg-5400_1farbig karlsberg-5400_1farbig_PETG`.

## Rebuild

1. In saar-lidar-explorer-v2, `zones/schloss-karlsberg`:
   `pnpm run export:explorer -- --out <d> && pnpm run export:print -- --in <d>/buildings.glb --out <d>`
2. In saar-lidar-explorer, `pipeline`:
   `uv run python print_showpiece.py --series karlsberg-5400 --recon <d> --slice` (add `--mono` for one colour)

## Sources

- DGM: © GeoBasis-DE/LVGL-SL (2026), dl-de/by-2-0
- Roads and water: © OpenStreetMap contributors (ODbL)
- The reconstruction is a hypothesis, not a finding. Schauen, nicht graben.
