#!/usr/bin/env python3
"""
lavatera_branding.py — adds Lavatera wordmark branding and/or a price-graphic
overlay to a product photo, WITHOUT touching the underlying photograph.

This is pure compositing (Pillow drawing on top of the original pixels) — no
AI image generation, no API key, zero per-image cost. The source photo is
never resized, recropped, recolored, or regenerated; overlays are drawn only
into the negative-space region you specify (defaults match the reference
Lavatera listing images: wordmark bottom-center, price card top-left).

Usage:
    # Clean image: original photo + Lavatera wordmark only
    python3 lavatera_branding.py photo.jpg --out branded.jpg

    # Full listing image: wordmark + price card
    python3 lavatera_branding.py photo.jpg --out listing.jpg \\
        --name "Lily Candy Charm" --price 3800

    # Price card only, no wordmark
    python3 lavatera_branding.py photo.jpg --out listing.jpg \\
        --name "Lily Candy Charm" --price 3800 --no-wordmark
"""
import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

# ---- Palette (burgundy/dark-wine luxury-fashion tone) ----
BURGUNDY = (110, 26, 47)        # primary text / border
BURGUNDY_SOFT = (140, 55, 75)   # secondary text (tagline)
CARD_BG = (247, 238, 229)       # blush/cream card background
CARD_BG_ALPHA = (247, 238, 229, 235)

SERIF_BOLD_CANDIDATES = [
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf",
    "/usr/share/fonts/truetype/freefont/FreeSerifBold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
]
SERIF_REGULAR_CANDIDATES = [
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf",
    "/usr/share/fonts/truetype/freefont/FreeSerif.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
]
SERIF_ITALIC_CANDIDATES = [
    "/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf",
    "/usr/share/fonts/truetype/freefont/FreeSerifItalic.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
]


def _load_font(candidates, size):
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def draw_tracked_text(draw, xy, text, font, fill, tracking=0, anchor_center_x=None):
    """Draw text with manual letter-spacing (tracking), since Pillow has no
    native kerning control. If anchor_center_x is given, the whole tracked
    string is horizontally centered on that x; xy[1] is still the top y."""
    widths = [draw.textlength(ch, font=font) for ch in text]
    total_width = sum(widths) + tracking * max(len(text) - 1, 0)

    x = xy[0]
    if anchor_center_x is not None:
        x = anchor_center_x - total_width / 2

    y = xy[1]
    for ch, w in zip(text, widths):
        draw.text((x, y), ch, font=font, fill=fill)
        x += w + tracking

    return total_width


def add_wordmark(base: Image.Image) -> Image.Image:
    """Bottom-center Lavatera wordmark + tagline, in existing negative space."""
    im = base.convert("RGBA")
    overlay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    w, h = im.size
    scale = w / 1200.0  # reference design was authored at ~1200px wide

    word_font = _load_font(SERIF_BOLD_CANDIDATES, int(40 * scale))
    tag_font = _load_font(SERIF_REGULAR_CANDIDATES, int(17 * scale))

    center_x = w / 2
    bottom_margin = int(46 * scale)
    tag_h = tag_font.getbbox("CURATE YOUR AESTHETIC")[3]
    word_h = word_font.getbbox("LAVATERA.")[3]
    line_gap = int(14 * scale)
    rule_gap = int(10 * scale)
    rule_width = int(90 * scale)

    tag_y = h - bottom_margin - tag_h
    rule_y = tag_y - rule_gap
    word_y = rule_y - rule_gap - word_h

    draw_tracked_text(
        draw, (0, word_y), "LAVATERA.", word_font, BURGUNDY,
        tracking=int(6 * scale), anchor_center_x=center_x,
    )
    draw.line(
        [(center_x - rule_width / 2, rule_y), (center_x + rule_width / 2, rule_y)],
        fill=BURGUNDY, width=max(1, int(1.5 * scale)),
    )
    draw_tracked_text(
        draw, (0, tag_y), "CURATE YOUR AESTHETIC", tag_font, BURGUNDY_SOFT,
        tracking=int(4 * scale), anchor_center_x=center_x,
    )

    return Image.alpha_composite(im, overlay)


