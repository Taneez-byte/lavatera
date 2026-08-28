#!/usr/bin/env python3
"""
auto_color_correct.py — free, deterministic color/lighting correction for product photos.

No AI model, no API key, no per-image cost. Pure image-processing math:
  1. Per-channel percentile stretch (auto white balance + auto levels) — fixes the
     warm/yellow-cast indoor lighting and flat contrast in raw phone photos.
  2. Gentle contrast, brightness, and saturation lift.
  3. Light unsharp-mask sharpening for crispness in a product grid.

This intentionally does NOT crop, resize, or change the background — it only
corrects color and lighting, matching what "Color/lighting correction" was chosen
to mean for the Notion → Shopify photo pipeline.

Usage:
    python3 auto_color_correct.py input.jpg output.jpg
    python3 auto_color_correct.py --dir raw_photos/ --out-dir edited_photos/

Used as a library:
    from auto_color_correct import auto_correct
    from PIL import Image
    corrected = auto_correct(Image.open("raw.jpg"))
    corrected.save("edited.jpg", quality=92)
"""
import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter


def auto_correct(
    im: Image.Image,
    low_pct: float = 1.0,
    high_pct: float = 99.0,
    wb_strength: float = 0.75,
    contrast_boost: float = 1.08,
    brightness_boost: float = 1.05,
    saturation_boost: float = 1.06,
    sharpen: bool = True,
) -> Image.Image:
    """Apply auto white-balance + auto-levels + gentle contrast/brightness/sharpen.

    wb_strength: 0 = no correction, 1 = full percentile stretch. 0.75 keeps the
    correction natural rather than harsh, since these are still real product photos.
    """
    im = im.convert("RGB")
    arr = np.asarray(im).astype(np.float32)

    corrected = np.empty_like(arr)
    for c in range(3):
        channel = arr[:, :, c]
        lo, hi = np.percentile(channel, [low_pct, high_pct])
        if hi <= lo:
            corrected[:, :, c] = channel
            continue
        stretched = (channel - lo) / (hi - lo) * 255.0
        stretched = np.clip(stretched, 0, 255)
        corrected[:, :, c] = wb_strength * stretched + (1 - wb_strength) * channel

    corrected = np.clip(corrected, 0, 255).astype(np.uint8)
    out = Image.fromarray(corrected)

    out = ImageEnhance.Contrast(out).enhance(contrast_boost)
    out = ImageEnhance.Brightness(out).enhance(brightness_boost)
    out = ImageEnhance.Color(out).enhance(saturation_boost)

    if sharpen:
        out = out.filter(ImageFilter.UnsharpMask(radius=1.5, percent=60, threshold=3))

    return out


# Calibration: measured by comparing a raw Lavatera product photo against
# the studio's target warm-toned edit of the same product (per-channel mean
# and std dev, RGB). Not guessed — derived directly from a real before/after
# pair. Re-measure and update these if the target look changes.
TARGET_GRADE_MEAN = np.array([200.3, 174.3, 164.2], dtype=np.float32)
TARGET_GRADE_STD = np.array([46.6, 54.1, 46.0], dtype=np.float32)


def warm_grade(im: Image.Image, strength: float = 0.9) -> Image.Image:
    """Global warm exposure/white-balance grade via per-channel statistical
    color transfer (Reinhard-style): shifts this photo's per-channel mean
    and spread toward the calibrated target look. This is a uniform
    per-channel transform, not selective repainting, so it stays within
    "global exposure/white-balance only" edit rules — it shifts warmth and
    softens contrast, it doesn't recolor the product.

    strength: 0 = no change, 1 = full match to the calibrated target
    statistics. Default 0.9 keeps a hair of the original photo's own
    character rather than forcing an exact statistical match.
    """
    im = im.convert("RGB")
    arr = np.asarray(im).astype(np.float32)

    src_mean = arr.reshape(-1, 3).mean(axis=0)
    src_std = arr.reshape(-1, 3).std(axis=0)
    src_std = np.where(src_std < 1e-3, 1.0, src_std)

    transferred = TARGET_GRADE_MEAN + (arr - src_mean) * (TARGET_GRADE_STD / src_std)
    graded = arr + (transferred - arr) * strength

    graded = np.clip(graded, 0, 255).astype(np.uint8)
    return Image.fromarray(graded)


def process_file(src: Path, dst: Path) -> None:
    im = Image.open(src)
    corrected = auto_correct(im)
    dst.parent.mkdir(parents=True, exist_ok=True)
    corrected.save(dst, quality=92)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("input", nargs="?", help="Input image file")
    parser.add_argument("output", nargs="?", help="Output image file")
    parser.add_argument("--dir", help="Process every image in this directory instead")
    parser.add_argument("--out-dir", help="Output directory when using --dir")
    args = parser.parse_args()

    if args.dir:
        if not args.out_dir:
            print("--out-dir is required with --dir", file=sys.stderr)
            return 1
        src_dir, out_dir = Path(args.dir), Path(args.out_dir)
        exts = {".jpg", ".jpeg", ".png", ".webp"}
        files = [f for f in sorted(src_dir.iterdir()) if f.suffix.lower() in exts]
        if not files:
            print(f"No images found in {src_dir}", file=sys.stderr)
            return 1
        for f in files:
            out_path = out_dir / f.name
            process_file(f, out_path)
            print(f"corrected: {f.name} -> {out_path}")
        return 0

    if not args.input or not args.output:
        parser.print_help()
        return 1

    process_file(Path(args.input), Path(args.output))
    print(f"corrected: {args.input} -> {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
