#!/usr/bin/env python3
"""Make Bambu Lab H2S ready projects for every series in print/ and point the preview site at them.

Series with `*_P1S_ready.3mf` files (karlsberg-2300, karlsberg-5400) copy the settings from those; the other series
(mesh-only tiles) get DEFAULT_OVERRIDES in the series' material (index.json filament.material). Every tiled series
also gets one plate of bowtie keys (keysNeeded + 10 %). Afterwards index.json (files.ready3mf, print, totals) is
switched to the H2S results, keeping the P1S values as *_p1s.

For each `<stem>_P1S_ready.3mf` this script
  1. takes the mesh-only `<stem>.3mf` (same geometry, same parts and filament slots),
  2. centres it on the H2S plate (340 x 320 mm, no exclusion area),
  3. slices it with the Bambu Studio CLI using the stock H2S profiles
     ("Bambu Lab H2S 0.4 nozzle", "0.20mm Standard @BBL H2S", "<filament> @BBL H2S") plus the same process
     changes as the P1S file (read from its project settings: lightning infill, walls, top layers, prime tower …),
  4. writes `<stem>_H2S_ready.3mf`, a Bambu Studio project linked to the H2S system presets, and
  5. records time / grams / layers per file in `print/<series>/h2s.json`.

Only the standard library and Bambu Studio are needed:

    python3 tools/make_h2s_ready.py                  # all series, all files
    python3 tools/make_h2s_ready.py --only E382_N5466 karlsberg-5400_1farbig keys saarpfalz-9200
    python3 tools/make_h2s_ready.py --index-only     # only rewrite index.json from h2s.json
    python3 tools/make_h2s_ready.py --skip-done      # keep files already in h2s.json

The Bambu Studio CLI runs one file at a time (it is memory hungry on the 50 MB tile meshes).
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import zipfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRINT = ROOT / "print"
BAMBU = Path(os.environ.get("BAMBU_STUDIO", "/Applications/BambuStudio.app/Contents/MacOS/BambuStudio"))
PROFILES = Path(str(BAMBU).replace("MacOS/BambuStudio", "Resources/profiles/BBL"))

PRINTER = "Bambu Lab H2S 0.4 nozzle"
PROCESS = "0.20mm Standard @BBL H2S"
PLATE = (340.0, 320.0)          # H2S printable_area
HEIGHT = 340.0                  # H2S printable_height
BED = "Textured PEI Plate"
# process keys always carried over from the P1S project (besides its different_settings_to_system list)
ALWAYS = ("enable_support", "brim_type", "enable_prime_tower", "flush_into_infill")
# Bambu Studio 02.08.02.61 fails the karlsberg-5400 showpiece on the H2S plate with the stock top surface pattern
# ("monotonicline": "ZFiller: encounter idx from clip" -> "Infill failed"); plain monotonic slices. Used only as a
# fallback when the stock settings fail, and then recorded in the project as a change from the system preset.
FALLBACK = {"top_surface_pattern": "monotonic"}


# ---------------------------------------------------------------------------- profiles
def profiles_index(root: Path) -> dict:
    idx = {}
    for sub in ("machine", "process", "filament"):
        for f in (root / sub).rglob("*.json"):
            try:
                j = json.loads(f.read_text())
            except (ValueError, UnicodeDecodeError):
                continue
            if "name" in j:
                idx[(sub, j["name"])] = j
    return idx


def flat(idx: dict, sub: str, name: str) -> dict:
    j = idx.get((sub, name))
    if j is None:
        raise SystemExit(f"Bambu profile not found: {sub}/{name}")
    inc = {}
    for nm in ([j["include"]] if isinstance(j.get("include"), str) else j.get("include", [])):
        r = flat(idx, sub, nm)
        inc.update({k: v for k, v in r.items() if k not in ("name", "instantiation", "type", "from", "setting_id")})
    o = {**(flat(idx, sub, j["inherits"]) if j.get("inherits") else {}), **inc, **j}
    o.pop("inherits", None)
    o.pop("include", None)
    return o


def h2s_filament(name: str) -> str:
    """'Bambu PETG Basic @BBL X1C' -> 'Bambu PETG Basic @BBL H2S'."""
    return re.sub(r"@BBL .*$", "@BBL H2S", name)


# ---------------------------------------------------------------------------- 3MF helpers
def read_zip(path: Path) -> dict[str, bytes]:
    with zipfile.ZipFile(path) as z:
        return {n: z.read(n) for n in z.namelist()}


def write_zip(path: Path, items: dict[str, bytes]) -> None:
    tmp = path.with_name(path.name + ".part")
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as z:
        for name, b in items.items():
            z.writestr(name, b)
    os.replace(tmp, path)


VERTEX = re.compile(rb'<vertex x="([-\d.eE]+)" y="([-\d.eE]+)" z="([-\d.eE]+)"')


def recentre(src: Path, dst: Path, whole: bool = False) -> dict:
    """Copy the mesh-only 3MF with its build item(s) moved to the centre of the H2S plate. The bounding box is
    taken over all vertices plus the build offsets (several items: whole=True, e.g. the keys plate)."""
    items = read_zip(src)
    model = items["3D/3dmodel.model"]
    if re.search(rb"<component [^>]*transform=", model):
        raise SystemExit(f"{src.name}: component transforms are not supported")
    xs0 = ys0 = zs0 = float("inf")
    xs1 = ys1 = zs1 = float("-inf")
    for m in VERTEX.finditer(model):
        x, y, z = float(m.group(1)), float(m.group(2)), float(m.group(3))
        xs0, xs1 = min(xs0, x), max(xs1, x)
        ys0, ys1 = min(ys0, y), max(ys1, y)
        zs0, zs1 = min(zs0, z), max(zs1, z)
    offs = [[float(x) for x in t.split()][9:12]
            for t in re.findall(rb'<item objectid="\d+" transform="([^"]*)"', model)]
    if not offs:
        raise SystemExit(f"{src.name}: no build item with a transform")
    xs0, xs1 = xs0 + min(o[0] for o in offs), xs1 + max(o[0] for o in offs)
    ys0, ys1 = ys0 + min(o[1] for o in offs), ys1 + max(o[1] for o in offs)
    zs0, zs1 = zs0 + min(o[2] for o in offs), zs1 + max(o[2] for o in offs)
    w, h, ht = xs1 - xs0, ys1 - ys0, zs1 - zs0
    if w > PLATE[0] or h > PLATE[1] or ht > HEIGHT:
        raise SystemExit(f"{src.name}: {w:.1f} x {h:.1f} x {ht:.1f} mm does not fit the H2S")
    tx, ty = (PLATE[0] - w) / 2 - xs0, (PLATE[1] - h) / 2 - ys0
    builds = re.findall(rb'<item objectid="\d+" transform="[^"]*"', model)
    if len(builds) != 1 and not whole:
        raise SystemExit(f"{src.name}: expected one build item, found {len(builds)}")

    def shift(m: re.Match) -> bytes:
        v = [float(x) for x in m.group(2).split()]
        v[9], v[10], v[11] = v[9] + tx, v[10] + ty, v[11] - zs0
        return m.group(1) + b'transform="' + " ".join(f"{x:.4f}" for x in v).encode() + b'"'
    items["3D/3dmodel.model"] = re.sub(rb'(<item objectid="\d+" )transform="([^"]*)"', shift, model)
    write_zip(dst, items)
    return {"size_mm": [round(w, 1), round(h, 1), round(ht, 1)],
            "plate_xy_mm": [round(tx + xs0, 2), round(ty + ys0, 2), round(tx + xs1, 2), round(ty + ys1, 2)]}


# ---------------------------------------------------------------------------- P1S project -> H2S settings
def p1s_settings(ready: Path) -> dict:
    j = json.loads(read_zip(ready)["Metadata/project_settings.config"])
    keys = [k for k in (j.get("different_settings_to_system") or [""])[0].split(";") if k]
    over = {k: j[k] for k in (*keys, *ALWAYS) if k in j}
    return {"overrides": over, "changed": sorted(set(keys)),
            "filaments": [h2s_filament(f) for f in j["filament_settings_id"]],
            "colours": list(j["filament_colour"])}


def setting_files(idx: dict, cfg: dict, work: Path, link: bool) -> tuple[str, str]:
    work.mkdir(parents=True, exist_ok=True)
    mach = flat(idx, "machine", PRINTER)
    proc = {**flat(idx, "process", PROCESS), **cfg["overrides"], "curr_bed_type": BED}
    if link:
        mach["inherits"], proc["inherits"] = PRINTER, PROCESS
    (work / "machine.json").write_text(json.dumps(mach))
    (work / "process.json").write_text(json.dumps(proc))
    fils = []
    for i, (name, colour) in enumerate(zip(cfg["filaments"], cfg["colours"])):
        fil = {**flat(idx, "filament", name), "filament_colour": [colour]}
        if link:
            fil["inherits"] = name
        f = work / f"fil{i}.json"
        f.write_text(json.dumps(fil))
        fils.append(str(f))
    return f"{work / 'machine.json'};{work / 'process.json'}", ";".join(fils)


def run(cmd: list[str]) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, capture_output=True, text=True, timeout=3600)


def slice_check(idx: dict, cfg: dict, model: Path, work: Path) -> dict:
    settings, fils = setting_files(idx, cfg, work, link=False)
    out = work / "out"
    out.mkdir(parents=True)
    t = time.time()
    r = run([str(BAMBU), "--load-settings", settings, "--load-filaments", fils, "--slice", "0",
             "--outputdir", str(out), "--export-3mf", "sliced.3mf", str(model)])
    res = json.loads((out / "result.json").read_text()) if (out / "result.json").exists() else {}
    gcode = out / "plate_1.gcode"
    if r.returncode != 0 or not gcode.exists():
        msgs = [ln for ln in (r.stdout + r.stderr).splitlines() if "error" in ln.lower()][:6]
        raise RuntimeError(f"slice failed (exit {r.returncode}): {msgs or res}")
    g = gcode.read_text()
    grams = re.search(r"^; total filament weight \[g\] : ([\d.,]+)", g, re.M)
    plate = (res.get("sliced_plates") or [{}])[0]
    return {"time_h": round(plate.get("total_predication", 0) / 3600, 2),
            "filament_g": [float(v) for v in grams.group(1).split(",")] if grams else None,
            "layers": g.count("; CHANGE_LAYER"),
            "filament_changes": plate.get("filament_change_times"),
            "warning": plate.get("warning_message", ""), "slice_s": round(time.time() - t)}


def export_ready(idx: dict, cfg: dict, model: Path, dst: Path, work: Path) -> None:
    settings, fils = setting_files(idx, cfg, work, link=True)
    out = work / "out"
    out.mkdir(parents=True)
    r = run([str(BAMBU), "--load-settings", settings, "--load-filaments", fils, "--outputdir", str(out),
             "--export-3mf", "ready.3mf", str(model)])
    if r.returncode != 0 or not (out / "ready.3mf").exists():
        raise RuntimeError(f"export failed (exit {r.returncode})")
    items = read_zip(out / "ready.3mf")
    j = json.loads(items["Metadata/project_settings.config"])
    n = len(cfg["filaments"])
    # the CLI leaves the preset links empty: set them like a project saved in the GUI
    j["inherits_group"] = [PROCESS] + cfg["filaments"] + [PRINTER]
    j["different_settings_to_system"] = [";".join(cfg["changed"])] + [""] * n + [""]
    items["Metadata/project_settings.config"] = json.dumps(j, indent=4).encode()
    write_zip(dst, items)


def studio_version() -> str | None:
    plist = BAMBU.parent.parent / "Info.plist"
    m = re.search(r"<key>CFBundleShortVersionString</key>\s*<string>([^<]+)</string>", plist.read_text()) \
        if plist.exists() else None
    return m.group(1) if m else None


# ---------------------------------------------------------------------------- series without a P1S project
# The settings of every ready file (README "Print settings"): used where no P1S project exists to copy them from.
DEFAULT_OVERRIDES = {"sparse_infill_pattern": "lightning", "sparse_infill_density": "10%", "wall_loops": "3",
                     "top_shell_layers": "6", "top_shell_thickness": "1.2", "enable_prime_tower": "0",
                     "enable_support": "0", "brim_type": "no_brim"}
FILAMENT = {"PETG": "Bambu PETG Basic @BBL H2S", "PLA": "Bambu PLA Basic @BBL H2S"}
KEY_STL = "keys/bowtie_key.stl"
KEY_GAP_MM = 6.0


def default_cfg(material: str, colour: str = "#FFFFFF") -> dict:
    over = dict(DEFAULT_OVERRIDES)
    return {"overrides": over, "changed": sorted(k for k in over if k not in ("enable_support", "brim_type")),
            "filaments": [FILAMENT[material]], "colours": [colour]}


def read_stl(path: Path) -> list[tuple[float, ...]]:
    import struct
    b = path.read_bytes()
    n = struct.unpack("<I", b[80:84])[0]
    return [struct.unpack("<9f", b[84 + i * 50 + 12: 84 + i * 50 + 48]) for i in range(n)]


def keys_3mf(stl: Path, count: int, dst: Path) -> None:
    """`count` bowtie keys as separate objects in a grid (one plate), as a mesh-only 3MF."""
    tris = read_stl(stl)
    pts = [(t[i], t[i + 1], t[i + 2]) for t in tris for i in (0, 3, 6)]
    verts = sorted(set(pts))
    vid = {v: i for i, v in enumerate(verts)}
    x0, y0 = min(v[0] for v in verts), min(v[1] for v in verts)
    w = max(v[0] for v in verts) - x0 + KEY_GAP_MM
    h = max(v[1] for v in verts) - y0 + KEY_GAP_MM
    cols = int((PLATE[0] - 40) // w)
    vx = "".join(f'<vertex x="{v[0] - x0:.4f}" y="{v[1] - y0:.4f}" z="{v[2]:.4f}"/>' for v in verts)
    tx = "".join(f'<triangle v1="{vid[t[0:3]]}" v2="{vid[t[3:6]]}" v3="{vid[t[6:9]]}"/>' for t in tris)
    objs, build = [], []
    for k in range(count):
        objs.append(f'<object id="{k + 1}" type="model" name="Schluessel {k + 1}"><mesh><vertices>{vx}</vertices>'
                    f'<triangles>{tx}</triangles></mesh></object>')
        build.append(f'<item objectid="{k + 1}" transform="1 0 0 0 1 0 0 0 1 {(k % cols) * w:.3f} '
                     f'{(k // cols) * h:.3f} 0"/>')
    model = ('<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" '
             'xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>' + "".join(objs) +
             "</resources><build>" + "".join(build) + "</build></model>")
    write_zip(dst, {
        "[Content_Types].xml": b'<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats'
                               b'.org/package/2006/content-types"><Default Extension="rels" ContentType="application/'
                               b'vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType'
                               b'="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>',
        "_rels/.rels": b'<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.'
                       b'org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="'
                       b'http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>',
        "3D/3dmodel.model": model.encode()})


# ---------------------------------------------------------------------------- jobs
def series_material(doc: dict) -> str:
    m = str((doc.get("filament") or {}).get("material") or "PLA").upper()
    return m if m in FILAMENT else "PLA"


def jobs() -> list[dict]:
    """Every file to make: (series dir, stem, mesh source or keys count, settings, destination)."""
    out = []
    for series in sorted(p for p in PRINT.iterdir() if p.is_dir()):
        readies = sorted(series.glob("*_P1S_ready.3mf"))
        for ready in readies:
            stem = ready.name.removesuffix("_P1S_ready.3mf")
            out.append({"series": series, "stem": stem, "src": series / f"{stem}.3mf",
                        "dst": series / f"{stem}_H2S_ready.3mf", "cfg": lambda r=ready: p1s_settings(r)})
        ip = series / "index.json"
        if not ip.exists():
            continue
        doc = json.loads(ip.read_text())
        material = series_material(doc)
        colour = (doc.get("bambu") or {}).get("colour") or "#FFFFFF"
        if not readies:
            for t in doc["tiles"]:
                f = (t.get("files") or {}).get("3mf")
                if f:
                    out.append({"series": series, "stem": t["id"], "src": series / f,
                                "dst": series / f"{t['id']}_H2S_ready.3mf",
                                "cfg": lambda m=material, c=colour: default_cfg(m, c)})
        need = doc.get("keysNeeded") or (doc.get("totals") or {}).get("keys") or 0
        if need and (series / KEY_STL).exists():
            n = need + max(4, round(need * 0.1))           # + 10 % spares
            out.append({"series": series, "stem": "keys", "keys": n, "src": series / KEY_STL,
                        "dst": series / f"keys/bowtie_keys_{n}x_H2S_ready.3mf",
                        "cfg": lambda m=material, c=colour: default_cfg(m, c)})
    return out


# ---------------------------------------------------------------------------- index.json (preview site)
def update_index(series: Path, log: dict) -> None:
    """Point the preview site at the H2S files: files.ready3mf, print and totals become the H2S values; the P1S
    values (if any) are kept as files.ready3mf_p1s / print_p1s / totals_p1s / bambu_p1s."""
    ip = series / "index.json"
    if not ip.exists():
        return
    doc = json.loads(ip.read_text())
    files = log["files"]
    for t in doc["tiles"]:
        r = files.get(t["id"])
        if not r:
            continue
        f = t.setdefault("files", {})
        if f.get("ready3mf", "").endswith("_P1S_ready.3mf"):
            f["ready3mf_p1s"] = f["ready3mf"]
        f["ready3mf"] = r["file"]
        old = t.get("print") or {}
        if old and "print_p1s" not in t and old.get("printer") != PRINTER:
            t["print_p1s"] = old
        t["print"] = {"time_h": r["time_h"], "filament_g": round(sum(r["filament_g"] or [0]), 2),
                      "layers": r["layers"], "keys": old.get("keys", t.get("keys")), "printer": PRINTER}
    tiles = [t for t in doc["tiles"] if t["id"] in files]
    if (doc.get("totals") and "totals_p1s" not in doc and doc["totals"].get("time_h")
            and doc["totals"].get("printer") != PRINTER):
        doc["totals_p1s"] = doc["totals"]
    done = len(tiles) == len(doc["tiles"])
    doc["totals"] = {"tiles": len(doc["tiles"]), "sliced": len(tiles),
                     "time_h": round(sum(t["print"]["time_h"] for t in tiles), 2) if done else None,
                     "filament_g": round(sum(t["print"]["filament_g"] for t in tiles), 1) if done else None,
                     "keys": (doc.get("totals") or {}).get("keys", doc.get("keysNeeded")),
                     "printer": PRINTER,
                     "note": "sums of the Bambu Studio CLI slices for the Bambu Lab H2S (tools/make_h2s_ready.py)"}
    if "keys" in files:
        doc["totals"]["keysPlate"] = {k: files["keys"][k] for k in ("file", "time_h", "filament_g", "count")}
    if doc.get("bambu") and "bambu_p1s" not in doc and doc["bambu"].get("printer") != PRINTER:
        doc["bambu_p1s"] = doc["bambu"]
    doc["bambu"] = {"printer": PRINTER, "process": PROCESS, "filament": log.get("filament"), "bed": BED,
                    "file": "<id>_H2S_ready.3mf (Bambu Studio project, every setting inside)"}
    ip.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")


# ---------------------------------------------------------------------------- main
def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--only", nargs="*", help="stems or series to do (e.g. E382_N5466 karlsberg-5400 keys)")
    ap.add_argument("--skip-done", action="store_true", help="skip files already in h2s.json with a ready file")
    ap.add_argument("--index-only", action="store_true", help="only rewrite index.json from h2s.json")
    args = ap.parse_args()
    if not BAMBU.exists():
        raise SystemExit(f"Bambu Studio not found at {BAMBU} (set BAMBU_STUDIO)")
    idx = profiles_index(PROFILES)
    for name in (PRINTER, PROCESS, *FILAMENT.values()):
        if not any(k[1] == name for k in idx):
            raise SystemExit(f"profile {name!r} missing: update Bambu Studio")

    todo = jobs()
    if args.only:
        todo = [j for j in todo if j["stem"] in args.only or j["series"].name in args.only]
    touched = {j["series"] for j in todo}
    for j in [] if args.index_only else todo:
        series, stem, dst = j["series"], j["stem"], j["dst"]
        log_path = series / "h2s.json"
        log = json.loads(log_path.read_text()) if log_path.exists() else {
            "printer": PRINTER, "process": PROCESS, "bed": BED, "files": {}}
        if args.skip_done and stem in log["files"] and dst.exists():
            continue
        if not j["src"].exists():
            print(f"  ! {series.name}/{stem}: {j['src'].name} missing, skipped")
            continue
        cfg = j["cfg"]()
        t0 = time.time()
        with tempfile.TemporaryDirectory() as td:
            work = Path(td)
            if "keys" in j:
                keys_3mf(j["src"], j["keys"], work / "mesh.3mf")
                place = {**recentre(work / "mesh.3mf", work / "model.3mf", whole=True), "count": j["keys"]}
            else:
                place = recentre(j["src"], work / "model.3mf")
            try:
                res = slice_check(idx, cfg, work / "model.3mf", work / "slice")
            except RuntimeError as e:
                print(f"  . {series.name}/{stem}: {e}; retrying with {FALLBACK}", flush=True)
                cfg["overrides"].update(FALLBACK)
                cfg["changed"] = sorted({*cfg["changed"], *FALLBACK})
                res = slice_check(idx, cfg, work / "model.3mf", work / "slice2")
            dst.parent.mkdir(parents=True, exist_ok=True)
            export_ready(idx, cfg, work / "model.3mf", dst, work / "ready")
        log["files"][stem] = {"file": str(dst.relative_to(series)), **place, **res, "filaments": cfg["filaments"],
                              "colours": cfg["colours"], "changedFromStock": cfg["changed"],
                              "sliced": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")}
        log["filament"] = cfg["filaments"][0]
        log["bambuStudio"] = studio_version()
        log_path.write_text(json.dumps(log, indent=2, ensure_ascii=False) + "\n")
        g = res["filament_g"]
        print(f"  {series.name}/{stem}: {res['time_h']} h, {sum(g) if g else '?'} g, {res['layers']} layers"
              f"{', WARNING: ' + res['warning'] if res['warning'] else ''} [{time.time() - t0:.0f}s]", flush=True)
    for series in sorted(touched):
        if (series / "h2s.json").exists():
            update_index(series, json.loads((series / "h2s.json").read_text()))


if __name__ == "__main__":
    sys.exit(main())
