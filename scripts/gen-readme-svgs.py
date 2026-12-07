#!/usr/bin/env python3
"""Generate self-contained SVG assets for the EzyMap design-system README.
All SVGs: role="img" + <title>, Verdana/system fonts only, no external refs.
"""
import os

OUT = "/mnt/hdd/storage/projects/home/ezymap-design-system/assets"

FONT = "Verdana, sans-serif"
MONO = "Consolas, monospace"

def svg(w, h, title, body, extra=""):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" {extra}>
<title>{esc(title)}</title>
{body}
</svg>
'''

def esc(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

# ---------------------------------------------------------------- palette
DARK_BG = "#0a0c0b"
DARK_SURF = "#141817"
DARK_ELEV = "#1e2321"
DARK_FG = "#f2f4f2"
DARK_BODY = "#a8b0ab"
DARK_MUT = "#7d8681"
LIGHT_BG = "#ffffff"
LIGHT_SURF = "#f4f6f4"
LIGHT_ELEV = "#ebefeb"
LIGHT_FG = "#1d1d1f"
LIGHT_BODY = "#3b4540"
LIGHT_MUT = "#59645e"
PRIMARY = "#2fbf71"
PRIMARY_GLOW = "#0f7a4a"
ACCENT = "#c9a13a"
ACCENT_GLOW = "#a8862c"
STATUS_STOP = "#d9534f"

# ---------------------------------------------------------------- hero banner
def hero(dark):
    bg = DARK_BG if dark else LIGHT_BG
    fg = DARK_FG if dark else LIGHT_FG
    body = DARK_BODY if dark else LIGHT_BODY
    mut = DARK_MUT if dark else LIGHT_MUT
    green = PRIMARY if dark else PRIMARY_GLOW
    gold = ACCENT
    grid = "rgba(47,191,113,0.10)" if dark else "rgba(15,122,74,0.10)"
    line = "rgba(201,161,58,0.22)"

    grid_lines = ""
    for i in range(-12, 13):
        x = 600 + i * 40
        grid_lines += f'<line x1="{x}" y1="420" x2="{600 + i*14}" y2="300" stroke="{grid}" stroke-width="1"/>'
    for yy in range(300, 421, 15):
        grid_lines += f'<line x1="0" y1="{yy}" x2="1200" y2="{yy}" stroke="{grid}" stroke-width="1"/>'

    gem = f'''
    <polygon points="760,120 820,160 760,200 700,160" fill="{green}" opacity="0.9"/>
    <polygon points="760,200 820,160 860,210 760,252 660,210 700,160" fill="{gold}" opacity="0.85"/>
    <polygon points="760,200 760,252 700,160" fill="{ACCENT_GLOW}" opacity="0.6"/>
    <polygon points="760,200 860,210 820,160" fill="{gold}" opacity="0.95"/>
    <line x1="760" y1="120" x2="760" y2="252" stroke="{line}" stroke-width="1.5"/>
    <ellipse cx="760" cy="160" rx="150" ry="52" fill="none" stroke="{gold}" stroke-width="2" opacity="0.55"/>
    <ellipse cx="760" cy="160" rx="150" ry="52" fill="none" stroke="{gold}" stroke-width="1" opacity="0.3" transform="rotate(14 760 160)"/>
    <circle cx="910" cy="160" r="4" fill="{green}"/>
    <circle cx="610" cy="160" r="3" fill="{gold}"/>
    <circle cx="700" cy="90" r="3" fill="{gold}"/>
    <circle cx="840" cy="235" r="3" fill="{green}"/>
    <polyline points="700,196 730,178 756,188 786,160 816,172 838,150" fill="none" stroke="{gold}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    '''

    sub = "Tokens · React components · brand assets for the EzyMap trading desk"
    tag = "v2.7.0 · public repo · proprietary licence · zero build deps · GitHub Pages"

    return svg(1200, 420, "EzyMap design system — tokens, React components and brand assets for the EzyMap trading desk", f'''
<rect width="1200" height="420" fill="{bg}"/>
{grid_lines}
<rect y="300" width="1200" height="120" fill="url(#fade)" opacity="0.5"/>
<defs>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="{bg}" stop-opacity="0"/>
<stop offset="1" stop-color="{bg}" stop-opacity="1"/>
</linearGradient>
<linearGradient id="head" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="{fg}"/>
<stop offset="1" stop-color="{green}"/>
</linearGradient>
</defs>
<text x="80" y="150" font-family="{FONT}" font-size="64" font-weight="bold" fill="url(#head)">EzyMap</text>
<text x="82" y="196" font-family="{FONT}" font-size="22" fill="{green}" letter-spacing="2">DESIGN SYSTEM</text>
<text x="80" y="244" font-family="{FONT}" font-size="20" fill="{body}">{esc(sub)}</text>
<rect x="80" y="272" width="420" height="2" fill="{gold}" opacity="0.6"/>
<text x="80" y="316" font-family="{MONO}" font-size="14" fill="{mut}">{esc(tag)}</text>
{gem}
''')

