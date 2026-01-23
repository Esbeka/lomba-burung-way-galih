const btn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

btn.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

const slider = document.getElementById("gallery-slider");
let index = 0;

setInterval(() => {
  const slides = slider.children.length;
  index = (index + 1) % slides;
  slider.style.transform = `translateX(-${index * 100}%)`;
}, 4000); // 4 detik
