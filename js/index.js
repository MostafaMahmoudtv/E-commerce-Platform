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
    img: "https://i.pravatar.cc/150?img=1",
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