# ---------------------------------------------------------------- badges strip
def badges_strip():
    badges = [
        ("v2.7.0", PRIMARY), ("public repo", ACCENT), ("proprietary licence", PRIMARY),
        ("React 18", ACCENT), ("Tailwind v4", PRIMARY), ("43 colour tokens", ACCENT),
        ("31 components", PRIMARY), ("zero build deps", ACCENT), ("GitHub Pages", PRIMARY),
    ]
    x = 0
    parts = []
    for label, color in badges:
        w = 34 + len(label) * 8.2
        parts.append(f'<rect x="{x}" y="8" width="{w}" height="40" rx="20" fill="{DARK_SURF}" stroke="{color}" stroke-width="1.5"/>')
        parts.append(f'<text x="{x + w/2}" y="33" font-family="{FONT}" font-size="15" font-weight="bold" fill="{color}" text-anchor="middle">{esc(label)}</text>')
        x += w + 14
    total = x - 14
    return svg(total, 56, "EzyMap design system badges: v2.7.0, public repo, proprietary licence, React 18, Tailwind v4, 43 colour tokens, 31 components, zero build deps, GitHub Pages",
               f'<rect width="{total}" height="56" fill="none"/>\n' + "\n".join(parts))

# ---------------------------------------------------------------- stack ticker
def stack_ticker():
    items = ["tokens", "components", "motion", "assets", "docs", "mcp", "scripts", "research", "llms.txt", "palette"]
    x = 0
    parts = []
    for i, it in enumerate(items):
        color = PRIMARY if i % 2 == 0 else ACCENT
        w = 30 + len(it) * 9
        parts.append(f'<text x="{x}" y="34" font-family="{MONO}" font-size="17" font-weight="bold" fill="{color}">{esc(it)}</text>')
        x += w
        if i < len(items) - 1:
            parts.append(f'<circle cx="{x + 6}" cy="29" r="2.5" fill="{DARK_MUT}"/>')
            x += 16
    parts2 = []
    for i, it in enumerate(items):
        color = PRIMARY if i % 2 == 0 else ACCENT
        w = 30 + len(it) * 9
        parts2.append(f'<text x="{x}" y="34" font-family="{MONO}" font-size="17" font-weight="bold" fill="{color}" opacity="0.35">{esc(it)}</text>')
        x += w
        if i < len(items) - 1:
            parts2.append(f'<circle cx="{x + 6}" cy="29" r="2.5" fill="{DARK_MUT}" opacity="0.35"/>')
            x += 16
    total2 = x - 16
    return svg(total2, 56, "EzyMap stack ticker: tokens, components, motion, assets, docs, mcp, scripts, research, llms.txt, palette",
               f'<rect width="{total2}" height="56" fill="none"/>\n' + "\n".join(parts + parts2))

