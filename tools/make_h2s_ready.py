#!/usr/bin/env python3
"""Make Bambu Lab H2S versions of every `*_P1S_ready.3mf` in print/.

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
    python3 tools/make_h2s_ready.py --only E382_N5466 karlsberg-5400_1farbig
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


def recentre(src: Path, dst: Path) -> dict:
    """Copy the mesh-only 3MF with its build item moved to the centre of the H2S plate."""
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
    w, h, ht = xs1 - xs0, ys1 - ys0, zs1 - zs0
    if w > PLATE[0] or h > PLATE[1] or ht > HEIGHT:
        raise SystemExit(f"{src.name}: {w:.1f} x {h:.1f} x {ht:.1f} mm does not fit the H2S")
    tx, ty = (PLATE[0] - w) / 2 - xs0, (PLATE[1] - h) / 2 - ys0
    builds = re.findall(rb'<item objectid="\d+" transform="[^"]*"', model)
    if len(builds) != 1:
        raise SystemExit(f"{src.name}: expected one build item, found {len(builds)}")
    new = re.sub(rb'transform="[^"]*"', f'transform="1 0 0 0 1 0 0 0 1 {tx:.4f} {ty:.4f} {-zs0:.4f}"'.encode(),
                 builds[0])
    items["3D/3dmodel.model"] = model.replace(builds[0], new)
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


# ---------------------------------------------------------------------------- main
def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--only", nargs="*", help="stems to do (e.g. E382_N5466 karlsberg-5400)")
    ap.add_argument("--skip-done", action="store_true", help="skip files already in h2s.json with a ready file")
    args = ap.parse_args()
    if not BAMBU.exists():
        raise SystemExit(f"Bambu Studio not found at {BAMBU} (set BAMBU_STUDIO)")
    idx = profiles_index(PROFILES)
    for name in (PRINTER, PROCESS):
        if not any(k[1] == name for k in idx):
            raise SystemExit(f"profile {name!r} missing: update Bambu Studio")

    readies = sorted(PRINT.glob("*/*_P1S_ready.3mf"))
    if args.only:
        readies = [p for p in readies if p.name.removesuffix("_P1S_ready.3mf") in args.only]
    for ready in readies:
        series = ready.parent
        stem = ready.name.removesuffix("_P1S_ready.3mf")
        src, dst = series / f"{stem}.3mf", series / f"{stem}_H2S_ready.3mf"
        log_path = series / "h2s.json"
        log = json.loads(log_path.read_text()) if log_path.exists() else {
            "printer": PRINTER, "process": PROCESS, "bed": BED, "files": {}}
        if args.skip_done and stem in log["files"] and dst.exists():
            continue
        if not src.exists():
            print(f"  ! {series.name}/{stem}: mesh-only {src.name} missing, skipped")
            continue
        cfg = p1s_settings(ready)
        t0 = time.time()
        with tempfile.TemporaryDirectory() as td:
            work = Path(td)
            place = recentre(src, work / "model.3mf")
            try:
                res = slice_check(idx, cfg, work / "model.3mf", work / "slice")
            except RuntimeError as e:
                print(f"  . {series.name}/{stem}: {e}; retrying with {FALLBACK}", flush=True)
                cfg["overrides"].update(FALLBACK)
                cfg["changed"] = sorted({*cfg["changed"], *FALLBACK})
                res = slice_check(idx, cfg, work / "model.3mf", work / "slice2")
            export_ready(idx, cfg, work / "model.3mf", dst, work / "ready")
        log["files"][stem] = {"file": dst.name, **place, **res, "filaments": cfg["filaments"],
                              "colours": cfg["colours"], "changedFromStock": cfg["changed"],
                              "sliced": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")}
        log["bambuStudio"] = studio_version()
        log_path.write_text(json.dumps(log, indent=2, ensure_ascii=False) + "\n")
        g = res["filament_g"]
        print(f"  {series.name}/{stem}: {res['time_h']} h, {sum(g) if g else '?'} g, {res['layers']} layers"
              f"{', WARNING: ' + res['warning'] if res['warning'] else ''} [{time.time() - t0:.0f}s]", flush=True)


if __name__ == "__main__":
    sys.exit(main())
