#!/usr/bin/env python3
"""Generate self-contained, on-brand SVG placeholder assets for the MAISON NOIR site.
Aesthetic: ink-black / champagne-gold editorial luxury. Everything is vector so the
site stays fast, crisp on retina, and works fully offline."""
import os, math, random

A = "assets"
os.makedirs(A, exist_ok=True)
random.seed(7)

GOLD = "#C5A059"
GOLD_HI = "#E4C580"
INK = "#0A0A0B"
INK2 = "#17171A"
INK3 = "#222227"
PAPER = "#F4F1EA"

def write(name, svg):
    with open(os.path.join(A, name), "w") as f:
        f.write(svg.strip() + "\n")

# ---------------------------------------------------------------- garment silhouettes
def shirt(cx, cy, s, col):
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-46,-58 L-20,-70 L-8,-58 L0,-50 L8,-58 L20,-70 L46,-58 L60,-30 L40,-16 L36,-22 L36,80 L-36,80 L-36,-22 L-40,-16 L-60,-30 Z"/>
      <path d="M-20,-70 L-8,-58 L0,-50 L8,-58 L20,-70"/>
      <line x1="0" y1="-50" x2="0" y2="78"/>
    </g>'''

def tee(cx, cy, s, col):
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-44,-58 L-18,-66 Q0,-50 18,-66 L44,-58 L62,-26 L42,-12 L42,80 L-42,80 L-42,-12 L-62,-26 Z"/>
      <path d="M-18,-66 Q0,-44 18,-66"/>
    </g>'''

def jacket(cx, cy, s, col):
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-48,-58 L-18,-68 L0,-44 L18,-68 L48,-58 L62,-26 L44,-12 L44,82 L4,82 L4,-30 L-4,-30 L-4,82 L-44,82 L-44,-12 L-62,-26 Z"/>
      <path d="M-18,-68 L-2,-30 M18,-68 L2,-30"/>
      <circle cx="-2" cy="6" r="1.6" fill="{col}"/><circle cx="-2" cy="30" r="1.6" fill="{col}"/><circle cx="-2" cy="54" r="1.6" fill="{col}"/>
    </g>'''

def jeans(cx, cy, s, col):
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-40,-70 L40,-70 L40,-50 L36,86 L8,86 L0,-10 L-8,86 L-36,86 L-40,-50 Z"/>
      <line x1="-40" y1="-58" x2="40" y2="-58"/>
      <line x1="0" y1="-58" x2="0" y2="-10"/>
    </g>'''

def trouser(cx, cy, s, col):
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-34,-72 L34,-72 L40,-54 L34,88 L6,88 L0,-4 L-6,88 L-34,88 L-40,-54 Z"/>
      <line x1="-34" y1="-60" x2="34" y2="-60"/>
    </g>'''

def hoodie(cx, cy, s, col):
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-46,-52 L-20,-72 Q0,-58 20,-72 L46,-52 L62,-22 L44,-8 L44,82 L-44,82 L-44,-8 L-62,-22 Z"/>
      <path d="M-20,-72 Q0,-40 20,-72"/>
      <path d="M-16,-44 Q0,-30 16,-44" />
      <rect x="-22" y="34" width="44" height="26" rx="3"/>
    </g>'''

def shoe(cx, cy, s, col):
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-70,24 Q-72,-2 -52,-6 L-30,-10 Q-14,-30 6,-26 L18,-6 Q56,-2 70,18 Q72,30 58,32 L-58,32 Q-70,32 -70,24 Z"/>
      <path d="M-52,-6 L-44,18 M-30,-10 L-24,20 M-6,-22 L0,18"/>
      <line x1="-66" y1="32" x2="70" y2="32"/>
    </g>'''

def accessory(cx, cy, s, col):  # watch / belt buckle motif
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <rect x="-30" y="-30" width="60" height="60" rx="14"/>
      <rect x="-18" y="-58" width="36" height="30" rx="6"/>
      <rect x="-18" y="28" width="36" height="30" rx="6"/>
      <circle cx="0" cy="0" r="3" fill="{col}"/>
      <line x1="0" y1="0" x2="0" y2="-16"/><line x1="0" y1="0" x2="12" y2="6"/>
    </g>'''

def ethnic(cx, cy, s, col):  # kurta
    return f'''<g transform="translate({cx},{cy}) scale({s})" fill="none" stroke="{col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">
      <path d="M-44,-58 L-18,-68 L0,-52 L18,-68 L44,-58 L56,-28 L40,-16 L40,92 L-40,92 L-40,-16 L-56,-28 Z"/>
      <path d="M0,-52 L0,92"/>
      <path d="M0,-52 L-14,-30 M0,-52 L14,-30"/>
      <circle cx="0" cy="-18" r="1.4" fill="{col}"/><circle cx="0" cy="0" r="1.4" fill="{col}"/><circle cx="0" cy="18" r="1.4" fill="{col}"/>
    </g>'''

GARMENTS = {
 "shirt": shirt, "tee": tee, "jacket": jacket, "jeans": jeans,
 "trouser": trouser, "hoodie": hoodie, "shoe": shoe, "accessory": accessory, "ethnic": ethnic
}

