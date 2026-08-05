MAISON NOIR — Premium Menswear Website
======================================

WHAT'S INSIDE
  index.html    — page structure (semantic, SEO + accessibility ready)
  style.css     — all styling, dark/light themes, animations, responsive
  script.js     — ALL CONTENT + behavior. Edit the CONFIG object at the top.
  assets/       — 73 on-brand placeholder graphics (SVG). Swap for real photos.
  gen_assets.py — optional: the script that generated the placeholder assets.

HOW TO RUN
  Just open index.html in any modern browser. No build step, no server needed.
  (For best results with some browsers, you can serve it: `python3 -m http.server`
   then visit http://localhost:8000)

HOW TO EDIT EVERYTHING (single place)
  Open script.js. The CONFIG object at the very top is the ONLY thing you edit
  to change site content. Labeled sections inside CONFIG:
    brand     — name, tagline, currency symbol, phone, whatsapp, email, address
    nav       — menu links
    announce  — rotating top announcement bar messages
    hero      — full-screen slideshow slides (title, subtitle, CTAs, image)
    usps      — the small benefit strip under the hero
    categories— the 10 category cards
    products  — the 16 products (name, brand, price, mrp, rating, colors,
                sizes, image, hover image, bestseller/sale flags, description)
    flashSale — countdown title + which products are on flash sale + duration
    brands    — the 8 featured brand logos
    why       — the "Why Choose Us" cards
    stats     — animated counters
    reviews   — customer testimonials
    instagram — the gallery images + profile link
    collections — the editorial collection blocks
    socials   — social media links
    footerCols / payments — footer link columns + payment icons

  CURRENCY: change CONFIG.brand.currency (e.g. "$", "₹", "€", "£").

SWAPPING IN REAL PHOTOS
  Replace the file paths in CONFIG (e.g. "assets/product-01.svg") with paths to
  your own images, or drop real images into assets/ using the same names.
  Each product has both a main image and a "hover" image for the hover-swap.

FEATURES INCLUDED
  Sticky glass nav, search overlay, wishlist + cart drawers (saved in browser),
  quick-view modal with size/color + image zoom, product filter + sort,
  hero auto-slideshow, flash-sale countdown, animated counters, reviews carousel,
  Instagram grid, newsletter, dark/light toggle, scroll progress, back-to-top,
  floating WhatsApp/Call/Live-chat, cookie consent, toasts, reveal-on-scroll.

No paid libraries. Font Awesome + Google Fonts load via CDN.
