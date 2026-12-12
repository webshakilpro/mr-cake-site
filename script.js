/* ============================================================
   DUMMY DATA — EDIT HERE (single place)
   All prices and contact details below are DUMMY, not real.
   Shakil: change a value here once and the hero price,
   cake-card prices and contact details on the page update.
   ============================================================ */
const DUMMY_DATA = {
  contact: {
    phone: "+880 1000-000000",
    whatsapp: "+880 1000-000000",
    email: "hello@mrcake.example",
    address: "123 Dummy Street, Example City"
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

  // Placeholder order form — does not send anywhere.
  var form = document.getElementById("order-form");
  var statusEl = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (statusEl) statusEl.textContent = "Thanks — this is a dummy placeholder form. Real contact details (dummy for now: " + DUMMY_DATA.contact.phone + ") still need to be added before orders can be taken.";
    });
  }
})();