def grain(seed, n=42):
    random.seed(seed)
    dots = []
    for _ in range(n):
        x = random.randint(0, 100); y = random.randint(0, 100)
        o = round(random.uniform(0.02, 0.06), 3)
        dots.append(f'<circle cx="{x}%" cy="{y}%" r="1" fill="#fff" opacity="{o}"/>')
    return "".join(dots)

# ---------------------------------------------------------------- product cards (front/back)
def product_svg(garment, tint1, tint2, label, sub, w=600, h=800, seed=1):
    fn = GARMENTS.get(garment, shirt)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{label}">
  <defs>
    <linearGradient id="bg{seed}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{tint1}"/><stop offset="1" stop-color="{tint2}"/>
    </linearGradient>
    <radialGradient id="vig{seed}" cx="50%" cy="38%" r="70%">
      <stop offset="0" stop-color="#fff" stop-opacity="0.06"/><stop offset="1" stop-color="#000" stop-opacity="0.30"/>
    </radialGradient>
  </defs>
  <rect width="{w}" height="{h}" fill="url(#bg{seed})"/>
  <rect width="{w}" height="{h}" fill="url(#vig{seed})"/>
  {grain(seed)}
  {fn(w/2, h/2-30, 2.05, GOLD)}
  <rect x="40" y="40" width="{w-80}" height="{h-80}" fill="none" stroke="{GOLD}" stroke-opacity="0.28" stroke-width="1"/>
  <text x="{w/2}" y="{h-110}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="44" fill="#F4F1EA" letter-spacing="1">{label}</text>
  <text x="{w/2}" y="{h-72}" text-anchor="middle" font-family="Jost, Helvetica, Arial, sans-serif" font-size="15" fill="{GOLD}" letter-spacing="5">{sub}</text>
</svg>'''

# Palette pairs for product variety (front)
PAIRS = [
    ("#1b1b20", "#0c0c0f"), ("#23201b", "#100e0b"), ("#1a2024", "#0b0e10"),
    ("#221b1f", "#100b0e"), ("#1d211c", "#0c0f0b"), ("#202020", "#0d0d0d"),
]

# 16 featured products: garment + label
PRODUCTS = [
    ("jacket","The Noir Blazer","TAILORED"),
    ("shirt","Oxford Heritage Shirt","ESSENTIALS"),
    ("tee","Pima Cotton Tee","BASICS"),
    ("jeans","Selvedge Denim","DENIM"),
    ("trouser","Wool Pleated Trouser","FORMAL"),
    ("hoodie","Heavyweight Hoodie","STREET"),
    ("jacket","Suede Bomber","OUTERWEAR"),
    ("shoe","Leather Derby","FOOTWEAR"),
    ("shirt","Linen Resort Shirt","SUMMER"),
    ("tee","Merino Crew Knit","KNITWEAR"),
    ("accessory","Gold Dial Watch","ACCESSORIES"),
    ("ethnic","Silk Bandhgala","ETHNIC"),
    ("jacket","Quilted Field Jacket","OUTERWEAR"),
    ("jeans","Tapered Black Jean","DENIM"),
    ("shoe","Suede Loafer","FOOTWEAR"),
    ("trouser","Cashmere Joggers","LEISURE"),
]
for i,(g,label,sub) in enumerate(PRODUCTS, start=1):
    p1,p2 = PAIRS[i % len(PAIRS)]
    write(f"product-{i:02d}.svg", product_svg(g, p1, p2, label, sub, seed=i))
    # back / hover image: warmer gold-washed alt
    write(f"product-{i:02d}-b.svg", product_svg(g, "#2a2118", "#120d07", label, "ALT VIEW", seed=i+50))

# ---------------------------------------------------------------- category tiles
CATS = [
    ("shirt","Shirts"),("tee","T-Shirts"),("jeans","Jeans"),("trouser","Trousers"),
    ("jacket","Blazers"),("jacket","Jackets"),("hoodie","Hoodies"),("ethnic","Ethnic Wear"),
    ("shoe","Shoes"),("accessory","Accessories"),
]
def category_svg(garment, label, seed):
    fn = GARMENTS.get(garment, shirt)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 640" role="img" aria-label="{label} category">
  <defs><linearGradient id="c{seed}" x1="0" y1="0" x2="0.6" y2="1">
    <stop offset="0" stop-color="#1a1a1f"/><stop offset="1" stop-color="#08080a"/></linearGradient></defs>
  <rect width="500" height="640" fill="url(#c{seed})"/>
  {grain(seed*3)}
  {fn(250, 300, 1.9, GOLD)}
  <text x="40" y="600" font-family="Cormorant Garamond, serif" font-size="30" fill="#F4F1EA">{label}</text>
</svg>'''
for i,(g,label) in enumerate(CATS, start=1):
    write(f"category-{i:02d}.svg", category_svg(g, label, i))

