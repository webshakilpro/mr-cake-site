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
    { key: "chocolate",   name: "Chocolate Truffle", tagline: "Deep, dark and impossibly smooth.", desc: "Layers of rich chocolate sponge, silky ganache and a slow, glossy finish.", price: "৳850" },
    { key: "vanilla",     name: "Vanilla Dream",     tagline: "Soft, golden and light as air.",      desc: "Soft vanilla sponge, light cream and a warm golden glow.",                          price: "৳750" },
    { key: "strawberry",  name: "Strawberry Bliss",  tagline: "Bright, fresh and berry-sweet.",     desc: "Fresh strawberries, sweet cream and a bright, berry-pink finish.",               price: "৳800" },
    { key: "redvelvet",   name: "Red Velvet",        tagline: "Velvety, bold and made to celebrate.", desc: "Velvety red layers and smooth cream cheese frosting, made for celebrations.",   price: "৳900" },
    { key: "blackforest", name: "Black Forest",      tagline: "Dark, dramatic and cherry-rich.",     desc: "Dark chocolate, cherries and cream — a classic, with a dramatic edge.",          price: "৳950" },
    { key: "icecream",    name: "Ice Cream Cake",    tagline: "Cool, creamy and refreshing.",       desc: "Cool, creamy and refreshing — ice cream and cake in one frozen slice.",         price: "৳700" }
  ]
};
/* ================= end of DUMMY DATA ================= */

(function () {
  var cakes = DUMMY_DATA.cakes;
  var index = 0;
  var timer = null;

  var titleEl = document.getElementById("hero-title");
  var taglineEl = document.getElementById("hero-tagline");
  var descEl = document.getElementById("hero-desc");
  var priceEl = document.getElementById("hero-price");
  var counterEl = document.getElementById("hero-index");
  var labelEl = document.getElementById("stage-label");
  var dotsEl = document.getElementById("hero-dots");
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

  // Build hero dots.
  cakes.forEach(function (cake, i) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", cake.name);
    dot.addEventListener("click", function () { showCake(i); restartAuto(); });
    dotsEl.appendChild(dot);
  });
  var dots = Array.prototype.slice.call(dotsEl.children);

  function showCake(i) {
    index = (i + cakes.length) % cakes.length;
    var cake = cakes[index];
    [titleEl, taglineEl, descEl].forEach(function (el) { el.classList.add("switching"); });
    setTimeout(function () {
      document.body.setAttribute("data-theme", cake.key);
      titleEl.textContent = cake.name;
      taglineEl.textContent = cake.tagline;
      descEl.textContent = cake.desc;
      if (priceEl) priceEl.innerHTML = cake.price + ' <span class="dummy-tag">dummy price</span>';
      if (counterEl) counterEl.textContent = String(index + 1).padStart(2, "0");
      if (labelEl) labelEl.textContent = cake.name;
      if (selectEl) selectEl.value = cake.name;
      dots.forEach(function (d, di) { d.classList.toggle("active", di === index); });
      [titleEl, taglineEl, descEl].forEach(function (el) { el.classList.remove("switching"); });
    }, 180);
  }

  function restartAuto() {
    if (timer) clearInterval(timer);
    timer = setInterval(function () { showCake(index + 1); }, 5000);
  }

  document.getElementById("prev-cake").addEventListener("click", function () { showCake(index - 1); restartAuto(); });
  document.getElementById("next-cake").addEventListener("click", function () { showCake(index + 1); restartAuto(); });

  // Clicking a world card jumps the hero to that cake.
  document.querySelectorAll(".world-card").forEach(function (card) {
    card.addEventListener("click", function () {
      var i = cakes.findIndex(function (c) { return c.key === card.getAttribute("data-cake"); });
      if (i >= 0) { showCake(i); restartAuto(); document.getElementById("hero").scrollIntoView({ behavior: "smooth" }); }
    });
  });

  // Initial state + auto-cycle.
  showCake(0);
  restartAuto();

  // Parallax tilt on the hero cake (mouse move, desktop only).
  var stage = document.getElementById("hero-stage");
  var scene = document.getElementById("cake-scene");
  if (stage && scene && window.matchMedia("(pointer: fine)").matches) {
    stage.addEventListener("mousemove", function (e) {
      var r = stage.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      scene.style.transform = "rotateY(" + (x * 18) + "deg) rotateX(" + (-y * 12) + "deg)";
    });
    stage.addEventListener("mouseleave", function () { scene.style.transform = ""; });
  }

  // Scroll-reveal.
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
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
