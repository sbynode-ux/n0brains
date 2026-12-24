#!/usr/bin/env python3
"""Generate public/og-proof.png, the social card of /proof and /charts/win-rate.

The card carries no figure. Until 2026-12-24 it named the passing types with their win rates under the word LIVE, but
nothing redrew it: a picture of 2026-07-09 was still being shared when both types had long failed the test.
"""
import os

from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
BG = (5, 5, 5)
BG_ALT = (12, 12, 12)
ACCENT = (0, 255, 65)
GREEN = (74, 222, 128)
TEXT = (168, 168, 168)
HEAD = (239, 239, 239)
MUTED = (112, 112, 112)
BORDER = (38, 38, 38)

FONT_DIR = "/usr/share/fonts/truetype/dejavu"
MONO = os.path.join(FONT_DIR, "DejaVuSansMono.ttf")
MONO_BOLD = os.path.join(FONT_DIR, "DejaVuSansMono-Bold.ttf")
SANS_BOLD = os.path.join(FONT_DIR, "DejaVuSans-Bold.ttf")

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "og-proof.png")


def f(path, size):
    return ImageFont.truetype(path, size)


def main():
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    # subtle accent rule top
    d.rectangle([0, 0, W, 6], fill=ACCENT)

    # eyebrow
    d.text((64, 70), "// THE SIGNAL RECORD", font=f(MONO_BOLD, 26), fill=ACCENT)

    # headline
    d.text((60, 120), "Every call.", font=f(SANS_BOLD, 84), fill=HEAD)
    d.text((60, 212), "On the record.", font=f(SANS_BOLD, 84), fill=HEAD)

    for i, line in enumerate((
        "Every signal type, measured on real prices.",
        "The ones that pass our test. The ones that fail.",
        "Today's figures are on the page.",
    )):
        d.text((64, 350 + i * 52), line, font=f(MONO, 30), fill=TEXT)

    # footer
    d.line([(64, 576), (W - 64, 576)], fill=BORDER, width=1)
    d.text((64, 588), "n0brains.com/proof", font=f(MONO_BOLD, 24), fill=ACCENT)
    d.text(
        (W - 64, 592),
        "agent-native crypto signals",
        font=f(MONO, 20),
        fill=MUTED,
        anchor="ra",
    )

    img.save(os.path.normpath(OUT), "PNG")
    print(f"wrote {os.path.normpath(OUT)}")


if __name__ == "__main__":
    main()
