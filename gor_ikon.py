#!/usr/bin/env python3
"""Ikoner för Skissbordet: en ritad ruta med en måttlinje under, på blå botten."""
import os
from PIL import Image, ImageDraw

ACC = (62, 90, 107)      # skissblå
PAPER = (251, 246, 236)
ORANGE = (201, 123, 90)  # måttlinjens färg

HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), ACC)
    d = ImageDraw.Draw(im)
    k = 0.74 if maskable else 0.86
    side = S * 0.46 * k
    x0 = (S - side) / 2
    y0 = S * 0.24
    t = max(2, int(S * 0.055 * k))
    d.rounded_rectangle([x0, y0, x0 + side, y0 + side], radius=int(S * 0.03),
                        outline=PAPER, width=t)
    my = y0 + side + S * 0.11
    d.line([x0, my, x0 + side, my], fill=ORANGE, width=t)
    for x in (x0, x0 + side):
        d.line([x, my - S * 0.045, x, my + S * 0.045], fill=ORANGE, width=t)
    return im.resize((size, size), Image.LANCZOS)


def main():
    for size in (512, 192):
        draw(size).save(os.path.join(PUB, f"icon-{size}.png"))
    draw(512, maskable=True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner skrivna")


if __name__ == "__main__":
    main()