# ---------------------------------------------------------------- divider flow
def divider_flow():
    body = f'''
<rect width="1200" height="24" fill="none"/>
<defs>
<linearGradient id="rule" x1="0" y1="0" x2="1200" y2="0">
<stop offset="0" stop-color="{DARK_BG}" stop-opacity="0"/>
<stop offset="0.12" stop-color="{PRIMARY}" stop-opacity="0.7"/>
<stop offset="0.5" stop-color="{ACCENT}"/>
<stop offset="0.88" stop-color="{PRIMARY}" stop-opacity="0.7"/>
<stop offset="1" stop-color="{DARK_BG}" stop-opacity="0"/>
</linearGradient>
</defs>
<line x1="40" y1="12" x2="1160" y2="12" stroke="url(#rule)" stroke-width="2"/>
<line x1="120" y1="12" x2="1080" y2="12" stroke="{DARK_MUT}" stroke-width="1" stroke-dasharray="2 10" opacity="0.5"/>
<polygon points="600,4 612,12 600,20 588,12" fill="{ACCENT}"/>
<circle cx="556" cy="12" r="2.5" fill="{PRIMARY}" opacity="0.8"/>
<circle cx="644" cy="12" r="2.5" fill="{PRIMARY}" opacity="0.8"/>
<circle cx="520" cy="12" r="1.8" fill="{ACCENT}" opacity="0.6"/>
<circle cx="680" cy="12" r="1.8" fill="{ACCENT}" opacity="0.6"/>
'''
    return svg(1200, 24, "EzyMap section divider", body)

# ---------------------------------------------------------------- metrics 3d
def metrics_3d(dark):
    bg = DARK_BG if dark else LIGHT_BG
    surf = DARK_SURF if dark else LIGHT_SURF
    fg = DARK_FG if dark else LIGHT_FG
    body = DARK_BODY if dark else LIGHT_BODY
    mut = DARK_MUT if dark else LIGHT_MUT
    green = PRIMARY if dark else PRIMARY_GLOW
    gold = ACCENT

    bars = [
        ("Colour tokens", "43", 210, green),
        ("Type styles", "17", 120, gold),
        ("React components", "31", 175, green),
        ("Logo SVGs", "29", 165, gold),
    ]
    parts = []
    x0, y0 = 300, 300
    for i, (label, value, h, color) in enumerate(bars):
        cx = x0 + i * 170
        top = y0 - h
        parts.append(f'<polygon points="{cx},{top} {cx+55},{top-28} {cx+110},{top} {cx+55},{top+28}" fill="{color}" opacity="0.9"/>')
        parts.append(f'<polygon points="{cx},{top} {cx+55},{top+28} {cx+55},{y0+28} {cx},{y0}" fill="{surf}" stroke="{color}" stroke-width="1" opacity="0.85"/>')
        parts.append(f'<polygon points="{cx+110},{top} {cx+55},{top+28} {cx+55},{y0+28} {cx+110},{y0}" fill="{surf}" stroke="{color}" stroke-width="1" opacity="0.6"/>')
        parts.append(f'<text x="{cx+55}" y="{top-8}" font-family="{MONO}" font-size="22" font-weight="bold" fill="{fg}" text-anchor="middle">{value}</text>')
        parts.append(f'<text x="{cx+55}" y="{y0+52}" font-family="{FONT}" font-size="14" fill="{body}" text-anchor="middle">{esc(label)}</text>')
    parts.append(f'<text x="600" y="390" font-family="{FONT}" font-size="15" fill="{mut}" text-anchor="middle">Counts read from tokens/tokens.json, components/react/index.ts and assets/manifest.json</text>')
    return svg(1200, 420, "EzyMap metrics: 43 colour tokens, 17 type styles, 31 React components, 29 logo SVGs", f'''
<rect width="1200" height="420" fill="{bg}"/>
<rect y="300" width="1200" height="120" fill="{surf}" opacity="0.4"/>
''' + "\n".join(parts))

