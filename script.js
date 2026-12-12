/* ============================================================
   ORDER RECIPIENT (email fallback only) — the "Send by email
   instead" option opens the customer's email app addressed to
   this address. The primary order route is WhatsApp (below).
   ============================================================ */
const ORDER_EMAIL = "devshakilofficial@gmail.com";

/* ============================================================
   DUMMY DATA — EDIT HERE (single place)
   Prices and the address below are DUMMY, not real.
   Phone and email are Shakil's real portfolio contact details.
   Shakil: change a value here once and the
   cake-card prices and contact details on the page update.
   ============================================================ */
const DUMMY_DATA = {
  contact: {
    phone: "+8801902369754",
    whatsapp: "+8801902369754",
    email: "devshakilofficial@gmail.com",
    address: "Ullapara, Sirajganj"
  },
  cakes: [
    { key: "chocolate",   name: "Chocolate Truffle", tagline: "Deep, dark and impossibly smooth.", desc: "Deep chocolate sponge, silky ganache, pure comfort in every bite.", price: "৳850" },
    { key: "vanilla",     name: "Vanilla Dream",     tagline: "Soft, golden and light as air.",      desc: "Soft vanilla sponge, light cream and a warm golden glow.",          price: "৳750" },
    { key: "strawberry",  name: "Strawberry Bliss",  tagline: "Bright, fresh and berry-sweet.",     desc: "Fresh strawberries, sweet cream and a bright, berry-pink finish.",  price: "৳800" },
    { key: "redvelvet",   name: "Red Velvet",        tagline: "Velvety, bold and made to celebrate.", desc: "Velvety red layers and smooth cream cheese frosting, made for celebrations.", price: "৳900" },
    { key: "blackforest", name: "Black Forest",      tagline: "Dark, dramatic and cherry-rich.",     desc: "Dark chocolate, cherries and cream — a classic, with a dramatic edge.", price: "৳950" },
    { key: "icecream",    name: "Ice Cream Cake",    tagline: "Cool, creamy and refreshing.",       desc: "Cool, creamy and refreshing — ice cream and cake in one frozen slice.", price: "৳700" }
  ]
};
/* ================= end of DUMMY DATA ================= */

/* ============================================================
   PHOTOS — real Unsplash stock photographs (placeholders until
   the client's own cake photos arrive).
   Every URL below was checked: HTTP 200, JPEG, and its subject
   was visually verified on 2026-12-12. Do NOT swap in
   AI-generated images or the reference image.
   ============================================================ */
const PHOTOS = {
  chocolate:   { src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
                 alt: "Chocolate Truffle cake — a whole chocolate layer cake with glossy ganache drips and piped chocolate swirls" },
  vanilla:     { src: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=900&q=80",
                 alt: "Vanilla Dream cake — a white cream cake with dark chocolate ganache dripping down the sides" },
  strawberry:  { src: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?auto=format&fit=crop&w=900&q=80",
                 alt: "Strawberry Bliss cake — a glossy cake topped with fresh strawberries" },
  redvelvet:   { src: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=900&q=80",
                 alt: "Red Velvet cake — a slice of deep-red layered cake with cream cheese frosting, with the whole cake behind it" },
  blackforest: { src: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80",
                 alt: "Black Forest cake — naked chocolate sponge layers with cream and glossy cherries on a bright white plate" },
  icecream:    { src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=80",
                 alt: "Ice Cream Cake — a scoop of vanilla ice cream with caramel sauce pouring over chocolate cake on a black background" },
  explore: [
    { title: "Celebration",   desc: "Colourful layers and candles — made for birthdays.",
      src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
      alt: "A colourful layered celebration cake with a slice cut, on a cake stand" },
    { title: "Berry Layers",  desc: "Fresh berries, light sponge and soft cream.",
      src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
      alt: "A slice of berry layered cake topped with fresh raspberries on a dark plate" },
    { title: "Pink Party",    desc: "Pink drip, sprinkles and an ice-cream topper.",
      src: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=80",
      alt: "A pink drip celebration cake with sprinkles and an ice-cream cone topper" }
  ]
};
/* ================= end of PHOTOS ================= */

