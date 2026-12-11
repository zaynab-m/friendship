#!/usr/bin/env python3
"""Verkleint alle foto's uit originelen/<map>/ naar images/<map>/ als WebP.

  python3 tools/verklein-fotos.py            alleen nieuwe of gewijzigde foto's
  python3 tools/verklein-fotos.py --alles    alles opnieuw

Maximaal 1600px breed/hoog. Metadata (locatie, datum, toestel) gaat er altijd uit.
Nodig: pip3 install pillow   (HEIC van de iPhone werkt op een Mac vanzelf)
"""
import subprocess
import sys
import tempfile
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow ontbreekt. Installeer het met: pip3 install pillow")

BASIS = Path(__file__).resolve().parent.parent
BRON, DOEL = BASIS / "originelen", BASIS / "images"
MAX, KWALITEIT = 1600, 80
SOORTEN = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff"}


def verklein(bron: Path, doel: Path) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        lees = bron
        if bron.suffix.lower() in {".heic", ".heif"}:
            lees = Path(tmp) / "foto.jpg"
            subprocess.run(
                ["sips", "-s", "format", "jpeg", str(bron), "--out", str(lees)],
                check=True, capture_output=True,
            )
        with Image.open(lees) as foto:
            foto = ImageOps.exif_transpose(foto)
            foto = foto.convert("RGBA" if "A" in foto.getbands() else "RGB")
            foto.thumbnail((MAX, MAX), Image.Resampling.LANCZOS)
            foto.info.clear()  # geen EXIF, dus ook geen GPS-locatie
            doel.parent.mkdir(parents=True, exist_ok=True)
            foto.save(doel, "WEBP", quality=KWALITEIT, method=6)


def main() -> None:
    alles = "--alles" in sys.argv
    fotos = sorted(p for p in BRON.rglob("*") if p.suffix.lower() in SOORTEN)
    if not fotos:
        sys.exit(f"Geen foto's gevonden. Zet ze in {BRON}/<map>/ en probeer opnieuw.")
    klaar = fouten = 0
    for bron in fotos:
        doel = DOEL / bron.relative_to(BRON).with_suffix(".webp")
        if not alles and doel.exists() and doel.stat().st_mtime >= bron.stat().st_mtime:
            continue
        try:
            verklein(bron, doel)
        except Exception as fout:
            fouten += 1
            print(f"MISLUKT  {bron.relative_to(BASIS)}: {fout}")
            continue
        klaar += 1
        print(f"{doel.relative_to(BASIS)}  "
              f"({bron.stat().st_size // 1024} kB -> {doel.stat().st_size // 1024} kB)")
    print(f"{klaar} foto('s) verkleind, {len(fotos) - klaar - fouten} waren al klaar, {fouten} mislukt.")
    sys.exit(1 if fouten else 0)


if __name__ == "__main__":
    main()
