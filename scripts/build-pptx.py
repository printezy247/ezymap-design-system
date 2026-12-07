#!/usr/bin/env python3
"""Build an EzyMap brand deck (.pptx) for one handoff job.

Usage: .venvs/ezymap-office/bin/python scripts/build-pptx.py <job.json> <out.pptx>
Reads tokens/tokens.json for the palette; every slide uses the light theme.
"""
import json
import sys
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.util import Inches, Pt

ROOT = Path(__file__).resolve().parent.parent


def rgb(hex_value: str) -> RGBColor:
    h = hex_value.lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def token(tokens: dict, name: str, theme: str = "light") -> str:
    for t in tokens["color"]["tokens"]:
        if t["name"] == name:
            return t["value"] if isinstance(t["value"], str) else t["value"][theme]
    return "#000000"


def add_text(slide, left, top, width, height, text, size, color, bold=False):
    box = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    frame = box.text_frame
    frame.word_wrap = True
    run = frame.paragraphs[0].add_run()
    run.text = text
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    run.font.name = "General Sans"
    return box


def main() -> None:
    job = json.loads(Path(sys.argv[1]).read_text())
    out = Path(sys.argv[2])
    tokens = json.loads((ROOT / "tokens" / "tokens.json").read_text())
    bg = rgb(token(tokens, "background"))
    fg = rgb(token(tokens, "foreground"))
    primary = rgb(token(tokens, "primary"))
    accent = rgb(token(tokens, "accent"))
    muted = rgb(token(tokens, "body-text"))

    deck = Presentation()
    deck.slide_width = Inches(13.333)
    deck.slide_height = Inches(7.5)
    blank = deck.slide_layouts[6]

    # Cover
    s = deck.slides.add_slide(blank)
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = bg
    add_text(s, 0.8, 2.4, 11.5, 1.0, "EzyMap", 54, primary, bold=True)
    add_text(s, 0.8, 3.5, 11.5, 1.4, job["request"][:120], 26, fg)
    add_text(s, 0.8, 6.6, 11.5, 0.5, f"{job['id']} · tokens v{job['brand']['tokenVersion']} · {job['kind']}", 12, muted)

    # Palette
    s = deck.slides.add_slide(blank)
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = bg
    add_text(s, 0.8, 0.6, 11.5, 0.8, "Palette", 36, fg, bold=True)
    swatches = [("primary", primary), ("accent", accent), ("foreground", fg), ("body-text", muted)]
    for i, (name, color) in enumerate(swatches):
        shape = s.shapes.add_shape(1, Inches(0.8 + i * 2.6), Inches(2.0), Inches(2.2), Inches(1.6))
        shape.fill.solid()
        shape.fill.fore_color.rgb = color
        shape.line.fill.background()
        add_text(s, 0.8 + i * 2.6, 3.8, 2.2, 0.4, name, 14, muted)

    # Request
    s = deck.slides.add_slide(blank)
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = bg
    add_text(s, 0.8, 0.6, 11.5, 0.8, "Brief", 36, fg, bold=True)
    add_text(s, 0.8, 1.8, 11.7, 4.8, job["request"], 20, muted)

    out.parent.mkdir(parents=True, exist_ok=True)
    deck.save(out)
    print(f"pptx: {out}")


if __name__ == "__main__":
    main()
