// زر الرسالة
const btn = document.getElementById("alertBtn");
const message = document.getElementById("message");

btn.addEventListener("click", () => {
  message.classList.toggle("show");
});

// الوضع الليلي
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark")
    ? "☀️ الوضع النهاري"
    : "🌙 الوضع الليلي";
});

// Scroll Animation
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(section => {
    const top = section.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight - 100) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// زر التواصل

const contactBtn = document.getElementById("contactBtn");
const contactMsg = document.getElementById("contactMsg");

contactBtn.addEventListener("click", () => {
  contactMsg.classList.toggle("hidden");
  contactMsg.classList.toggle("show");
});
const showProjectBtn = document.getElementById("showProjectBtn");
const projectBox = document.getElementById("projectBox");

showProjectBtn.addEventListener("click", () => {
  projectBox.classList.toggle("show");
  projectBox.classList.toggle("hidden");
});