# ---------------------------------------------------------------- roadmap orbit
def roadmap_orbit():
    body = f'''
<rect width="420" height="420" fill="none"/>
<ellipse cx="210" cy="210" rx="150" ry="62" fill="none" stroke="{ACCENT}" stroke-width="1.5" opacity="0.55"/>
<ellipse cx="210" cy="210" rx="105" ry="44" fill="none" stroke="{PRIMARY}" stroke-width="1.5" opacity="0.55"/>
<ellipse cx="210" cy="210" rx="60" ry="26" fill="none" stroke="{DARK_MUT}" stroke-width="1.5" opacity="0.7"/>
<polygon points="210,168 234,196 210,224 186,196" fill="{PRIMARY}" opacity="0.9"/>
<polygon points="210,224 234,196 248,212 210,240 172,212 186,196" fill="{ACCENT}" opacity="0.85"/>
<circle cx="360" cy="210" r="5" fill="{PRIMARY}"/>
<circle cx="60" cy="210" r="5" fill="{ACCENT}"/>
<circle cx="210" cy="148" r="5" fill="{ACCENT}"/>
<circle cx="210" cy="272" r="5" fill="{PRIMARY}"/>
<text x="360" y="196" font-family="{FONT}" font-size="12" fill="{DARK_FG}" text-anchor="middle">Now — v2.7.0</text>
<text x="360" y="210" font-family="{FONT}" font-size="11" fill="{DARK_MUT}" text-anchor="middle">depth + light-first</text>
<text x="60" y="196" font-family="{FONT}" font-size="12" fill="{DARK_FG}" text-anchor="middle">Next — light-first</text>
<text x="60" y="210" font-family="{FONT}" font-size="11" fill="{DARK_MUT}" text-anchor="middle">preview polish</text>
<text x="210" y="126" font-family="{FONT}" font-size="12" fill="{DARK_FG}" text-anchor="middle">Later — registry install</text>
<text x="210" y="296" font-family="{FONT}" font-size="12" fill="{DARK_FG}" text-anchor="middle">Later — theme packs</text>
'''
    return svg(420, 420, "EzyMap roadmap orbit: Now v2.7.0, Next light-first previews, Later registry install and theme packs", body)

# ---------------------------------------------------------------- nav chips
def nav_chip(label):
    w, h = 220, 48
    return svg(w, h, f"EzyMap — {label}", f'''
<rect width="{w}" height="{h}" rx="24" fill="{DARK_SURF}" stroke="{PRIMARY}" stroke-width="1.5"/>
<text x="{w/2}" y="{h/2 + 6}" font-family="{FONT}" font-size="17" font-weight="bold" fill="{DARK_FG}" text-anchor="middle">{esc(label)}</text>
''')

# ---------------------------------------------------------------- catalog icons
def icon_core():
    return svg(72, 72, "Core UI icon", f'''
<rect width="72" height="72" rx="16" fill="{DARK_SURF}" stroke="{PRIMARY}" stroke-width="1.5"/>
<rect x="18" y="20" width="36" height="32" rx="6" fill="{PRIMARY}" opacity="0.9"/>
<rect x="24" y="28" width="24" height="4" rx="2" fill="{DARK_BG}"/>
<rect x="24" y="36" width="16" height="4" rx="2" fill="{DARK_BG}" opacity="0.7"/>
<rect x="24" y="44" width="24" height="4" rx="2" fill="{DARK_BG}" opacity="0.5"/>
<circle cx="26" cy="58" r="3" fill="{ACCENT}"/>
<circle cx="46" cy="58" r="3" fill="{ACCENT}" opacity="0.6"/>
''')

