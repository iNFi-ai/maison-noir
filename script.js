/* =====================================================================
   MAISON NOIR — script.js
   ▸ Edit ONLY the CONFIG object below to update the whole website:
     brand, contact, social links, hero, categories, products, prices,
     offers, reviews, footer — everything renders from here.
   ▸ Code below CONFIG is the engine; no need to touch it.
   ===================================================================== */

const CONFIG = {
  /* ---------------- BRAND & CONTACT ---------------- */
  brand: {
    name: "Maison Noir",
    tagline: "Modern luxury menswear, made for the man who pays attention to detail.",
    currency: "$",            // change to "₹", "€", "£" …
    phone: "+1 (212) 555-0147",
    whatsapp: "12125550147",  // digits only, country code first
    email: "concierge@maisonnoir.example",
    address: "12 Savile Row, Mayfair",
    copyright: "© " + new Date().getFullYear() + " Maison Noir. All rights reserved.",
  },

  /* ---------------- NAVIGATION ---------------- */
  nav: [
    { label: "Home",         href: "#home" },
    { label: "Shop",         href: "#shop" },
    { label: "New Arrivals", href: "#new" },
    { label: "Categories",   href: "#shop" },
    { label: "Collections",  href: "#collections" },
    { label: "Offers",       href: "#offers" },
    { label: "About",        href: "#why" },
    { label: "Contact",      href: "#contact" },
  ],

  /* ---------------- ANNOUNCEMENT BAR ---------------- */
  announcements: [
    "Complimentary express shipping on orders over $150",
    "New Autumn–Winter collection — now live",
    "Members get early access to private sales · Sign in",
  ],

  /* ---------------- HERO SLIDES ---------------- */
  hero: [
    {
      image: "assets/hero-1.svg",
      kicker: "Autumn / Winter '26",
      titleTop: "Tailored",
      titleBottom: "for the dark.",
      sub: "Sharp silhouettes in deep charcoal, midnight wool and brushed gold hardware.",
      primary: { label: "Shop Now", href: "#featured" },
      secondary: { label: "Explore Collection", href: "#collections" },
    },
    {
      image: "assets/hero-2.svg",
      kicker: "The Footwear Edit",
      titleTop: "Step",
      titleBottom: "into the room.",
      sub: "Hand-finished leather derbies and suede loafers built to be noticed.",
      primary: { label: "Shop Now", href: "#bestsellers" },
      secondary: { label: "Explore Collection", href: "#collections" },
    },
    {
      image: "assets/hero-3.svg",
      kicker: "Ceremony",
      titleTop: "Heritage,",
      titleBottom: "reimagined.",
      sub: "Silk bandhgalas and occasion tailoring for the moments that matter.",
      primary: { label: "Shop Now", href: "#shop" },
      secondary: { label: "Explore Collection", href: "#collections" },
    },
  ],

  /* ---------------- USP STRIP ---------------- */
  usps: [
    { icon: "fa-truck-fast",     title: "Free Express Shipping", sub: "On orders over $150" },
    { icon: "fa-rotate-left",    title: "30-Day Easy Returns",   sub: "No questions asked" },
    { icon: "fa-shield-halved",  title: "Secure Checkout",       sub: "256-bit encryption" },
    { icon: "fa-medal",          title: "Authentic Quality",     sub: "Crafted to last" },
  ],

  /* ---------------- CATEGORIES ---------------- */
  categories: [
    { name: "Shirts",      count: "48 styles", image: "assets/category-01.svg", key: "shirts" },
    { name: "T-Shirts",    count: "32 styles", image: "assets/category-02.svg", key: "tshirts" },
    { name: "Jeans",       count: "26 styles", image: "assets/category-03.svg", key: "jeans" },
    { name: "Trousers",    count: "30 styles", image: "assets/category-04.svg", key: "trousers" },
    { name: "Blazers",     count: "18 styles", image: "assets/category-05.svg", key: "blazers" },
    { name: "Jackets",     count: "22 styles", image: "assets/category-06.svg", key: "jackets" },
    { name: "Hoodies",     count: "20 styles", image: "assets/category-07.svg", key: "hoodies" },
    { name: "Ethnic Wear", count: "14 styles", image: "assets/category-08.svg", key: "ethnic" },
    { name: "Shoes",       count: "24 styles", image: "assets/category-09.svg", key: "shoes" },
    { name: "Accessories", count: "40 styles", image: "assets/category-10.svg", key: "accessories" },
  ],

  /* ---------------- PRODUCTS (the catalogue) ----------------
     price = sale price, mrp = original. discount auto-calculated.
     image = default, hover = second image shown on hover.
     flags: isNew, isBestseller, onSale control which sections show it. */
  products: [
    { id: 1,  name: "The Noir Blazer",        brand: "Maison Noir",  cat: "blazers",    price: 289, mrp: 420, rating: 4.9, reviews: 214, colors: ["#1b1b20","#3a3a42","#2a2118"], sizes: ["38","40","42","44"], image: "assets/product-01.svg", hover: "assets/product-01-b.svg", isBestseller: true, onSale: true, desc: "A single-breasted blazer in midnight wool with a soft-shoulder construction and horn buttons." },
    { id: 2,  name: "Oxford Heritage Shirt",  brand: "Maison Noir",  cat: "shirts",     price: 79,  mrp: 110, rating: 4.7, reviews: 388, colors: ["#f4f1ea","#2a3a4a","#23201b"], sizes: ["S","M","L","XL"],   image: "assets/product-02.svg", hover: "assets/product-02-b.svg", isNew: true, onSale: true, desc: "Classic button-down Oxford in heavyweight cotton with a refined point collar." },
    { id: 3,  name: "Pima Cotton Tee",        brand: "Studio M",     cat: "tshirts",    price: 38,  mrp: 55,  rating: 4.6, reviews: 502, colors: ["#0d0d0f","#f4f1ea","#6a6a72"], sizes: ["S","M","L","XL"],   image: "assets/product-03.svg", hover: "assets/product-03-b.svg", isNew: true, onSale: true, desc: "Buttery-soft Peruvian pima cotton tee with a clean crew neckline." },
    { id: 4,  name: "Selvedge Denim",         brand: "Indigo Line",  cat: "jeans",      price: 149, mrp: 198, rating: 4.8, reviews: 176, colors: ["#1a2530","#2a2a2e"], sizes: ["30","32","34","36"], image: "assets/product-04.svg", hover: "assets/product-04-b.svg", isBestseller: true, onSale: true, desc: "Raw 14oz Japanese selvedge denim with a tapered leg that wears in beautifully." },
    { id: 5,  name: "Wool Pleated Trouser",   brand: "Maison Noir",  cat: "trousers",   price: 129, mrp: 175, rating: 4.7, reviews: 142, colors: ["#23201b","#1b1b20","#3a3530"], sizes: ["30","32","34","36"], image: "assets/product-05.svg", hover: "assets/product-05-b.svg", onSale: true, desc: "Single-pleat wool trouser with a tailored break and side adjusters." },
    { id: 6,  name: "Heavyweight Hoodie",     brand: "Studio M",     cat: "hoodies",    price: 89,  mrp: 120, rating: 4.8, reviews: 410, colors: ["#0d0d0f","#3a3a42","#2a2118"], sizes: ["S","M","L","XL"],   image: "assets/product-06.svg", hover: "assets/product-06-b.svg", isNew: true, isBestseller: true, onSale: true, desc: "450gsm brushed-back cotton hoodie with a boxy, modern fit." },
    { id: 7,  name: "Suede Bomber",           brand: "Maison Noir",  cat: "jackets",    price: 349, mrp: 480, rating: 4.9, reviews: 98,  colors: ["#3a2a1a","#23201b","#1b1b20"], sizes: ["S","M","L","XL"],   image: "assets/product-07.svg", hover: "assets/product-07-b.svg", isBestseller: true, onSale: true, desc: "Goat-suede bomber with ribbed cuffs and a gold-tone two-way zip." },
    { id: 8,  name: "Leather Derby",          brand: "Atelier 9",    cat: "shoes",      price: 219, mrp: 290, rating: 4.8, reviews: 263, colors: ["#1b1b20","#3a2a1a"], sizes: ["7","8","9","10","11"], image: "assets/product-08.svg", hover: "assets/product-08-b.svg", isBestseller: true, onSale: true, desc: "Goodyear-welted derby in box calf leather with a leather sole." },
    { id: 9,  name: "Linen Resort Shirt",     brand: "Studio M",     cat: "shirts",     price: 69,  mrp: 95,  rating: 4.5, reviews: 187, colors: ["#f4f1ea","#23201b","#2a3a4a"], sizes: ["S","M","L","XL"],   image: "assets/product-09.svg", hover: "assets/product-09-b.svg", isNew: true, onSale: true, desc: "Breathable European linen with a relaxed camp collar." },
    { id: 10, name: "Merino Crew Knit",       brand: "Maison Noir",  cat: "tshirts",    price: 99,  mrp: 140, rating: 4.7, reviews: 156, colors: ["#23201b","#1b1b20","#6a6a72"], sizes: ["S","M","L","XL"],   image: "assets/product-10.svg", hover: "assets/product-10-b.svg", isNew: true, onSale: true, desc: "Fine-gauge extra-fine merino crew that layers under anything." },
    { id: 11, name: "Gold Dial Watch",        brand: "Atelier 9",    cat: "accessories",price: 459, mrp: 620, rating: 5.0, reviews: 77,  colors: ["#C5A059","#1b1b20"], sizes: ["One"],            image: "assets/product-11.svg", hover: "assets/product-11-b.svg", isBestseller: true, onSale: true, desc: "Automatic movement, sapphire crystal and a champagne sunburst dial." },
    { id: 12, name: "Silk Bandhgala",         brand: "Maison Noir",  cat: "ethnic",     price: 399, mrp: 540, rating: 4.9, reviews: 64,  colors: ["#23201b","#1b1b20","#3a2a1a"], sizes: ["38","40","42","44"], image: "assets/product-12.svg", hover: "assets/product-12-b.svg", isNew: true, onSale: true, desc: "Occasion bandhgala in textured silk with a structured mandarin collar." },
    { id: 13, name: "Quilted Field Jacket",   brand: "Indigo Line",  cat: "jackets",    price: 199, mrp: 260, rating: 4.6, reviews: 121, colors: ["#23201b","#1d211c","#1b1b20"], sizes: ["S","M","L","XL"],   image: "assets/product-13.svg", hover: "assets/product-13-b.svg", onSale: true, desc: "Diamond-quilted field jacket with a corduroy collar and snap front." },
    { id: 14, name: "Tapered Black Jean",     brand: "Indigo Line",  cat: "jeans",      price: 109, mrp: 150, rating: 4.7, reviews: 244, colors: ["#0d0d0f","#1a2530"], sizes: ["30","32","34","36"], image: "assets/product-14.svg", hover: "assets/product-14-b.svg", isBestseller: true, onSale: true, desc: "Stretch-comfort black denim with a clean, tapered modern leg." },
    { id: 15, name: "Suede Loafer",           brand: "Atelier 9",    cat: "shoes",      price: 189, mrp: 250, rating: 4.8, reviews: 139, colors: ["#3a2a1a","#1b1b20"], sizes: ["7","8","9","10","11"], image: "assets/product-15.svg", hover: "assets/product-15-b.svg", isNew: true, onSale: true, desc: "Unlined suede penny loafer with a flexible leather sole." },
    { id: 16, name: "Cashmere Joggers",       brand: "Maison Noir",  cat: "trousers",   price: 159, mrp: 220, rating: 4.9, reviews: 88,  colors: ["#3a3530","#23201b","#6a6a72"], sizes: ["S","M","L","XL"], image: "assets/product-16.svg", hover: "assets/product-16-b.svg", isBestseller: true, onSale: true, desc: "Cashmere-blend joggers with a tapered cuff — loungewear, elevated." },
  ],

  /* ---------------- FLASH SALE ---------------- */
  flashSale: {
    title: "Flash Sale",
    sub: "Up to 40% off selected pieces. When they're gone, they're gone.",
    // Sale ends N hours from page load. Set a fixed ISO date to use a real deadline:
    // endsAt: "2026-07-01T23:59:59",
    durationHours: 22,
    productIds: [1, 7, 11, 12],
  },

  /* ---------------- FEATURED BRANDS ---------------- */
  brands: [
    "assets/brand-1.svg","assets/brand-2.svg","assets/brand-3.svg","assets/brand-4.svg",
    "assets/brand-5.svg","assets/brand-6.svg","assets/brand-7.svg","assets/brand-8.svg",
  ],

  /* ---------------- WHY CHOOSE US ---------------- */
  why: [
    { icon: "fa-gem",            title: "Premium Quality",  text: "Natural fabrics and considered construction in every stitch." },
    { icon: "fa-truck-fast",     title: "Fast Delivery",    text: "Express dispatch within 24 hours, tracked to your door." },
    { icon: "fa-lock",           title: "Secure Payment",   text: "Encrypted checkout with every major payment method." },
    { icon: "fa-rotate-left",    title: "Easy Returns",     text: "Changed your mind? Return free within 30 days." },
    { icon: "fa-headset",        title: "Customer Support", text: "A real concierge team, available seven days a week." },
  ],

  /* ---------------- STATS / COUNTERS ---------------- */
  stats: [
    { value: 120000, suffix: "+", label: "Happy Customers" },
    { value: 850,    suffix: "+", label: "Premium Styles" },
    { value: 38,     suffix: "",  label: "Countries Shipped" },
    { value: 4.9,    suffix: "/5", label: "Average Rating", decimals: 1 },
  ],

  /* ---------------- REVIEWS ---------------- */
  reviews: [
    { text: "The tailoring is on another level. The Noir Blazer fits like it was made for me — I get compliments every time I wear it.", name: "Arjun R.", role: "Verified Buyer", avatar: "assets/avatar-1.svg", stars: 5 },
    { text: "Fast shipping, beautiful packaging, and the leather derbies are worth every penny. This is how online shopping should feel.", name: "Daniel V.", role: "Verified Buyer", avatar: "assets/avatar-2.svg", stars: 5 },
    { text: "I've ordered four times now. The quality is consistent and the returns process is genuinely effortless. A rare thing.", name: "Marcus K.", role: "Verified Buyer", avatar: "assets/avatar-3.svg", stars: 5 },
    { text: "The merino knit is the softest thing I own. Maison Noir has quietly become my entire wardrobe.", name: "Samuel R.", role: "Verified Buyer", avatar: "assets/avatar-4.svg", stars: 5 },
  ],

  /* ---------------- INSTAGRAM ---------------- */
  instagram: {
    handle: "@maisonnoir",
    title: "@maisonnoir",
    images: ["assets/insta-1.svg","assets/insta-2.svg","assets/insta-3.svg","assets/insta-4.svg","assets/insta-5.svg","assets/insta-6.svg","assets/insta-7.svg","assets/insta-8.svg"],
    url: "https://instagram.com",
  },

  /* ---------------- COLLECTIONS ---------------- */
  collections: [
    { title: "Monochrome", kicker: "Edit 01", image: "assets/collection-1.svg", href: "#featured" },
    { title: "Ceremony",   kicker: "Edit 02", image: "assets/collection-2.svg", href: "#shop" },
    { title: "Street Luxe",kicker: "Edit 03", image: "assets/collection-3.svg", href: "#new" },
  ],

  /* ---------------- SOCIAL LINKS ---------------- */
  socials: [
    { icon: "fa-instagram", url: "https://instagram.com" },
    { icon: "fa-facebook-f", url: "https://facebook.com" },
    { icon: "fa-x-twitter", url: "https://x.com" },
    { icon: "fa-pinterest-p", url: "https://pinterest.com" },
    { icon: "fa-youtube", url: "https://youtube.com" },
  ],

  /* ---------------- FOOTER COLUMNS ---------------- */
  footerCols: [
    { title: "Company",          links: ["About Us","Careers","Sustainability","Press","Store Locator"] },
    { title: "Categories",       links: ["Shirts","Blazers","Denim","Footwear","Accessories"] },
    { title: "Customer Service", links: ["Shipping","Returns & Exchanges","Size Guide","Track Order","FAQ"] },
    { title: "Legal",            links: ["Privacy Policy","Terms of Service","Cookie Policy","Accessibility"] },
  ],

  /* ---------------- PAYMENT ICONS (Font Awesome brand classes) ---------------- */
  payments: ["fa-cc-visa","fa-cc-mastercard","fa-cc-amex","fa-cc-paypal","fa-cc-apple-pay","fa-google-pay"],
};

