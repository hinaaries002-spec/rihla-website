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