def icon_motion():
    return svg(72, 72, "Motion & 3D icon", f'''
<rect width="72" height="72" rx="16" fill="{DARK_SURF}" stroke="{PRIMARY}" stroke-width="1.5"/>
<ellipse cx="36" cy="36" rx="20" ry="8" fill="none" stroke="{ACCENT}" stroke-width="2"/>
<ellipse cx="36" cy="36" rx="20" ry="8" fill="none" stroke="{ACCENT}" stroke-width="1" transform="rotate(60 36 36)" opacity="0.6"/>
<circle cx="36" cy="36" r="6" fill="{PRIMARY}"/>
<circle cx="56" cy="36" r="3" fill="{ACCENT}"/>
<path d="M16 52 q10 -8 20 0 t20 0" fill="none" stroke="{PRIMARY}" stroke-width="2" opacity="0.7"/>
''')

def icon_live():
    return svg(72, 72, "Live data icon", f'''
<rect width="72" height="72" rx="16" fill="{DARK_SURF}" stroke="{PRIMARY}" stroke-width="1.5"/>
<polyline points="14,52 28,40 38,46 50,28 60,34" fill="none" stroke="{PRIMARY}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<polyline points="14,52 28,40 38,46 50,28 60,34" fill="none" stroke="{ACCENT}" stroke-width="1" opacity="0.5" transform="translate(0 6)"/>
<circle cx="60" cy="34" r="4" fill="{ACCENT}"/>
<rect x="14" y="58" width="44" height="4" rx="2" fill="{DARK_MUT}" opacity="0.6"/>
''')

def icon_trading():
    return svg(72, 72, "Trading & risk icon", f'''
<rect width="72" height="72" rx="16" fill="{DARK_SURF}" stroke="{PRIMARY}" stroke-width="1.5"/>
<path d="M36 14 A22 22 0 0 1 36 58 A22 22 0 0 1 36 14" fill="none" stroke="{ACCENT}" stroke-width="2.5"/>
<path d="M36 22 A14 14 0 0 1 36 50 A14 14 0 0 1 36 22" fill="none" stroke="{PRIMARY}" stroke-width="2.5"/>
<circle cx="36" cy="36" r="4" fill="{PRIMARY}"/>
<line x1="36" y1="36" x2="46" y2="30" stroke="{ACCENT}" stroke-width="2"/>
''')

def icon_brand():
    return svg(72, 72, "Brand & product icon", f'''
<rect width="72" height="72" rx="16" fill="{DARK_SURF}" stroke="{PRIMARY}" stroke-width="1.5"/>
<polygon points="36,16 48,26 36,36 24,26" fill="{PRIMARY}" opacity="0.9"/>
<polygon points="36,36 48,26 56,36 36,48 16,36 24,26" fill="{ACCENT}" opacity="0.85"/>
<ellipse cx="36" cy="26" rx="26" ry="9" fill="none" stroke="{ACCENT}" stroke-width="1.5" opacity="0.6"/>
''')

def write(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    print(f"wrote {path} ({len(content)} bytes)")

write(f"{OUT}/hero-banner-dark.svg", hero(True))
write(f"{OUT}/hero-banner-light.svg", hero(False))
write(f"{OUT}/badges-strip.svg", badges_strip())
write(f"{OUT}/stack-ticker.svg", stack_ticker())
write(f"{OUT}/divider-flow.svg", divider_flow())
write(f"{OUT}/metrics-3d-dark.svg", metrics_3d(True))
write(f"{OUT}/metrics-3d-light.svg", metrics_3d(False))
write(f"{OUT}/roadmap-orbit.svg", roadmap_orbit())

for name in ["tokens", "components", "motion", "desk", "roadmap"]:
    write(f"{OUT}/nav/{name}.svg", nav_chip(name.capitalize()))

for name, fn in [("core", icon_core), ("motion", icon_motion), ("live", icon_live),
                  ("trading", icon_trading), ("brand", icon_brand)]:
    write(f"{OUT}/icons/ic-{name}.svg", fn())

print("done")