# ---------------------------------------------------------------- hero slides
def hero_svg(seed, garment, kicker):
    fn = GARMENTS.get(garment, jacket)
    figs = "".join(
        f'<g opacity="{round(0.05+0.04*k,2)}">{fn(300+k*430, 540+ (k%2)*20, 3.4, GOLD)}</g>'
        for k in range(4)
    )
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" role="img" aria-label="{kicker}">
  <defs>
    <linearGradient id="h{seed}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#101013"/><stop offset="0.55" stop-color="#0a0a0c"/><stop offset="1" stop-color="#1a150d"/>
    </linearGradient>
    <radialGradient id="hg{seed}" cx="68%" cy="40%" r="60%">
      <stop offset="0" stop-color="{GOLD}" stop-opacity="0.16"/><stop offset="1" stop-color="{GOLD}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#h{seed})"/>
  <rect width="1920" height="1080" fill="url(#hg{seed})"/>
  {grain(seed*5, 90)}
  {figs}
  {GARMENTS.get(garment, jacket)(1380, 540, 5.4, GOLD_HI)}
  <line x1="0" y1="1078" x2="1920" y2="1078" stroke="{GOLD}" stroke-opacity="0.4" stroke-width="2"/>
</svg>'''
for i,(g,k) in enumerate([("jacket","AW Collection"),("shoe","Footwear Edit"),("ethnic","Ceremony")], start=1):
    write(f"hero-{i}.svg", hero_svg(i, g, k))

# ---------------------------------------------------------------- collections (wide)
def collection_svg(seed, garment, label):
    fn = GARMENTS.get(garment, jacket)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="{label}">
  <defs><linearGradient id="col{seed}" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#1c1812"/><stop offset="1" stop-color="#090807"/></linearGradient></defs>
  <rect width="900" height="600" fill="url(#col{seed})"/>{grain(seed*7,60)}
  {fn(640, 320, 2.8, GOLD)}
  <text x="60" y="540" font-family="Cormorant Garamond, serif" font-size="40" fill="#F4F1EA">{label}</text>
</svg>'''
for i,(g,l) in enumerate([("jacket","Monochrome"),("ethnic","Ceremony"),("shoe","Street Luxe")], start=1):
    write(f"collection-{i}.svg", collection_svg(i, g, l))

# ---------------------------------------------------------------- instagram tiles
for i in range(1,9):
    g = ["shirt","tee","jacket","shoe","jeans","hoodie","accessory","ethnic"][i-1]
    fn = GARMENTS.get(g, shirt)
    write(f"insta-{i}.svg", f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="Instagram post">
  <defs><linearGradient id="ig{i}" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="{PAIRS[i%len(PAIRS)][0]}"/><stop offset="1" stop-color="#0a0a0c"/></linearGradient></defs>
  <rect width="400" height="400" fill="url(#ig{i})"/>{grain(i*11,30)}{fn(200,210,1.5,GOLD)}</svg>''')

# ---------------------------------------------------------------- review avatars
NAMES = ["AR","DV","MK","SR","JP","LA"]
for i,mono in enumerate(NAMES, start=1):
    write(f"avatar-{i}.svg", f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="Customer avatar">
  <defs><linearGradient id="av{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#23201b"/><stop offset="1" stop-color="#0c0c0f"/></linearGradient></defs>
  <circle cx="60" cy="60" r="60" fill="url(#av{i})"/>
  <circle cx="60" cy="60" r="58" fill="none" stroke="{GOLD}" stroke-opacity="0.5"/>
  <text x="60" y="74" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="42" fill="{GOLD}">{mono}</text></svg>''')

# ---------------------------------------------------------------- brand wordmarks
BRANDS = ["Nike","Adidas","Puma","Levi's","Allen Solly","Louis Philippe","Peter England","Tommy Hilfiger"]
for i,b in enumerate(BRANDS, start=1):
    write(f"brand-{i}.svg", f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90" role="img" aria-label="{b}">
  <rect width="260" height="90" fill="none"/>
  <text x="130" y="56" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="34" letter-spacing="2" fill="#C8C4BA">{b}</text></svg>''')

# ---------------------------------------------------------------- logo + favicon + og
LOGO = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Maison Noir monogram">
  <circle cx="32" cy="32" r="30" fill="none" stroke="{GOLD}" stroke-width="1.6"/>
  <text x="32" y="42" text-anchor="middle" font-family="Cormorant Garamond, serif" font-weight="600" font-size="34" fill="{GOLD}">M</text>
</svg>'''
write("logo.svg", LOGO)
write("favicon.svg", LOGO)

write("og-image.svg", f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" role="img" aria-label="Maison Noir">
  <rect width="1200" height="630" fill="{INK}"/>{grain(99,70)}
  <circle cx="600" cy="250" r="64" fill="none" stroke="{GOLD}" stroke-width="2.5"/>
  <text x="600" y="276" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="74" fill="{GOLD}">M</text>
  <text x="600" y="420" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="78" letter-spacing="8" fill="#F4F1EA">MAISON NOIR</text>
  <text x="600" y="475" text-anchor="middle" font-family="Jost, sans-serif" font-size="24" letter-spacing="10" fill="{GOLD}">MODERN MENSWEAR</text>
</svg>''')

print("Generated", len(os.listdir(A)), "asset files")
