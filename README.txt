<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <!-- ============================================================
       MAISON NOIR — Premium Menswear
       index.html · structure only. ALL content is driven by the
       CONFIG object at the top of script.js (single source of truth).
       ============================================================ -->
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <meta name="theme-color" content="#0A0A0B" />

  <!-- ---------- SEO ---------- -->
  <title>Maison Noir — Modern Luxury Menswear | Shirts, Suits, Denim & More</title>
  <meta name="description" content="Maison Noir is a premium men's clothing brand. Shop tailored blazers, heritage shirts, selvedge denim, footwear and accessories. Free shipping, easy returns, secure checkout." />
  <meta name="keywords" content="men's clothing, luxury menswear, blazers, shirts, jeans, trousers, hoodies, ethnic wear, shoes, accessories" />
  <meta name="author" content="Maison Noir" />
  <link rel="canonical" href="https://www.maisonnoir.example/" />
  <meta name="robots" content="index, follow" />

  <!-- ---------- Open Graph / Twitter ---------- -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Maison Noir — Modern Luxury Menswear" />
  <meta property="og:description" content="Tailored blazers, heritage shirts, selvedge denim and more. Designed for the modern man." />
  <meta property="og:image" content="assets/og-image.svg" />
  <meta property="og:url" content="https://www.maisonnoir.example/" />
  <meta name="twitter:card" content="summary_large_image" />

  <!-- ---------- Icons ---------- -->
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg" />
  <link rel="apple-touch-icon" href="assets/logo.svg" />

  <!-- ---------- Fonts (Google) ---------- -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet" />

  <!-- ---------- Font Awesome (free) ---------- -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3w6A==" crossorigin="anonymous" referrerpolicy="no-referrer" />

  <link rel="stylesheet" href="style.css" />

  <!-- ---------- Structured data (SEO) ---------- -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "Maison Noir",
    "description": "Premium men's clothing brand.",
    "image": "assets/og-image.svg",
    "priceRange": "$$$",
    "currenciesAccepted": "USD",
    "paymentAccepted": "Credit Card, UPI, Net Banking"
  }
  </script>
</head>