/* =====================================================================
   ENGINE — no need to edit below for normal content changes
   ===================================================================== */
(() => {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const money = n => CONFIG.brand.currency + Number(n).toLocaleString();
  const discount = p => Math.round((1 - p.price / p.mrp) * 100);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- persisted state (cart + wishlist) ---- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("mn_" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("mn_" + k, JSON.stringify(v)); } catch {} },
  };
  let cart = store.get("cart", []);
  let wishlist = store.get("wishlist", []);
  const productById = id => CONFIG.products.find(p => p.id === id);

  /* ---- toast ---- */
  let toastTimer;
  function toast(msg, icon = "fa-circle-check") {
    const t = $("#toast");
    t.innerHTML = `<i class="fa-solid ${icon}"></i><span>${msg}</span>`;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-on"), 2600);
  }

  /* ---- lazy image helper (adds fade-in) ---- */
  function img(src, alt, cls = "") {
    return `<img src="${src}" alt="${alt}" class="${cls} fade-img" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" onerror="this.classList.add('is-loaded')" />`;
  }
  function markLoadedImages(scope = document) {
    $$("img.fade-img", scope).forEach(im => { if (im.complete) im.classList.add("is-loaded"); });
  }

  /* ================= RENDER: BRAND / NAV / FOOTER ================= */
  function renderChrome() {
    const b = CONFIG.brand;
    $("#brandName").textContent = b.name;
    $("#brandNameMobile").textContent = b.name;
    $("#brandNameFoot").textContent = b.name;
    $("#footerTag").textContent = b.tagline;
    $("#footerCopy").textContent = b.copyright;
    document.title = `${b.name} — Modern Luxury Menswear`;

    // primary + mobile nav
    const navHtml = CONFIG.nav.map(n => `<a href="${n.href}">${n.label}</a>`).join("");
    $("#primaryNav").innerHTML = navHtml;
    $("#mobileNavLinks").innerHTML = navHtml;
    $("#mobileNavFoot").innerHTML = `<span><i class="fa-solid fa-phone"></i> ${b.phone}</span><span><i class="fa-solid fa-envelope"></i> ${b.email}</span>`;

    // footer contact + socials
    $("#footerContact").innerHTML = `
      <a href="tel:${b.phone}"><i class="fa-solid fa-phone"></i>${b.phone}</a>
      <a href="mailto:${b.email}"><i class="fa-solid fa-envelope"></i>${b.email}</a>
      <span><i class="fa-solid fa-location-dot"></i>${b.address}</span>`;
    $("#socials").innerHTML = CONFIG.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="Social link"><i class="fa-brands ${s.icon}"></i></a>`).join("");

    // footer link columns
    $("#footerCols").innerHTML = CONFIG.footerCols.map(c =>
      `<div class="footer__col"><h4>${c.title}</h4>${c.links.map(l => `<a href="#">${l}</a>`).join("")}</div>`).join("");

    // payments
    $("#payIcons").innerHTML = CONFIG.payments.map(p => `<i class="fa-brands ${p}"></i>`).join("");

    // floaters / contact links
    $("#waFloat").href = `https://wa.me/${b.whatsapp}`;
    $("#callFloat").href = `tel:${b.phone}`;
  }

  /* ================= ANNOUNCEMENT ROTATOR ================= */
  function initAnnounce() {
    const items = CONFIG.announcements; let i = 0;
    const node = $("#announceText");
    const show = () => { node.textContent = items[i]; node.style.animation = "none"; node.offsetHeight; node.style.animation = ""; };
    show();
    let timer = setInterval(() => { i = (i + 1) % items.length; show(); }, 4500);
    $$("[data-announce]").forEach(btn => btn.addEventListener("click", () => {
      clearInterval(timer);
      i = btn.dataset.announce === "next" ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
      show();
      timer = setInterval(() => { i = (i + 1) % items.length; show(); }, 4500);
    }));
  }

  /* ================= HERO SLIDESHOW ================= */
  function renderHero() {
    const wrap = $("#heroSlides"); const dots = $("#heroDots");
    wrap.innerHTML = CONFIG.hero.map((s, i) => `
      <div class="hero__slide ${i === 0 ? "is-active" : ""}" role="group" aria-roledescription="slide">
        <img src="${s.image}" alt="${s.kicker}" class="hero__media" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
        <div class="hero__scrim"></div>
        <div class="hero__content">
          <p class="hero__kicker">${s.kicker}</p>
          <h1 class="hero__title">
            <span class="line"><span>${s.titleTop}</span></span>
            <span class="line"><span>${s.titleBottom}</span></span>
          </h1>
          <p class="hero__sub">${s.sub}</p>
          <div class="hero__cta">
            <a class="btn btn--gold" href="${s.primary.href}">${s.primary.label}</a>
            <a class="btn" href="${s.secondary.href}">${s.secondary.label}</a>
          </div>
        </div>
      </div>`).join("");
    dots.innerHTML = CONFIG.hero.map((_, i) =>
      `<button role="tab" class="${i === 0 ? "is-active" : ""}" aria-label="Slide ${i + 1}"></button>`).join("");

    const slides = $$(".hero__slide", wrap);
    const dotBtns = $$("button", dots);
    let idx = 0, timer;
    const go = n => {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === idx));
      dotBtns.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    };
    const auto = () => { if (reduceMotion) return; timer = setInterval(() => go(idx + 1), 6000); };
    const reset = () => { clearInterval(timer); auto(); };
    dotBtns.forEach((d, i) => d.addEventListener("click", () => { go(i); reset(); }));
    $('[data-hero="next"]').addEventListener("click", () => { go(idx + 1); reset(); });
    $('[data-hero="prev"]').addEventListener("click", () => { go(idx - 1); reset(); });
    auto();
  }

  /* ================= USPS ================= */
  function renderUsps() {
    $("#uspRow").innerHTML = CONFIG.usps.map(u => `
      <div class="usp__item"><i class="fa-solid ${u.icon}"></i><div><h4>${u.title}</h4><p>${u.sub}</p></div></div>`).join("");
  }

  /* ================= CATEGORIES ================= */
  function renderCategories() {
    $("#categoryGrid").innerHTML = CONFIG.categories.map(c => `
      <a class="cat-card reveal" href="#featured" data-cat="${c.key}" aria-label="${c.name}">
        ${img(c.image, c.name)}
        <div class="cat-card__label"><span>${c.count}</span><h3>${c.name}</h3></div>
        <span class="cat-card__go"><i class="fa-solid fa-arrow-right"></i></span>
      </a>`).join("");
    // clicking a category filters the featured grid
    $$("#categoryGrid .cat-card").forEach(card => card.addEventListener("click", () => {
      const key = card.dataset.cat;
      const chip = $(`.chip[data-filter="${key}"]`);
      if (chip) chip.click();
    }));
  }

  /* ================= PRODUCT CARD ================= */
  function starHtml(rating) {
    let s = "";
    for (let i = 1; i <= 5; i++) s += `<i class="fa-${i <= Math.round(rating) ? "solid" : "regular"} fa-star"></i>`;
    return s;
  }
  function cardHtml(p) {
    const wished = wishlist.includes(p.id);
    return `
    <article class="card" data-id="${p.id}" data-cat="${p.cat}" data-price="${p.price}" data-rating="${p.rating}" data-discount="${discount(p)}">
      <div class="card__media">
        <div class="card__badges">
          ${p.onSale ? `<span class="tag tag--sale">-${discount(p)}%</span>` : ""}
          ${p.isNew ? `<span class="tag tag--new">New</span>` : ""}
        </div>
        <div class="card__icons">
          <button class="card__icon js-wish ${wished ? "is-wished" : ""}" data-id="${p.id}" aria-label="Add to wishlist"><i class="fa-${wished ? "solid" : "regular"} fa-heart"></i></button>
          <button class="card__icon js-quick" data-id="${p.id}" aria-label="Quick view"><i class="fa-regular fa-eye"></i></button>
        </div>
        <img src="${p.image}" alt="${p.name}" class="card__img card__img--front fade-img" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" />
        <img src="${p.hover}" alt="" aria-hidden="true" class="card__img card__img--back fade-img" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" />
        <div class="card__quick">
          <button class="btn btn--sm js-add" data-id="${p.id}">Add to Cart</button>
          <button class="btn btn--sm btn--gold js-buy" data-id="${p.id}">Buy Now</button>
        </div>
      </div>
      <div class="card__body">
        <span class="card__brand">${p.brand}</span>
        <h3 class="card__name">${p.name}</h3>
        <div class="card__rating">${starHtml(p.rating)} <span class="count">(${p.reviews})</span></div>
        <div class="card__price">
          <span class="now">${money(p.price)}</span>
          ${p.mrp > p.price ? `<span class="was">${money(p.mrp)}</span><span class="off">-${discount(p)}%</span>` : ""}
        </div>
        <div class="card__swatches">${p.colors.map(c => `<span class="swatch" style="background:${c}" title="Colour"></span>`).join("")}</div>
      </div>
    </article>`;
  }

  /* ================= FEATURED GRID (filter + sort) ================= */
  let activeFilter = "all", activeSort = "featured";
  function renderFilters() {
    const cats = ["all", ...new Set(CONFIG.products.map(p => p.cat))];
    const label = k => k === "all" ? "All" : (CONFIG.categories.find(c => c.key === k)?.name || k);
    $("#filterChips").innerHTML = cats.map(k =>
      `<button class="chip ${k === "all" ? "is-active" : ""}" data-filter="${k}">${label(k)}</button>`).join("");
    $$("#filterChips .chip").forEach(chip => chip.addEventListener("click", () => {
      $$("#filterChips .chip").forEach(c => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeFilter = chip.dataset.filter;
      renderFeatured();
      $("#featured").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }));
  }
  function renderFeatured() {
    let list = CONFIG.products.filter(p => activeFilter === "all" || p.cat === activeFilter);
    const sorters = {
      "price-asc":  (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      "rating":     (a, b) => b.rating - a.rating,
      "discount":   (a, b) => discount(b) - discount(a),
      "featured":   () => 0,
    };
    list = [...list].sort(sorters[activeSort]);
    $("#productGrid").innerHTML = list.map(cardHtml).join("") ||
      `<p class="drawer__empty">No products in this category yet.</p>`;
    bindCardEvents($("#productGrid"));
    observeCards();
    markLoadedImages($("#productGrid"));
  }

  /* ================= NEW ARRIVALS + BEST SELLERS ================= */
  function renderArrivals() {
    const list = CONFIG.products.filter(p => p.isNew);
    $("#arrivalsSlider").innerHTML = list.map(cardHtml).join("");
    bindCardEvents($("#arrivalsSlider"));
    // slider arrows
    const slider = $("#arrivalsSlider");
    const step = () => Math.min(slider.clientWidth * 0.8, 360);
    $('[data-slider="next"]').addEventListener("click", () => slider.scrollBy({ left: step(), behavior: "smooth" }));
    $('[data-slider="prev"]').addEventListener("click", () => slider.scrollBy({ left: -step(), behavior: "smooth" }));
  }
  function renderBestsellers() {
    const list = CONFIG.products.filter(p => p.isBestseller).slice(0, 5);
    $("#bestsellerGrid").innerHTML = list.map(cardHtml).join("");
    bindCardEvents($("#bestsellerGrid"));
    observeCards();
  }

  /* ================= FLASH SALE ================= */
  function renderFlash() {
    const f = CONFIG.flashSale;
    $("#flashTitle").textContent = f.title;
    $("#flashSub").textContent = f.sub;
    $("#flashItems").innerHTML = f.productIds.map(id => {
      const p = productById(id); if (!p) return "";
      return `<button class="flash-item js-quick" data-id="${p.id}" aria-label="${p.name}">
        ${img(p.image, p.name)}<h4>${p.name}</h4>
        <p class="price">${money(p.price)} <span style="color:#9a978f;text-decoration:line-through;font-size:.8rem">${money(p.mrp)}</span></p>
      </button>`;
    }).join("");
    bindCardEvents($("#flashItems"));

    // countdown
    const end = f.endsAt ? new Date(f.endsAt).getTime() : Date.now() + (f.durationHours || 24) * 3600 * 1000;
    const cd = $("#countdown");
    const cells = [["days","Days"],["hours","Hours"],["mins","Mins"],["secs","Secs"]];
    cd.innerHTML = cells.map(([k, l]) => `<div class="count-cell"><div class="num" data-k="${k}">00</div><div class="lbl">${l}</div></div>`).join("");
    const pad = n => String(n).padStart(2, "0");
    const tick = () => {
      let diff = Math.max(0, end - Date.now());
      const d = Math.floor(diff / 86400000); diff -= d * 86400000;
      const h = Math.floor(diff / 3600000);  diff -= h * 3600000;
      const m = Math.floor(diff / 60000);     diff -= m * 60000;
      const s = Math.floor(diff / 1000);
      cd.querySelector('[data-k="days"]').textContent = pad(d);
      cd.querySelector('[data-k="hours"]').textContent = pad(h);
      cd.querySelector('[data-k="mins"]').textContent = pad(m);
      cd.querySelector('[data-k="secs"]').textContent = pad(s);
    };
    tick(); setInterval(tick, 1000);
  }

  /* ================= COLLECTIONS / BRANDS / WHY / INSTA ================= */
  function renderCollections() {
    $("#collections").innerHTML = CONFIG.collections.map(c => `
      <a class="collection reveal" href="${c.href}">
        ${img(c.image, c.title)}
        <div class="collection__c"><p class="eyebrow">${c.kicker}</p><h3>${c.title}</h3>
          <a href="${c.href}">Discover <i class="fa-solid fa-arrow-right"></i></a></div>
      </a>`).join("");
  }
  function renderBrands() {
    const set = CONFIG.brands.map(b => `<img src="${b}" alt="Brand" />`).join("");
    $("#brandTrack").innerHTML = set + set; // duplicate for seamless marquee
  }
  function renderWhy() {
    $("#whyGrid").innerHTML = CONFIG.why.map(w => `
      <div class="why-card reveal"><div class="why-card__ico"><i class="fa-solid ${w.icon}"></i></div>
        <h4>${w.title}</h4><p>${w.text}</p></div>`).join("");
  }
  function renderInstagram() {
    $("#instaTitle").textContent = CONFIG.instagram.title;
    $("#instaGrid").innerHTML = CONFIG.instagram.images.map(src =>
      `<a class="insta-tile" href="${CONFIG.instagram.url}" target="_blank" rel="noopener" aria-label="Instagram post">${img(src, "Instagram post")}</a>`).join("");
  }

  /* ================= STATS / COUNTERS ================= */
  function renderStats() {
    $("#statsRow").innerHTML = CONFIG.stats.map(s =>
      `<div class="stat"><div class="stat__num" data-target="${s.value}" data-suffix="${s.suffix}" data-dec="${s.decimals || 0}">0</div><div class="stat__lbl">${s.label}</div></div>`).join("");
  }
  function animateCounters() {
    $$(".stat__num").forEach(node => {
      const target = parseFloat(node.dataset.target);
      const dec = parseInt(node.dataset.dec);
      const suffix = node.dataset.suffix;
      const fmt = v => (dec ? v.toFixed(dec) : Math.round(v).toLocaleString()) + suffix;
      if (reduceMotion) { node.textContent = fmt(target); return; }
      const dur = 1600, t0 = performance.now();
      const run = t => {
        const k = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - k, 3);
        node.textContent = fmt(target * eased);
        if (k < 1) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
    });
  }

  /* ================= REVIEWS CAROUSEL ================= */
  function renderReviews() {
    const track = $("#reviewTrack"); const dots = $("#reviewDots");
    track.innerHTML = CONFIG.reviews.map(r => `
      <div class="review"><div class="review__card">
        <div class="review__stars">${"★".repeat(r.stars)}</div>
        <p class="review__text">"${r.text}"</p>
        <div class="review__person">${img(r.avatar, r.name)}<div><div class="name">${r.name}</div><div class="role">${r.role}</div></div></div>
      </div></div>`).join("");
    dots.innerHTML = CONFIG.reviews.map((_, i) => `<button class="${i === 0 ? "is-active" : ""}" aria-label="Review ${i + 1}"></button>`).join("");

    let idx = 0, timer; const n = CONFIG.reviews.length;
    const dotBtns = $$("button", dots);
    const go = i => { idx = (i + n) % n; track.style.transform = `translateX(-${idx * 100}%)`; dotBtns.forEach((d, k) => d.classList.toggle("is-active", k === idx)); };
    const auto = () => { if (!reduceMotion) timer = setInterval(() => go(idx + 1), 5500); };
    const reset = () => { clearInterval(timer); auto(); };
    dotBtns.forEach((d, i) => d.addEventListener("click", () => { go(i); reset(); }));
    $('[data-review="next"]').addEventListener("click", () => { go(idx + 1); reset(); });
    $('[data-review="prev"]').addEventListener("click", () => { go(idx - 1); reset(); });
    auto();
  }

  /* ================= CARD EVENTS (add / buy / wish / quick) ================= */
  function bindCardEvents(scope) {
    $$(".js-add", scope).forEach(b => b.addEventListener("click", e => { e.preventDefault(); addToCart(+b.dataset.id); }));
    $$(".js-buy", scope).forEach(b => b.addEventListener("click", e => { e.preventDefault(); addToCart(+b.dataset.id); openDrawer("#cartDrawer"); }));
    $$(".js-wish", scope).forEach(b => b.addEventListener("click", e => { e.preventDefault(); toggleWish(+b.dataset.id); }));
    $$(".js-quick", scope).forEach(b => b.addEventListener("click", e => { e.preventDefault(); openQuickView(+b.dataset.id); }));
  }

  /* ================= CART ================= */
  function addToCart(id, size = null, qty = 1) {
    const p = productById(id); if (!p) return;
    const sz = size || p.sizes[0];
    const line = cart.find(l => l.id === id && l.size === sz);
    if (line) line.qty += qty; else cart.push({ id, size: sz, qty });
    store.set("cart", cart);
    updateCount(); renderCart();
    toast(`${p.name} added to bag`, "fa-bag-shopping");
  }
  function changeQty(idx, delta) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    store.set("cart", cart); updateCount(); renderCart();
  }
  function removeLine(idx) { cart.splice(idx, 1); store.set("cart", cart); updateCount(); renderCart(); }
  function cartTotal() { return cart.reduce((s, l) => s + productById(l.id).price * l.qty, 0); }
  function updateCount() {
    $("#cartCount").textContent = cart.reduce((s, l) => s + l.qty, 0);
    $("#wishCount").textContent = wishlist.length;
  }
  function renderCart() {
    const body = $("#cartBody"), foot = $("#cartFoot");
    if (!cart.length) {
      body.innerHTML = `<div class="drawer__empty"><i class="fa-solid fa-bag-shopping"></i><p>Your bag is empty.</p></div>`;
      foot.innerHTML = ""; return;
    }
    body.innerHTML = cart.map((l, i) => {
      const p = productById(l.id);
      return `<div class="line-item">
        ${img(p.image, p.name)}
        <div class="line-item__info">
          <h4>${p.name}</h4><div class="meta">Size ${l.size} · ${p.brand}</div>
          <div class="price">${money(p.price)}</div>
          <div class="qty"><button data-act="dec" data-i="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-act="inc" data-i="${i}" aria-label="Increase">+</button></div>
        </div>
        <button class="line-item__remove" data-act="rm" data-i="${i}" aria-label="Remove">Remove</button>
      </div>`;
    }).join("");
    foot.innerHTML = `
      <div class="drawer__total"><span>Subtotal</span><b>${money(cartTotal())}</b></div>
      <button class="btn btn--solid btn--full">Checkout</button>
      <p style="text-align:center;color:var(--muted);font-size:.78rem">Shipping & taxes calculated at checkout</p>`;
    $$("#cartBody [data-act]").forEach(btn => btn.addEventListener("click", () => {
      const i = +btn.dataset.i;
      if (btn.dataset.act === "inc") changeQty(i, 1);
      if (btn.dataset.act === "dec") changeQty(i, -1);
      if (btn.dataset.act === "rm") removeLine(i);
    }));
    $("#cartFoot .btn--solid")?.addEventListener("click", () => toast("Checkout is a demo in this template", "fa-circle-info"));
  }

  /* ================= WISHLIST ================= */
  function toggleWish(id) {
    const i = wishlist.indexOf(id);
    if (i > -1) { wishlist.splice(i, 1); toast("Removed from wishlist", "fa-heart-crack"); }
    else { wishlist.push(id); toast("Saved to wishlist", "fa-heart"); }
    store.set("wishlist", wishlist);
    updateCount(); renderWish();
    // refresh heart icons across all grids
    $$(".js-wish").forEach(b => {
      const on = wishlist.includes(+b.dataset.id);
      b.classList.toggle("is-wished", on);
      b.querySelector("i").className = `fa-${on ? "solid" : "regular"} fa-heart`;
    });
  }
  function renderWish() {
    const body = $("#wishBody");
    if (!wishlist.length) { body.innerHTML = `<div class="drawer__empty"><i class="fa-regular fa-heart"></i><p>Your wishlist is empty.</p></div>`; return; }
    body.innerHTML = wishlist.map(id => {
      const p = productById(id);
      return `<div class="line-item">
        ${img(p.image, p.name)}
        <div class="line-item__info"><h4>${p.name}</h4><div class="meta">${p.brand}</div><div class="price">${money(p.price)}</div>
          <button class="btn btn--sm js-wadd" data-id="${id}" style="margin-top:8px">Add to Bag</button></div>
        <button class="line-item__remove js-wrm" data-id="${id}">Remove</button>
      </div>`;
    }).join("");
    $$("#wishBody .js-wadd").forEach(b => b.addEventListener("click", () => addToCart(+b.dataset.id)));
    $$("#wishBody .js-wrm").forEach(b => b.addEventListener("click", () => toggleWish(+b.dataset.id)));
  }

  /* ================= QUICK VIEW + IMAGE ZOOM ================= */
  function openQuickView(id) {
    const p = productById(id); if (!p) return;
    const panel = $("#quickViewPanel");
    panel.innerHTML = `
      <div class="qv">
        <div class="qv__media">
          <span class="qv__zoom"><i class="fa-solid fa-magnifying-glass-plus"></i> Hover to zoom</span>
          <img src="${p.image}" alt="${p.name}" id="qvImg" />
        </div>
        <div class="qv__info">
          <button class="icon-btn qv__close" id="qvClose" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
          <span class="qv__brand">${p.brand}</span>
          <h3 class="qv__name">${p.name}</h3>
          <div class="card__rating">${starHtml(p.rating)} <span class="count">(${p.reviews} reviews)</span></div>
          <div class="qv__price"><span class="now">${money(p.price)}</span>${p.mrp > p.price ? `<span class="was">${money(p.mrp)}</span><span class="off">-${discount(p)}% off</span>` : ""}</div>
          <p class="qv__desc">${p.desc}</p>
          <p class="qv__opt-label">Colour</p>
          <div class="qv__swatches">${p.colors.map((c, i) => `<span class="swatch ${i === 0 ? "is-active" : ""}" style="background:${c}"></span>`).join("")}</div>
          <p class="qv__opt-label">Size</p>
          <div class="qv__sizes">${p.sizes.map((s, i) => `<button class="size-pill ${i === 0 ? "is-active" : ""}">${s}</button>`).join("")}</div>
          <div class="qv__actions">
            <button class="btn btn--solid btn--full" id="qvAdd">Add to Bag</button>
            <button class="icon-btn round" id="qvWish" aria-label="Wishlist"><i class="fa-${wishlist.includes(id) ? "solid" : "regular"} fa-heart"></i></button>
          </div>
        </div>
      </div>`;
    $("#quickView").classList.add("is-open");
    $("#quickView").setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    let chosenSize = p.sizes[0];
    $$(".size-pill", panel).forEach(b => b.addEventListener("click", () => {
      $$(".size-pill", panel).forEach(x => x.classList.remove("is-active"));
      b.classList.add("is-active"); chosenSize = b.textContent;
    }));
    $$(".qv__swatches .swatch", panel).forEach(b => b.addEventListener("click", () => {
      $$(".qv__swatches .swatch", panel).forEach(x => x.classList.remove("is-active")); b.classList.add("is-active");
    }));
    $("#qvAdd").addEventListener("click", () => { addToCart(id, chosenSize); closeQuickView(); openDrawer("#cartDrawer"); });
    $("#qvWish").addEventListener("click", () => { toggleWish(id); $("#qvWish i").className = `fa-${wishlist.includes(id) ? "solid" : "regular"} fa-heart`; });
    $("#qvClose").addEventListener("click", closeQuickView);

    // image zoom (magnify on hover)
    const im = $("#qvImg");
    im.addEventListener("mousemove", e => {
      const r = im.getBoundingClientRect();
      im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
      im.style.transform = "scale(1.9)";
    });
    im.addEventListener("mouseleave", () => { im.style.transform = "scale(1)"; im.style.transformOrigin = "center"; });
  }
  function closeQuickView() {
    $("#quickView").classList.remove("is-open");
    $("#quickView").setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ================= SEARCH ================= */
  function initSearch() {
    const overlay = $("#searchOverlay"), input = $("#searchInput"), results = $("#searchResults");
    const open = () => { overlay.classList.add("is-open"); overlay.setAttribute("aria-hidden", "false"); setTimeout(() => input.focus(), 120); };
    const close = () => { overlay.classList.remove("is-open"); overlay.setAttribute("aria-hidden", "true"); input.value = ""; results.innerHTML = ""; };
    $("#searchToggle").addEventListener("click", open);
    $("#searchClose").addEventListener("click", close);
    overlay.addEventListener("click", e => { if (e.target === overlay) close(); });

    const suggest = ["Blazer", "Denim", "Loafer", "Hoodie"];
    $("#searchSuggest").innerHTML = suggest.map(s => `<button>${s}</button>`).join("");
    $$("#searchSuggest button").forEach(b => b.addEventListener("click", () => { input.value = b.textContent; run(); }));

    const run = () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { results.innerHTML = ""; return; }
      const hits = CONFIG.products.filter(p =>
        p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.cat.includes(q));
      results.innerHTML = hits.length
        ? hits.map(p => `<button class="search-result js-sresult" data-id="${p.id}">
            ${img(p.image, p.name)}
            <div><div class="search-result__name">${p.name}</div><div class="search-result__meta">${p.brand} · ${money(p.price)}</div></div>
          </button>`).join("")
        : `<p class="search-result__meta" style="padding:10px">No matches for "${q}".</p>`;
      $$(".js-sresult").forEach(b => b.addEventListener("click", () => { close(); openQuickView(+b.dataset.id); }));
    };
    input.addEventListener("input", run);
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  /* ================= DRAWERS / OVERLAY ================= */
  function openDrawer(sel) {
    $(sel).classList.add("is-open");
    $(sel).setAttribute("aria-hidden", "false");
    $("#overlay").hidden = false; requestAnimationFrame(() => $("#overlay").classList.add("is-on"));
    document.body.style.overflow = "hidden";
  }
  function closeAll() {
    $$(".drawer").forEach(d => { d.classList.remove("is-open"); d.setAttribute("aria-hidden", "true"); });
    $("#mobileNav").classList.remove("is-open");
    $("#burger").setAttribute("aria-expanded", "false");
    $("#overlay").classList.remove("is-on");
    setTimeout(() => { if (!$(".drawer.is-open") && !$(".mobile-nav.is-open")) $("#overlay").hidden = true; }, 400);
    document.body.style.overflow = "";
  }
  function initDrawers() {
    $("#cartToggle").addEventListener("click", () => { renderCart(); openDrawer("#cartDrawer"); });
    $("#wishlistToggle").addEventListener("click", () => { renderWish(); openDrawer("#wishDrawer"); });
    $("#cartClose").addEventListener("click", closeAll);
    $("#wishClose").addEventListener("click", closeAll);
    $("#overlay").addEventListener("click", closeAll);
    $("#quickView").addEventListener("click", e => { if (e.target.id === "quickView") closeQuickView(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") { closeAll(); closeQuickView(); } });
    $("#accountToggle").addEventListener("click", () => toast("Account area is a demo in this template", "fa-user"));
  }

  /* ================= MOBILE NAV ================= */
  function initMobileNav() {
    const burger = $("#burger");
    burger.addEventListener("click", () => {
      $("#mobileNav").classList.add("is-open");
      burger.setAttribute("aria-expanded", "true");
      $("#overlay").hidden = false; requestAnimationFrame(() => $("#overlay").classList.add("is-on"));
    });
    $("#mobileClose").addEventListener("click", closeAll);
    $$("#mobileNavLinks a").forEach(a => a.addEventListener("click", closeAll));
  }

  /* ================= THEME TOGGLE ================= */
  function initTheme() {
    const saved = store.get("theme", null);
    const initial = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setTheme(initial);
    $("#themeToggle").addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      setTheme(next); store.set("theme", next);
    });
    function setTheme(t) {
      document.documentElement.dataset.theme = t;
      $("#themeToggle i").className = t === "dark" ? "fa-solid fa-moon" : "fa-solid fa-sun";
      $('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#0A0A0B" : "#F7F5F0");
    }
  }

  /* ================= HEADER SCROLL (hide on down, progress, back-to-top) ================= */
  function initScroll() {
    const header = $("#header"), progress = $("#scrollProgress"), toTop = $("#toTop");
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      header.classList.toggle("is-scrolled", y > 10);
      header.classList.toggle("is-hidden", y > last && y > 400);
      last = y;
      toTop.classList.toggle("is-on", y > 600);
      // active nav link
      let current = "";
      $$("main section[id]").forEach(s => { if (s.offsetTop - 120 <= y) current = s.id; });
      $$("#primaryNav a").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + current));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
  }

  /* ================= REVEAL ON SCROLL + COUNTERS ================= */
  let cardObserver, countersDone = false;
  function observeCards() {
    if (!cardObserver) {
      cardObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add("in"), (i % 4) * 70); obs.unobserve(e.target); } });
      }, { threshold: 0.12 });
    }
    $$(".card:not(.in)").forEach(c => { if (!c.closest(".slider")) cardObserver.observe(c); });
  }
  function initReveal() {
    const ro = new IntersectionObserver((entries, obs) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    $$(".reveal").forEach(n => ro.observe(n));

    const so = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting && !countersDone) { countersDone = true; animateCounters(); } });
    }, { threshold: 0.4 });
    so.observe($(".stats"));
    observeCards();
  }

  /* ================= NEWSLETTER ================= */
  function initNewsletter() {
    const btn = $("#newsBtn"), input = $("#newsEmail"), note = $("#newsNote");
    const submit = () => {
      const v = input.value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { note.style.color = "#e0736a"; note.textContent = "Please enter a valid email address."; return; }
      note.style.color = "var(--gold)"; note.textContent = "Welcome to the Maison. Check your inbox.";
      input.value = "";
    };
    btn.addEventListener("click", submit);
    input.addEventListener("keydown", e => { if (e.key === "Enter") submit(); });
  }

  /* ================= LIVE CHAT (placeholder) ================= */
  function initChat() {
    const widget = $("#chatWidget"), body = $("#chatBody"), input = $("#chatInput");
    const seed = [
      { who: "bot", text: "Welcome to Maison Noir. How can our concierge help you today?" },
      { who: "bot", text: "Ask about sizing, shipping, or styling — we're here." },
    ];
    const push = (who, text) => { body.appendChild(el("div", `chat-msg chat-msg--${who === "bot" ? "bot" : "me"}`, text)); body.scrollTop = body.scrollHeight; };
    seed.forEach(m => push(m.who, m.text));
    const open = () => { widget.classList.add("is-open"); widget.setAttribute("aria-hidden", "false"); setTimeout(() => input.focus(), 200); };
    $("#chatFloat").addEventListener("click", () => widget.classList.contains("is-open") ? widget.classList.remove("is-open") : open());
    $("#chatClose").addEventListener("click", () => widget.classList.remove("is-open"));
    const send = () => {
      const v = input.value.trim(); if (!v) return;
      push("me", v); input.value = "";
      setTimeout(() => push("bot", "Thanks! A stylist will reply shortly. (This is a demo widget.)"), 700);
    };
    $("#chatSend").addEventListener("click", send);
    input.addEventListener("keydown", e => { if (e.key === "Enter") send(); });
  }

  /* ================= COOKIE CONSENT ================= */
  function initCookie() {
    const c = $("#cookie");
    if (store.get("cookie", null)) return;
    setTimeout(() => { c.classList.add("is-on"); c.setAttribute("aria-hidden", "false"); }, 1400);
    const dismiss = v => { store.set("cookie", v); c.classList.remove("is-on"); c.setAttribute("aria-hidden", "true"); };
    $("#cookieAccept").addEventListener("click", () => dismiss("accepted"));
    $("#cookieDecline").addEventListener("click", () => dismiss("declined"));
  }

  /* ================= LOADER ================= */
  function initLoader() {
    window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("is-done"), 350));
    // safety: never block UI for more than 2.5s
    setTimeout(() => $("#loader").classList.add("is-done"), 2500);
  }

  /* ================= INIT ================= */
  function init() {
    renderChrome();
    initAnnounce();
    renderHero();
    renderUsps();
    renderCategories();
    renderFilters();
    $("#sortSelect").addEventListener("change", e => { activeSort = e.target.value; renderFeatured(); });
    renderFeatured();
    renderArrivals();
    renderFlash();
    renderBestsellers();
    renderCollections();
    renderBrands();
    renderWhy();
    renderStats();
    renderReviews();
    renderInstagram();

    initTheme();
    initSearch();
    initDrawers();
    initMobileNav();
    initScroll();
    initReveal();
    initNewsletter();
    initChat();
    initCookie();
    initLoader();

    updateCount();
    markLoadedImages();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
