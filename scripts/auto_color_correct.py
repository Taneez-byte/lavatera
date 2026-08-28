#!/usr/bin/env python3
"""
auto_color_correct.py — free, deterministic color/lighting correction for product photos.

No AI model, no API key, no per-image cost. Pure image-processing math:
  1. auto_correct(): per-channel percentile stretch (auto white balance + auto
     levels), gentle contrast/brightness/saturation, unsharp-mask sharpening.
  2. warm_grade(): global per-channel statistical color transfer, calibrated
     against a real raw-vs-studio-graded before/after pair, to match the
     Lavatera warm-toned look.
  3. silk_finish(): softens fine woven-fabric texture into a smooth, satin-
     like surface with a soft gloss glow — while keeping every product edge
     and surface detail (bead highlights, sparkle) fully sharp.

Usage:
    python3 auto_color_correct.py input.jpg output.jpg
    python3 auto_color_correct.py input.jpg output.jpg --full   # warm_grade + silk_finish
    python3 auto_color_correct.py --dir raw_photos/ --out-dir edited_photos/

Used as a library:
    from auto_color_correct import auto_correct, warm_grade, silk_finish
    from PIL import Image
    im = Image.open("raw.jpg")
    im = warm_grade(im)
    im = silk_finish(im)
    im.save("edited.jpg", quality=95)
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


def warm_grade(
    im: Image.Image,
    strength: float = 0.9,
    sat_low: float = 40.0,
    sat_high: float = 100.0,
    val_low: float = 140.0,
    val_high: float = 200.0,
) -> Image.Image:
    """Warm exposure/white-balance grade via per-channel statistical color
    transfer (Reinhard-style), protected by product color.

    IMPORTANT — this used to apply uniformly across the whole photo, which
    is a real bug: a global per-channel push (R up ~23%, B pulled down in
    highlights) visibly desaturates and shifts the hue of any saturated
    product color — a "Sky Blue" scarf measurably drifted toward dull
    lavender (confirmed: RGB mean shifted from a true blue [69,96,135] to a
    washed-out [157,132,147] — R overtook B). That's exactly the kind of
    recoloring the brand's own edit rules forbid ("global exposure/white-
    balance only... do not recolour the product").

    First fix (saturation-only) was still incomplete: a truly dark product
    color (near-black polka dots) measures LOW saturation in HSV too — HSV
    saturation is meaningless as darkness approaches zero — so those pixels
    slipped through the "background" gate right alongside the actual pale
    backdrop fabric and picked up the same warm/burgundy push. Confirmed on
    a real photo: dark-dot pixels measured mean saturation ~52 (median 44),
    overlapping the sat_low=40 threshold, while genuine backdrop fabric
    measured ~7 — dark ≠ desaturated-in-the-safe-sense.

    Real fix: a pixel is only "background" (gradeable) if it is BOTH low
    saturation AND bright — that's what plain cream/white backdrop fabric
    actually looks like. Anything colorful (high saturation) OR dark (low
    value) is protected, since neither is ever true of the backdrop.

    sat_low/sat_high (0-255): below sat_low = colorless enough to grade,
    above sat_high = protected as colorful, ramp between.
    val_low/val_high (0-255): below val_low = dark enough to protect,
    above val_high = bright enough to grade, ramp between.
    A pixel is graded only to the extent it is BOTH low-saturation AND
    high-value; protected (kept as original) otherwise. Feathered spatially
    so there's no hard seam.
    strength: 0 = no change, 1 = full match to the calibrated target
    statistics, applied to the ungraded (background) portion only.
    """
    import cv2

    rgb = np.asarray(im.convert("RGB"))
    arr = rgb.astype(np.float32)

    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV).astype(np.float32)
    sat, val = hsv[:, :, 1], hsv[:, :, 2]

    sat_protect = np.clip((sat - sat_low) / (sat_high - sat_low), 0, 1)
    val_protect = np.clip((val_high - val) / (val_high - val_low), 0, 1)
    protect = np.maximum(sat_protect, val_protect)
    protect = cv2.GaussianBlur(protect, (0, 0), sigmaX=3)
    apply_amount = (1 - protect) * strength

    src_mean = arr.reshape(-1, 3).mean(axis=0)
    src_std = arr.reshape(-1, 3).std(axis=0)
    src_std = np.where(src_std < 1e-3, 1.0, src_std)
    transferred = TARGET_GRADE_MEAN + (arr - src_mean) * (TARGET_GRADE_STD / src_std)

    a3 = apply_amount[:, :, None]
    graded = arr * (1 - a3) + transferred * a3

    graded = np.clip(graded, 0, 255).astype(np.uint8)
    return Image.fromarray(graded)


def silk_finish(
    im: Image.Image,
    blur_sigma: float = 6.0,
    edge_pre_blur: float = 3.0,
    edge_threshold: float = 15.0,
    dilate_px: int = 19,
    mask_feather: float = 8.0,
    glow_strength: float = 0.14,
    glow_sigma: float = 45.0,
) -> Image.Image:
    """Softens fine woven-fabric texture into a smooth, satin-like surface and
    adds a gentle overall gloss/glow — while keeping every product region
    (not just its outline, its full silhouette including glossy interior
    detail) fully sharp. Pure OpenCV/NumPy, no AI, no per-image cost.

    Why this needs more than a simple edge-preserving filter: a plain
    bilateral filter treats each thread of a fine weave as an "edge" to
    preserve (its pixel-to-pixel gradient is just as strong as a real product
    edge), so it barely smooths the weave at all. The fix used here:

      1. Compute the Sobel gradient on a *pre-blurred* copy of the image.
         Pre-blurring cancels out the weave's high-frequency oscillation
         (neighboring threads alternate light/dark at a small, fixed period)
         while a real product edge — a much larger, coherent tonal jump —
         survives the same blur mostly intact. This alone separates "fine
         texture" from "real edge" cleanly (measured ~7x gap in gradient
         magnitude between fabric and bead-edge regions on a real photo).
      2. Threshold that gradient to a binary edge mask, then dilate it. A raw
         edge mask only marks *outlines* — bead interiors (glossy highlights,
         sparkle) are locally smooth and would otherwise get blurred away
         too, causing a hazy, soft-focus look on the product itself. Dilating
         fills each outline into a solid blob covering the whole product
         silhouette.
      3. Feather the mask and blend: sharp original inside product regions,
         a moderate Gaussian blur (which kills the weave) everywhere else.
      4. Add a soft screen-blended glow for gloss/sheen.
    """
    import cv2

    arr = np.asarray(im.convert("RGB")).astype(np.float32)
    blurred = cv2.GaussianBlur(arr, (0, 0), sigmaX=blur_sigma)

    gray = cv2.cvtColor(arr.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32)
    gray_pre = cv2.GaussianBlur(gray, (0, 0), sigmaX=edge_pre_blur)
    gx = cv2.Sobel(gray_pre, cv2.CV_32F, 1, 0, ksize=3)
    gy = cv2.Sobel(gray_pre, cv2.CV_32F, 0, 1, ksize=3)
    grad = np.sqrt(gx**2 + gy**2)

    binary = (grad > edge_threshold).astype(np.uint8) * 255
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (dilate_px, dilate_px))
    dilated = cv2.dilate(binary, kernel, iterations=1)

    mask = dilated.astype(np.float32) / 255.0
    mask = cv2.GaussianBlur(mask, (0, 0), sigmaX=mask_feather)
    mask3 = mask[:, :, None]

    out = arr * mask3 + blurred * (1 - mask3)

    glow_source = cv2.GaussianBlur(out, (0, 0), sigmaX=glow_sigma)
    screen = 255.0 - (255.0 - out) * (255.0 - glow_source) / 255.0
    out = out * (1 - glow_strength) + screen * glow_strength

    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def process_file(src: Path, dst: Path, full: bool = False) -> None:
    im = Image.open(src)
    if full:
        result = warm_grade(im)
        result = silk_finish(result)
    else:
        result = auto_correct(im)
    dst.parent.mkdir(parents=True, exist_ok=True)
    result.save(dst, quality=95)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("input", nargs="?", help="Input image file")
    parser.add_argument("output", nargs="?", help="Output image file")
    parser.add_argument("--dir", help="Process every image in this directory instead")
    parser.add_argument("--out-dir", help="Output directory when using --dir")
    parser.add_argument("--full", action="store_true", help="Use warm_grade + silk_finish instead of plain auto_correct")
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
            process_file(f, out_path, full=args.full)
            print(f"corrected: {f.name} -> {out_path}")
        return 0

    if not args.input or not args.output:
        parser.print_help()
        return 1

    process_file(Path(args.input), Path(args.output), full=args.full)
    print(f"corrected: {args.input} -> {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