<body>
  <!-- Accessibility: skip link -->
  <a href="#main" class="skip-link">Skip to content</a>

  <!-- Scroll progress bar -->
  <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>

  <!-- Page loader -->
  <div class="loader" id="loader" aria-hidden="true">
    <div class="loader__mark">
      <span class="loader__letter">M</span>
      <span class="loader__ring"></span>
    </div>
    <p class="loader__word">MAISON&nbsp;NOIR</p>
  </div>

  <!-- ================= ANNOUNCEMENT BAR ================= -->
  <div class="announce" id="announce" role="region" aria-label="Promotions">
    <button class="announce__nav" data-announce="prev" aria-label="Previous offer"><i class="fa-solid fa-chevron-left"></i></button>
    <p class="announce__text" id="announceText"></p>
    <button class="announce__nav" data-announce="next" aria-label="Next offer"><i class="fa-solid fa-chevron-right"></i></button>
  </div>

  <!-- ================= HEADER / NAV ================= -->
  <header class="header" id="header">
    <div class="container header__inner">
      <button class="icon-btn nav__burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav">
        <i class="fa-solid fa-bars"></i>
      </button>

      <a class="brand" href="#home" aria-label="Maison Noir home">
        <img src="assets/logo.svg" alt="" class="brand__mark" width="40" height="40" />
        <span class="brand__name" id="brandName"></span>
      </a>

      <nav class="nav" id="primaryNav" aria-label="Primary"></nav>

      <div class="header__actions">
        <button class="icon-btn" id="searchToggle" aria-label="Search"><i class="fa-solid fa-magnifying-glass"></i></button>
        <button class="icon-btn" id="themeToggle" aria-label="Toggle dark and light theme">
          <i class="fa-solid fa-moon"></i>
        </button>
        <button class="icon-btn" id="wishlistToggle" aria-label="Open wishlist">
          <i class="fa-regular fa-heart"></i><span class="badge" id="wishCount">0</span>
        </button>
        <button class="icon-btn" id="cartToggle" aria-label="Open shopping cart">
          <i class="fa-solid fa-bag-shopping"></i><span class="badge" id="cartCount">0</span>
        </button>
        <button class="icon-btn header__account" id="accountToggle" aria-label="Account"><i class="fa-regular fa-user"></i></button>
      </div>
    </div>
  </header>

  <!-- Mobile slide-in nav -->
  <div class="mobile-nav" id="mobileNav" aria-hidden="true">
    <div class="mobile-nav__head">
      <span class="brand__name" id="brandNameMobile"></span>
      <button class="icon-btn" id="mobileClose" aria-label="Close menu"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <nav class="mobile-nav__links" id="mobileNavLinks" aria-label="Mobile"></nav>
    <div class="mobile-nav__foot" id="mobileNavFoot"></div>
  </div>
  <div class="overlay" id="overlay" hidden></div>

  <!-- Search overlay -->
  <div class="search-overlay" id="searchOverlay" aria-hidden="true">
    <div class="search-overlay__inner">
      <label for="searchInput" class="sr-only">Search products</label>
      <div class="search-box">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="search" id="searchInput" placeholder="Search for shirts, blazers, denim…" autocomplete="off" />
        <button class="icon-btn" id="searchClose" aria-label="Close search"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <p class="search-hint">Popular: <span id="searchSuggest"></span></p>
      <div class="search-results" id="searchResults"></div>
    </div>
  </div>

  <main id="main">
    <!-- ================= HERO ================= -->
    <section class="hero" id="home" aria-label="Featured collections">
      <div class="hero__slides" id="heroSlides"></div>
      <div class="hero__dots" id="heroDots" role="tablist" aria-label="Hero slides"></div>
      <button class="hero__arrow hero__arrow--prev" data-hero="prev" aria-label="Previous slide"><i class="fa-solid fa-arrow-left"></i></button>
      <button class="hero__arrow hero__arrow--next" data-hero="next" aria-label="Next slide"><i class="fa-solid fa-arrow-right"></i></button>
    </section>

    <!-- ================= USP STRIP ================= -->
    <section class="usp" aria-label="Service highlights">
      <div class="container usp__row" id="uspRow"></div>
    </section>

    <!-- ================= CATEGORIES ================= -->
    <section class="section" id="shop">
      <div class="container">
        <header class="section__head reveal">
          <p class="eyebrow">01 — Shop by</p>
          <h2 class="section__title">Categories</h2>
          <p class="section__sub">Curated departments, from sharp tailoring to relaxed weekend staples.</p>
        </header>
        <div class="category-grid" id="categoryGrid"></div>
      </div>
    </section>

    <!-- ================= FEATURED PRODUCTS ================= -->
    <section class="section section--tint" id="featured">
      <div class="container">
        <header class="section__head reveal">
          <p class="eyebrow">02 — The Edit</p>
          <h2 class="section__title">Featured Products</h2>
          <p class="section__sub">Sixteen pieces our stylists are wearing this season.</p>
        </header>

        <!-- Filter + sort toolbar -->
        <div class="toolbar reveal" id="toolbar">
          <div class="toolbar__filters" id="filterChips" role="tablist" aria-label="Filter by category"></div>
          <div class="toolbar__sort">
            <label for="sortSelect" class="sr-only">Sort products</label>
            <i class="fa-solid fa-sliders"></i>
            <select id="sortSelect">
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        <div class="product-grid" id="productGrid"></div>
      </div>
    </section>

    <!-- ================= NEW ARRIVALS (slider) ================= -->
    <section class="section" id="new">
      <div class="container">
        <header class="section__head section__head--row reveal">
          <div>
            <p class="eyebrow">03 — Just landed</p>
            <h2 class="section__title">New Arrivals</h2>
          </div>
          <div class="slider-nav">
            <button class="icon-btn round" data-slider="prev" aria-label="Scroll left"><i class="fa-solid fa-arrow-left"></i></button>
            <button class="icon-btn round" data-slider="next" aria-label="Scroll right"><i class="fa-solid fa-arrow-right"></i></button>
          </div>
        </header>
        <div class="slider" id="arrivalsSlider" tabindex="0" aria-label="New arrivals, scrollable"></div>
      </div>
    </section>

    <!-- ================= FLASH SALE ================= -->
    <section class="flash" id="offers" aria-label="Flash sale">
      <div class="container flash__inner reveal">
        <div class="flash__copy">
          <p class="eyebrow eyebrow--gold">Limited time</p>
          <h2 class="section__title" id="flashTitle"></h2>
          <p class="section__sub" id="flashSub"></p>
          <div class="countdown" id="countdown" aria-live="polite"></div>
          <a class="btn btn--gold" href="#featured">Shop the sale</a>
        </div>
        <div class="flash__items" id="flashItems"></div>
      </div>
    </section>

    <!-- ================= BEST SELLERS ================= -->
    <section class="section section--tint" id="bestsellers">
      <div class="container">
        <header class="section__head reveal">
          <p class="eyebrow">04 — Loved most</p>
          <h2 class="section__title">Best Sellers</h2>
          <p class="section__sub">The pieces that keep selling out.</p>
        </header>
        <div class="product-grid product-grid--compact" id="bestsellerGrid"></div>
      </div>
    </section>

    <!-- ================= COLLECTIONS ================= -->
    <section class="section" id="collections">
      <div class="container">
        <header class="section__head reveal">
          <p class="eyebrow">05 — Stories</p>
          <h2 class="section__title">Collections</h2>
        </header>
        <div class="collections" id="collections"></div>
      </div>
    </section>

    <!-- ================= BRANDS ================= -->
    <section class="brands" aria-label="Featured brands">
      <div class="container">
        <p class="brands__label reveal">Featured brands</p>
      </div>
      <div class="marquee" aria-hidden="false">
        <div class="marquee__track" id="brandTrack"></div>
      </div>
    </section>

    <!-- ================= WHY CHOOSE US ================= -->
    <section class="section section--tint" id="why">
      <div class="container">
        <header class="section__head reveal">
          <p class="eyebrow">06 — The promise</p>
          <h2 class="section__title">Why Choose Us</h2>
        </header>
        <div class="why-grid" id="whyGrid"></div>
      </div>
    </section>

    <!-- ================= STATS / COUNTERS ================= -->
    <section class="stats" aria-label="By the numbers">
      <div class="container stats__row" id="statsRow"></div>
    </section>

    <!-- ================= REVIEWS ================= -->
    <section class="section" id="reviews">
      <div class="container">
        <header class="section__head reveal">
          <p class="eyebrow">07 — In their words</p>
          <h2 class="section__title">Customer Reviews</h2>
        </header>
        <div class="reviews" id="reviews">
          <div class="reviews__track" id="reviewTrack"></div>
          <div class="reviews__nav">
            <button class="icon-btn round" data-review="prev" aria-label="Previous review"><i class="fa-solid fa-arrow-left"></i></button>
            <div class="reviews__dots" id="reviewDots"></div>
            <button class="icon-btn round" data-review="next" aria-label="Next review"><i class="fa-solid fa-arrow-right"></i></button>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= INSTAGRAM ================= -->
    <section class="section section--tint" id="lookbook">
      <div class="container">
        <header class="section__head reveal">
          <p class="eyebrow">08 — Follow along</p>
          <h2 class="section__title" id="instaTitle"></h2>
        </header>
      </div>
      <div class="insta-grid" id="instaGrid"></div>
    </section>

    <!-- ================= NEWSLETTER ================= -->
    <section class="newsletter" id="newsletter">
      <div class="container newsletter__inner reveal">
        <h2 class="newsletter__title">Join the Maison</h2>
        <p class="newsletter__sub">Early access to drops, private sales and styling notes. No noise.</p>
        <div class="newsletter__form">
          <label for="newsEmail" class="sr-only">Email address</label>
          <input type="email" id="newsEmail" placeholder="your@email.com" />
          <button class="btn btn--gold" id="newsBtn">Subscribe</button>
        </div>
        <p class="newsletter__note" id="newsNote" aria-live="polite"></p>
      </div>
    </section>
  </main>

  <!-- ================= FOOTER ================= -->
  <footer class="footer" id="contact">
    <div class="container footer__grid">
      <div class="footer__brand">
        <a class="brand" href="#home"><img src="assets/logo.svg" alt="" width="40" height="40" /><span class="brand__name" id="brandNameFoot"></span></a>
        <p class="footer__tag" id="footerTag"></p>
        <div class="footer__contact" id="footerContact"></div>
        <div class="socials" id="socials"></div>
      </div>
      <div class="footer__cols" id="footerCols"></div>
    </div>
    <div class="footer__pay">
      <div class="container footer__pay-inner">
        <div class="pay-icons" id="payIcons" aria-label="Accepted payments"></div>
        <p class="footer__copy" id="footerCopy"></p>
      </div>
    </div>
  </footer>

  <!-- ================= FLOATING ACTIONS ================= -->
  <div class="floaters">
    <a class="floater floater--wa" id="waFloat" aria-label="Chat on WhatsApp" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i></a>
    <a class="floater floater--call" id="callFloat" aria-label="Call us"><i class="fa-solid fa-phone"></i></a>
    <button class="floater floater--chat" id="chatFloat" aria-label="Open live chat"><i class="fa-regular fa-comment-dots"></i></button>
  </div>
  <button class="to-top" id="toTop" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>

  <!-- Live chat widget (placeholder) -->
  <div class="chat-widget" id="chatWidget" aria-hidden="true">
    <div class="chat-widget__head">
      <span><i class="fa-solid fa-headset"></i> Concierge</span>
      <button class="icon-btn" id="chatClose" aria-label="Close chat"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="chat-widget__body" id="chatBody"></div>
    <div class="chat-widget__foot">
      <input type="text" id="chatInput" placeholder="Type a message…" />
      <button class="icon-btn" id="chatSend" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>
    </div>
  </div>

  <!-- ================= CART DRAWER ================= -->
  <aside class="drawer" id="cartDrawer" aria-hidden="true" aria-label="Shopping cart">
    <div class="drawer__head">
      <h3>Your Bag</h3>
      <button class="icon-btn" id="cartClose" aria-label="Close cart"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="drawer__body" id="cartBody"></div>
    <div class="drawer__foot" id="cartFoot"></div>
  </aside>

  <!-- ================= WISHLIST DRAWER ================= -->
  <aside class="drawer" id="wishDrawer" aria-hidden="true" aria-label="Wishlist">
    <div class="drawer__head">
      <h3>Wishlist</h3>
      <button class="icon-btn" id="wishClose" aria-label="Close wishlist"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="drawer__body" id="wishBody"></div>
  </aside>

  <!-- ================= QUICK VIEW MODAL ================= -->
  <div class="modal" id="quickView" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Product quick view">
    <div class="modal__panel" id="quickViewPanel"></div>
  </div>

  <!-- ================= COOKIE CONSENT ================= -->
  <div class="cookie" id="cookie" aria-hidden="true">
    <p>We use cookies to elevate your experience. By continuing you agree to our <a href="#">privacy policy</a>.</p>
    <div class="cookie__actions">
      <button class="btn btn--ghost btn--sm" id="cookieDecline">Decline</button>
      <button class="btn btn--gold btn--sm" id="cookieAccept">Accept</button>
    </div>
  </div>

  <!-- Toast -->
  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="script.js"></script>
</body>
</html>
