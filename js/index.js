// Hero Slider Logic
const slides = document.querySelectorAll(".slide");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

nextBtn.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

prevBtn.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

// Auto slide every 5s
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 5000);

// Team Members Data
const teamMembers = [
  {
    name: "Montaser Ismail",
    role: "Full Stack Developer",
    img: "../assets/user.jpg",
  },
  {
    name: "Sarah Ali",
    role: "Frontend Developer",
    img: "https://i.pravatar.cc/150?img=2",
  },
  {
    name: "Ahmed Hassan",
    role: "Backend Developer",
    img: "https://i.pravatar.cc/150?img=3",
  },
  {
    name: "Nada Youssef",
    role: "UI/UX Designer",
    img: "https://i.pravatar.cc/150?img=4",
  },
];

// Render Team Members
const teamContainer = document.getElementById("teamContainer");

teamMembers.forEach((member) => {
  const card = document.createElement("div");
  card.className = "team-card";
  card.innerHTML = `
    <img src="${member.img}" alt="${member.name}">
    <h3>${member.name}</h3>
    <p>${member.role}</p>
  `;
  teamContainer.appendChild(card);
});

// Wireframe image slider
var wireframeImages = [
  "../assets/wireframe2.bmp",
  "../assets/wire3.bmp",
  "../assets/wire4.bmp",
  "../assets/wire5.bmp"
];

var currentSlide1 = 0;
var wireframeImageEl = document.getElementById("wireframe-image");
var prevBtn1 = document.querySelector(".prev");
var nextBtn1 = document.querySelector(".next");

function showSlide(index) {
  if (index < 0) {
    currentSlide1 = wireframeImages.length - 1;
  } else if (index >= wireframeImages.length) {
    currentSlide1 = 0;
  } else {
    currentSlide1 = index;
  }
  wireframeImageEl.src = wireframeImages[currentSlide1];
}

prevBtn1.addEventListener("click", function () {
  showSlide(currentSlide1 - 1);
});

nextBtn1.addEventListener("click", function () {
  showSlide(currentSlide1 + 1);
});

setInterval(() => showSlide(currentSlide1 + 1), 5000);