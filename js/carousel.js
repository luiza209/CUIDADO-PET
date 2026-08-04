const carousel = document.querySelector(".carousel");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;
let autoPlayInterval;

function showSlide(i) {
  if (i < 0) index = slides.length - 1;
  else if (i >= slides.length) index = 0;
  else index = i;

  carousel.style.transform = `translateX(${-index * 100}%)`;
}

function nextSlide() {
  showSlide(index + 1);
}

function startAutoPlay() {
  autoPlayInterval = setInterval(nextSlide, 4000); // troca a cada 4s
}

function stopAutoPlay() {
  clearInterval(autoPlayInterval);
}

prevBtn.addEventListener("click", () => {
  stopAutoPlay();
  showSlide(index - 1);
  startAutoPlay();
});

nextBtn.addEventListener("click", () => {
  stopAutoPlay();
  showSlide(index + 1);
  startAutoPlay();
});

// Inicia o carrossel automático
startAutoPlay();
