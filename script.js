const track = document.querySelector(".carousel-track");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;
const totalSlides = 2; // 6 cards / 3 visible per slide

function updateCarousel() {
  const slideWidth = track.children[0].getBoundingClientRect().width + 20;
  track.style.transform = `translateX(-${currentIndex * slideWidth * 3}px)`;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[currentIndex].classList.add("active");
}

// auto slide
setInterval(() => {
  currentIndex = (currentIndex + 1) % totalSlides;
  updateCarousel();
}, 4000);

// dots click
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentIndex = index;
    updateCarousel();
  });
});