(function () {
  var cakes = DUMMY_DATA.cakes;
  var selectEl = document.getElementById("cake-select");

  // Fill prices + contacts from DUMMY_DATA (single source of truth).
  document.querySelectorAll("[data-price-key]").forEach(function (el) {
    var cake = cakes.find(function (c) { return c.key === el.getAttribute("data-price-key"); });
    if (cake) el.innerHTML = cake.price + ' <span class="dummy-tag">dummy price</span>';
  });
  document.querySelectorAll("[data-contact]").forEach(function (el) {
    var key = el.getAttribute("data-contact");
    if (DUMMY_DATA.contact[key]) el.textContent = DUMMY_DATA.contact[key];
  });

  function cakeCard(cake, i, withButton) {
    var photo = PHOTOS[cake.key];
    var article = document.createElement("article");
    article.className = "cake-card reveal visible";
    article.setAttribute("tabindex", "0");
    article.setAttribute("data-cake", cake.key);
    article.innerHTML =
      '<img src="' + photo.src + '" alt="' + photo.alt + '" width="900" height="675" loading="lazy">' +
      '<div class="cake-card-body">' +
        '<p class="card-number">' + String(i + 1).padStart(2, "0") + '</p>' +
        '<h3>' + cake.name + '</h3>' +
        '<p>' + cake.desc + '</p>' +
        '<p class="price">' + cake.price + ' <span class="dummy-tag">dummy price</span></p>' +
        (withButton ? '<a class="card-btn" href="#order">Order &rarr;</a>' : '') +
      '</div>';
    article.addEventListener("click", function () {
      if (selectEl) selectEl.value = cake.name;
    });
    return article;
  }

  // Featured: first 3 cakes. Collection: all 6.
  var featured = document.getElementById("featured-cards");
  cakes.slice(0, 3).forEach(function (cake, i) { featured.appendChild(cakeCard(cake, i, true)); });
  var collection = document.getElementById("collection-cards");
  cakes.forEach(function (cake, i) { collection.appendChild(cakeCard(cake, i, true)); });

  // Explore / occasion cards (not new flavours).
  var explore = document.getElementById("explore-cards");
  PHOTOS.explore.forEach(function (item) {
    var article = document.createElement("article");
    article.className = "cake-card explore-card";
    article.innerHTML =
      '<img src="' + item.src + '" alt="' + item.alt + '" width="900" height="619" loading="lazy">' +
      '<div class="cake-card-body"><h3>' + item.title + '</h3><p>' + item.desc + '</p>' +
      '<a class="card-btn" href="#order">Order for an occasion &rarr;</a></div>';
    explore.appendChild(article);
  });

  // Hero slider — ONLY the image slides. The headline, subtext and
  // buttons on the left are static and are never touched here.
  // Right-side image track only: auto-advance, prev/next arrows,
  // dots, and mouse-drag / touch-swipe (grab and slide).
  // Uses the same cake order and the same verified PHOTOS as the cards.
  var slideshowEl = document.getElementById("hero-slideshow");
  var heroViewport = document.getElementById("hero-slides");
  var heroTrack = document.getElementById("hero-track");
  var heroSlides = heroTrack ? Array.prototype.slice.call(heroTrack.querySelectorAll(".hero-slide")) : [];
  var heroDots = document.getElementById("hero-dots");
  if (slideshowEl && heroViewport && heroTrack && heroSlides.length && heroDots) {
    var slideCount = Math.min(heroSlides.length, cakes.length);
    var heroIndex = 0;
    var heroTimer = null;
    var AUTO_MS = 4500;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var dotBtns = [];
    cakes.slice(0, slideCount).forEach(function (cake, i) {
      var dotBtn = document.createElement("button");
      dotBtn.type = "button";
      dotBtn.setAttribute("aria-label", "Show " + cake.name);
      dotBtn.addEventListener("click", function () { showHeroSlide(i); restartHeroTimer(); });
      heroDots.appendChild(dotBtn);
      dotBtns.push(dotBtn);
    });
    function applyHeroTransform(offsetPx) {
      // Pixel offset: a % here would be % of the whole 6-slide
      // track, not one slide — so use the viewport width.
      var px = -(heroIndex * heroViewport.clientWidth) + offsetPx;
      heroTrack.style.transform = "translateX(" + px + "px)";
    }
    function showHeroSlide(i, instant) {
      heroIndex = ((i % slideCount) + slideCount) % slideCount;
      if (instant) {
        heroTrack.classList.add("dragging");
        applyHeroTransform(0);
        void heroTrack.offsetWidth;
        heroTrack.classList.remove("dragging");
      } else {
        heroTrack.classList.remove("dragging");
        applyHeroTransform(0);
      }
      heroSlides.forEach(function (slide, j) {
        slide.setAttribute("aria-hidden", j === heroIndex ? "false" : "true");
      });
      dotBtns.forEach(function (btn, j) { btn.classList.toggle("is-active", j === heroIndex); });
    }
    function stopHeroTimer() { if (heroTimer) { clearInterval(heroTimer); heroTimer = null; } }
    function startHeroTimer() {
      if (reduceMotion) return;
      stopHeroTimer();
      heroTimer = setInterval(function () { showHeroSlide(heroIndex + 1); }, AUTO_MS);
    }
    function restartHeroTimer() { startHeroTimer(); }
    var heroPrev = document.getElementById("hero-prev");
    var heroNext = document.getElementById("hero-next");
    if (heroPrev) heroPrev.addEventListener("click", function () { showHeroSlide(heroIndex - 1); restartHeroTimer(); });
    if (heroNext) heroNext.addEventListener("click", function () { showHeroSlide(heroIndex + 1); restartHeroTimer(); });
    slideshowEl.addEventListener("mouseenter", stopHeroTimer);
    slideshowEl.addEventListener("mouseleave", startHeroTimer);
    slideshowEl.addEventListener("focusin", stopHeroTimer);
    slideshowEl.addEventListener("focusout", function (e) {
      if (!slideshowEl.contains(e.relatedTarget)) startHeroTimer();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopHeroTimer(); else startHeroTimer();
    });
    window.addEventListener("resize", function () { showHeroSlide(heroIndex, true); });
    // Drag / swipe: pointer events cover mouse + touch. The image
    // follows the pointer live, then snaps to the next/previous
    // slide past a threshold, or back to the current slide.
    var dragStartX = 0;
    var dragDx = 0;
    var dragging = false;
    var dragPointerId = null;
    heroViewport.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".hero-arrow")) return;
      dragging = true;
      dragPointerId = e.pointerId;
      dragStartX = e.clientX;
      dragDx = 0;
      heroTrack.classList.add("dragging");
      stopHeroTimer();
      try { heroViewport.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ }
    });
    heroViewport.addEventListener("pointermove", function (e) {
      if (!dragging || e.pointerId !== dragPointerId) return;
      dragDx = e.clientX - dragStartX;
      applyHeroTransform(dragDx);
    });
    function endHeroDrag(e) {
      if (!dragging || (e && e.pointerId !== dragPointerId)) return;
      dragging = false;
      dragPointerId = null;
      heroTrack.classList.remove("dragging");
      var width = heroViewport.clientWidth || 1;
      var threshold = Math.max(50, width * 0.15);
      if (dragDx <= -threshold) showHeroSlide(heroIndex + 1);
      else if (dragDx >= threshold) showHeroSlide(heroIndex - 1);
      else showHeroSlide(heroIndex);
      dragDx = 0;
      restartHeroTimer();
    }
    heroViewport.addEventListener("pointerup", endHeroDrag);
    heroViewport.addEventListener("pointercancel", endHeroDrag);
    showHeroSlide(0, true);
    startHeroTimer();
  }

  // Back to top + WhatsApp lift — same behaviour as the portfolio site:
  // scroll % + progress ring, button appears after >100px scroll,
  // WhatsApp button lifts above it.
  window.addEventListener("scroll", function () {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? Math.round(h.scrollTop / max * 100) : 0;
    var pctEl = document.getElementById("topPct");
    if (pctEl) pctEl.textContent = pct + "%";
    var ring = document.getElementById("topRing");
    var C = 163.36;
    if (ring) ring.style.strokeDashoffset = C - (C * pct / 100);
    var topBtn = document.getElementById("topbtn");
    if (topBtn) topBtn.classList.toggle("show", window.scrollY > 100);
    var wa = document.querySelector(".wa-float");
    if (wa) wa.classList.toggle("lifted", window.scrollY > 100);
  });

  // Scroll-reveal.
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Order form — opens WhatsApp with the order prefilled,
  // addressed to Shakil via the WhatsApp number in DUMMY_DATA.
  // Nothing is delivered until the customer taps Send in
  // WhatsApp. The email fallback (below) opens the customer's
  // email app addressed to ORDER_EMAIL instead.
  // (No API key, backend or form service is used.)
  var form = document.getElementById("order-form");
  var statusEl = document.getElementById("form-status");
  function orderDetails() {
    var name = form.elements["name"] ? form.elements["name"].value.trim() : "";
    var contact = form.elements["contact"] ? form.elements["contact"].value.trim() : "";
    var cake = form.elements["cake"] ? form.elements["cake"].value : "";
    var message = form.elements["message"] ? form.elements["message"].value.trim() : "";
    return { name: name, contact: contact, cake: cake, message: message };
  }
  function orderText(d) {
    return [
      "Hello Mr Cake, I would like to order:",
      "",
      "Name: " + (d.name || "(not given)"),
      "Phone or email: " + d.contact,
      "Cake: " + d.cake,
      "Message: " + (d.message || "(none)")
    ].join("\n");
  }
  function validOrder(d) {
    if (!d.contact) {
      if (statusEl) statusEl.textContent = "Please add your phone or email so the order can be answered.";
      return false;
    }
    return true;
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = orderDetails();
      if (!validOrder(d)) return;
      var digits = String(DUMMY_DATA.contact.whatsapp || "").replace(/\D/g, "");
      var url = "https://wa.me/" + digits + "?text=" + encodeURIComponent(orderText(d));
      window.open(url, "_blank", "noopener");
      if (statusEl) statusEl.textContent = "Opening WhatsApp with your order addressed to Shakil — please tap Send in WhatsApp to send it. Nothing is delivered until you do.";
    });
    var emailBtn = document.getElementById("email-order-btn");
    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        var d = orderDetails();
        if (!validOrder(d)) return;
        var subject = "Mr Cake order — " + d.cake;
        var body = [
          "Name: " + (d.name || "(not given)"),
          "Phone or email: " + d.contact,
          "Cake: " + d.cake,
          "Message: " + (d.message || "(none)")
        ].join("\n");
        window.location.href = "mailto:" + ORDER_EMAIL
          + "?subject=" + encodeURIComponent(subject)
          + "&body=" + encodeURIComponent(body);
        if (statusEl) statusEl.textContent = "Opening your email app with the order addressed to Shakil — please send it from there. Nothing is sent automatically from this page.";
      });
    }
  }
})();
