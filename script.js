/* MOBILE MENU */
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.classList.toggle("show");
});

document.addEventListener("click", (event) => {
  if (!mobileMenu.contains(event.target) && !menuBtn.contains(event.target)) {
    mobileMenu.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("show");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

/* FAQ ACCORDION */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");

  button.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    faqItems.forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

/* NEON FIREFLIES */
const fireflyLayer = document.getElementById("fireflies");

if (fireflyLayer) {
  const rand = (min, max) => Math.random() * (max - min) + min;
  const count = window.innerWidth < 700 ? 3 : 4;

  for (let i = 0; i < count; i++) {
    const fly = document.createElement("span");
    fly.className = "firefly";

    fly.style.left = rand(8, 88) + "%";
    fly.style.top = rand(22, 80) + "%";
    fly.style.setProperty("--drift", rand(14, 24) + "s");
    fly.style.setProperty("--glow", rand(2.8, 4.6) + "s");
    fly.style.setProperty("--delay", (-rand(0, 10)) + "s");

    for (let n = 1; n <= 4; n++) {
      fly.style.setProperty("--x" + n, rand(-140, 140) + "px");
      fly.style.setProperty("--y" + n, rand(-110, 110) + "px");
    }

    fireflyLayer.appendChild(fly);
  }
}

/* SWAYING LAVENDER */
(function () {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const NS = "http://www.w3.org/2000/svg";
  const isPhone = window.innerWidth < 700;
  const rand = (min, max) => Math.random() * (max - min) + min;

  function makeSprig(heightPx) {
    const w = 60, h = 240;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("aria-hidden", "true");

    const stem = document.createElementNS(NS, "path");
    stem.setAttribute("d", "M30 240 C 27 190, 34 130, 30 44");
    stem.setAttribute("fill", "none");
    stem.setAttribute("stroke", "rgba(255,238,252,.7)");
    stem.setAttribute("stroke-width", "1.6");
    stem.setAttribute("stroke-linecap", "round");
    svg.appendChild(stem);

    [["M30 205 C 18 195, 10 180, 8 166", -1], ["M31 185 C 42 176, 50 162, 52 150", 1]].forEach(function (l) {
      const leaf = document.createElementNS(NS, "path");
      leaf.setAttribute("d", l[0]);
      leaf.setAttribute("fill", "none");
      leaf.setAttribute("stroke", "rgba(255,238,252,.5)");
      leaf.setAttribute("stroke-width", "1.2");
      leaf.setAttribute("stroke-linecap", "round");
      svg.appendChild(leaf);
    });

    const rows = 14;
    for (let i = 0; i < rows; i++) {
      const y = 42 + i * 11.5;
      const t = i / (rows - 1);
      const size = 1 - (1 - t) * 0.0;
      const stemX = 30 + Math.sin((y / h) * 3) * 1.5;
      [-1, 1].forEach(function (side) {
        const bud = document.createElementNS(NS, "ellipse");
        const grow = i < 2 ? 0.65 : 1;
        bud.setAttribute("cx", String(stemX + side * (4.5 + t * 1.5)));
        bud.setAttribute("cy", String(y + (side > 0 ? 3 : 0)));
        bud.setAttribute("rx", String(3.6 * grow * size));
        bud.setAttribute("ry", String(6.2 * grow * size));
        bud.setAttribute("transform", "rotate(" + (side * 22) + " " + (stemX + side * 4.5) + " " + y + ")");
        bud.setAttribute("fill", i % 3 === 0 ? "rgba(240,214,255,.95)" : "rgba(214,170,250,.92)");
        bud.setAttribute("class", "bud");
        svg.appendChild(bud);
      });
    }

    const tip = document.createElementNS(NS, "ellipse");
    tip.setAttribute("cx", "30");
    tip.setAttribute("cy", "34");
    tip.setAttribute("rx", "2.8");
    tip.setAttribute("ry", "5.5");
    tip.setAttribute("fill", "rgba(246,228,255,.98)");
    tip.setAttribute("class", "bud");
    svg.appendChild(tip);

    const wrap = document.createElement("div");
    wrap.className = "sprig";
    wrap.style.width = (heightPx / 4) + "px";
    wrap.appendChild(svg);
    return wrap;
  }

  const layer = document.createElement("div");
  layer.className = "lavender";
  layer.setAttribute("aria-hidden", "true");

  const k = isPhone ? 0.62 : 1;
  const placements = isPhone
    ? [["left", 1, 230], ["left", 11, 160], ["right", 1, 200]]
    : [["left", 0.8, 250], ["left", 3.6, 180], ["left", 6.2, 230], ["right", 1, 230], ["right", 4, 170], ["right", 7, 240]];

  placements.forEach(function (p) {
    const sprig = makeSprig(p[2] * (isPhone ? 1 : k));
    sprig.style[p[0]] = p[1] + "%";
    sprig.style.setProperty("--sway", rand(6, 9.5).toFixed(1) + "s");
    sprig.style.setProperty("--d", (-rand(0, 8)).toFixed(1) + "s");
    sprig.style.setProperty("--glow", rand(3, 5).toFixed(1) + "s");
    layer.appendChild(sprig);
  });

  const flies = document.getElementById("fireflies");
  hero.insertBefore(layer, flies ? flies.nextSibling : null);
})();

/* AOS SCROLL ANIMATIONS */
if (window.AOS) {
  AOS.init({
    duration: 900,
    easing: "ease-out-cubic",
    once: true,
    offset: 80,
    disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
  });
}