def _draw_flourish(draw, cx, cy, r):
    """Small 4-petal decorative flourish, drawn (not an external asset)."""
    petal = r * 0.62
    for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        draw.ellipse(
            [cx + dx * petal - r * 0.5, cy + dy * petal - r * 0.5,
             cx + dx * petal + r * 0.5, cy + dy * petal + r * 0.5],
            outline=BURGUNDY, width=1,
        )
    draw.ellipse([cx - r * 0.22, cy - r * 0.22, cx + r * 0.22, cy + r * 0.22], fill=BURGUNDY)


def add_price_card(base: Image.Image, name: str, price_ngn: int, position: str = "top_left") -> Image.Image:
    """Small elegant price/product card overlay in a corner's negative space."""
    im = base.convert("RGBA")
    overlay = Image.new("RGBA", im.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    w, h = im.size
    scale = w / 1200.0

    card_w, card_h = int(300 * scale), int(210 * scale)
    margin = int(48 * scale)
    if position == "top_left":
        x0, y0 = margin, margin
    elif position == "top_right":
        x0, y0 = w - margin - card_w, margin
    elif position == "bottom_left":
        x0, y0 = margin, h - margin - card_h
    else:
        x0, y0 = w - margin - card_w, h - margin - card_h
    x1, y1 = x0 + card_w, y0 + card_h

    radius = int(14 * scale)
    draw.rounded_rectangle([x0, y0, x1, y1], radius=radius, fill=CARD_BG_ALPHA, outline=BURGUNDY, width=max(1, int(1.5 * scale)))

    name_size = int(24 * scale)
    price_size = int(34 * scale)
    name_font = _load_font(SERIF_ITALIC_CANDIDATES, name_size)
    price_font = _load_font(SERIF_BOLD_CANDIDATES, price_size)
    # Use a fixed line-height multiplier rather than font.getbbox() — getbbox
    # measures actual glyph ink (baseline-relative), not typographic line
    # height, and using it directly under-spaces lines badly.
    name_line_height = int(name_size * 1.35)
    price_line_height = int(price_size * 1.35)

    cx = x0 + card_w / 2
    y = y0 + int(28 * scale)

    _draw_flourish(draw, cx, y, int(9 * scale))
    y += int(26 * scale)

    # product name, wrapped to card width if needed
    words = name.split()
    lines, cur = [], ""
    for word in words:
        trial = (cur + " " + word).strip()
        if draw.textlength(trial, font=name_font) > card_w - int(30 * scale) and cur:
            lines.append(cur)
            cur = word
        else:
            cur = trial
    if cur:
        lines.append(cur)

    for line in lines[:2]:
        lw = draw.textlength(line, font=name_font)
        draw.text((cx - lw / 2, y), line, font=name_font, fill=BURGUNDY)
        y += name_line_height

    y += int(10 * scale)
    rule_width = int(120 * scale)
    draw.line([(cx - rule_width / 2, y), (cx - int(6 * scale), y)], fill=BURGUNDY, width=1)
    draw.ellipse([cx - int(2 * scale), y - int(2 * scale), cx + int(2 * scale), y + int(2 * scale)], fill=BURGUNDY)
    draw.line([(cx + int(6 * scale), y), (cx + rule_width / 2, y)], fill=BURGUNDY, width=1)
    y += int(18 * scale)

    price_text = f"₦{price_ngn:,.0f}" if isinstance(price_ngn, (int, float)) else str(price_ngn)
    pw = draw.textlength(price_text, font=price_font)
    draw.text((cx - pw / 2, y), price_text, font=price_font, fill=BURGUNDY)

    return Image.alpha_composite(im, overlay)


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("input")
    p.add_argument("--out", required=True)
    p.add_argument("--name", help="Product name for the price card")
    p.add_argument("--price", type=float, help="Price in NGN for the price card")
    p.add_argument("--no-wordmark", action="store_true", help="Skip the Lavatera wordmark")
    p.add_argument("--card-position", default="top_left", choices=["top_left", "top_right", "bottom_left", "bottom_right"])
    args = p.parse_args()

    im = Image.open(args.input)
    if not args.no_wordmark:
        im = add_wordmark(im)
    if args.name and args.price is not None:
        im = add_price_card(im, args.name, args.price, position=args.card_position)

    im.convert("RGB").save(args.out, quality=95)
    print(f"wrote {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
