from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any

from PIL import Image


# Standard-Portrait-Rahmen: blendet oben die "Current Plan"-Leiste
# und rechts die Stats-/Skill-Spalte grob aus.
DEFAULT_PORTRAIT_BOX: tuple[float, float, float, float] = (0.04, 0.08, 0.72, 0.96)

# Legacy-Aliases -> kanonische snake_case-Namen
LEGACY_ALIASES: dict[str, str] = {
    "bucciarati": "bruno_bucciarati",
    "caesar": "caesar_zeppeli",
    "giorno": "giorno_giovanna",
    "joseph_old": "old_joseph",
    "joseph_young": "young_joseph",
    "jotaro": "jotaro_kujo",
    "kakyoin": "kakyoin_noriaki",
    "shigechi": "shigechiyo",
    "stroheim": "rudol_von_stroheim",
    "tonio": "tonio_trussardi",
    "westwood": "vivano_westwood",
    "zeppeli": "will_a_zeppeli",
}


def canonical_key(stem: str) -> str:
    cleaned = stem.strip().lower()
    if cleaned.endswith("_2"):
        cleaned = cleaned[:-2]
    return LEGACY_ALIASES.get(cleaned, cleaned)


def load_crops(crops_path: Path | None) -> dict[str, dict[str, Any]]:
    if crops_path is None or not crops_path.exists():
        return {}
    raw = json.loads(crops_path.read_text(encoding="utf-8"))
    if not isinstance(raw, dict):
        raise ValueError(f"Expected JSON object in {crops_path}")
    return raw


def find_source_image(raw_dir: Path, key: str) -> Path | None:
    candidates = [
        raw_dir / f"{key}_2.png",
        raw_dir / f"{key}.png",
        raw_dir / f"{key}_2.jpg",
        raw_dir / f"{key}.jpg",
        raw_dir / f"{key}_2.webp",
        raw_dir / f"{key}.webp",
    ]
    for path in candidates:
        if path.exists():
            return path
    return None


def crop_normalized_box(
    img: Image.Image,
    box: tuple[float, float, float, float],
    output_size: int = 256,
) -> Image.Image:
    w, h = img.size
    x0, y0, x1, y1 = box

    left = max(0, min(w - 1, int(w * x0)))
    top = max(0, min(h - 1, int(h * y0)))
    right = max(left + 1, min(w, int(w * x1)))
    bottom = max(top + 1, min(h, int(h * y1)))

    cropped = img.crop((left, top, right, bottom)).convert("RGBA")

    # Quadratisch auf Canvas legen, damit nichts verzerrt wird
    side = max(cropped.width, cropped.height)
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    offset = ((side - cropped.width) // 2, (side - cropped.height) // 2)
    canvas.paste(cropped, offset)

    return canvas.resize((output_size, output_size), Image.Resampling.LANCZOS)


def collect_keys(raw_dir: Path, crops: dict[str, dict[str, Any]]) -> list[str]:
    keys: set[str] = set(crops.keys())
    for file_path in raw_dir.iterdir():
        if file_path.is_file() and file_path.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"}:
            keys.add(canonical_key(file_path.stem))
    return sorted(keys)


def build_avatars(
    raw_dir: Path,
    out_dir: Path,
    crops_path: Path | None,
    size: int = 256,
    use_overrides: bool = False,
) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    crops = load_crops(crops_path) if use_overrides else {}

    keys = collect_keys(raw_dir, load_crops(crops_path))
    built = 0
    missing = 0

    for key in keys:
        src = find_source_image(raw_dir, key)
        if src is None:
            print(f"[MISSING] {key}")
            missing += 1
            continue

        override = crops.get(key, {})
        box_cfg = override.get("box") if isinstance(override, dict) else None
        if isinstance(box_cfg, list) and len(box_cfg) == 4:
            box = (float(box_cfg[0]), float(box_cfg[1]), float(box_cfg[2]), float(box_cfg[3]))
        else:
            box = DEFAULT_PORTRAIT_BOX

        with Image.open(src) as img:
            avatar = crop_normalized_box(img, box=box, output_size=size)

        dst = out_dir / f"{key}.png"
        avatar.save(dst, format="PNG")
        built += 1

    print(f"Fertig: {built} Avatare erstellt, {missing} fehlend -> {out_dir}")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Build standardized 256x256 character avatars.")
    parser.add_argument("--raw-dir", type=Path, default=Path("assets/raw"), help="Ordner mit Rohbildern")
    parser.add_argument("--out-dir", type=Path, default=Path("assets/avatars"), help="Zielordner für PNGs")
    parser.add_argument(
        "--crops",
        type=Path,
        default=Path("tools/avatar_crops.json"),
        help="Optionales JSON mit manuellen Box-Overrides",
    )
    parser.add_argument("--size", type=int, default=256, help="Kantenlänge in Pixeln")
    parser.add_argument(
        "--use-overrides",
        action="store_true",
        help="Manuelle Boxen aus --crops anwenden (sonst einheitlicher Portrait-Crop)",
    )
    return parser.parse_args()


def main() -> None:
    args = parse_args()
    build_avatars(
        raw_dir=args.raw_dir,
        out_dir=args.out_dir,
        crops_path=args.crops,
        size=args.size,
        use_overrides=args.use_overrides,
    )


if __name__ == "__main__":
    main()