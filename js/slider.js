
document.addEventListener("DOMContentLoaded", function () {
const slides = document.querySelectorAll('.slide');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
const indicatorsContainer = document.getElementById('indicators');

let current = 0;
let interval = setInterval(nextSlide, 5000); // auto every 5 seconds

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    indicatorsContainer.children[i].classList.remove('active');
  });
  slides[index].classList.add('active');
  indicatorsContainer.children[index].classList.add('active');
  current = index;
}

function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}

function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}

// Indicators
slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.addEventListener('click', () => {
    showSlide(i);
    resetInterval();
  });
  if (i === 0) dot.classList.add('active');
  indicatorsContainer.appendChild(dot);
});

// Buttons
next.addEventListener('click', () => {
  nextSlide();
  resetInterval();
});
prev.addEventListener('click', () => {
  prevSlide();
  resetInterval();
});

function resetInterval() {
  clearInterval(interval);
  interval = setInterval(nextSlide, 3000);
}

// Pause on hover
const slider = document.getElementById('slider');
slider.addEventListener('mouseenter', () => clearInterval(interval));
slider.addEventListener('mouseleave', () => {
  interval = setInterval(nextSlide, 3000);
});
// adds 
const sliderTrack = document.querySelector(".slider-track");
let index = 0;

setInterval(() => {
  index++;
  const totalAds = sliderTrack.children.length;
  if (index >= totalAds) index = 0;

  sliderTrack.style.transform = `translateX(-${index * 100}%)`;
}, 3000);});