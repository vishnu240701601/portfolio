/* TYPING EFFECT */
const text = "Frontend Developer";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 120);
  }
}

window.addEventListener("load", typeEffect);

/* SKILL BAR ANIMATION */
const bars = document.querySelectorAll(".bar div");

function animateSkills() {
  bars.forEach(bar => {
    if (bar.getBoundingClientRect().top < window.innerHeight * 0.9) {
      bar.style.width = bar.dataset.level;
    }
  });
}

window.addEventListener("scroll", animateSkills);
animateSkills();
