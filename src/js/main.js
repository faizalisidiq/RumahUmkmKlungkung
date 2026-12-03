// 1. Toggle Menu Mobile
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Tutup menu mobile saat link diklik
mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

// 2. Tombol Geser Kiri/Kanan pada Slider Produk
const productSlider = document.getElementById("product-slider");
const slidePrev = document.getElementById("slide-prev");
const slideNext = document.getElementById("slide-next");

slideNext.addEventListener("click", () => {
  productSlider.scrollBy({ left: 320, behavior: "smooth" });
});

slidePrev.addEventListener("click", () => {
  productSlider.scrollBy({ left: -320, behavior: "smooth" });
});

// 3. Accordion FAQ
const faqBtns = document.querySelectorAll(".faq-btn");
faqBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector("i");

    content.classList.toggle("hidden");
    icon.classList.toggle("rotate-180");
  });
});
