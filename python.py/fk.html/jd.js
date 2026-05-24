// Smooth scroll for navigation links
console.log("✅ JavaScript file loaded correctly!");
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: "smooth" });
  });
});

// Animate skill progress bars when they come into view
const progressBars = document.querySelectorAll(".progress-bar");
const animateBars = () => {
  progressBars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      bar.style.width = bar.getAttribute("style").match(/width:\s*(\d+%)/)[1];
    }
  });
};
window.addEventListener("scroll", animateBars);

// GitHub search bar (direct open)
const form = document.getElementById("search-form");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const repoName = document.getElementById("repo-input").value.trim();
    if (repoName) {
      window.open(`https://github.com/dinesh1433/${repoName}`, "_blank");
    }
  });
}

// Hero text fade-in effect
window.addEventListener("load", () => {
  const heroText = document.querySelector(".hero h1");
  heroText.style.opacity = 0;
  setTimeout(() => {
    heroText.style.transition = "opacity 2s ease-in";
    heroText.style.opacity = 1;
  }, 300);
});

// Card hover tilt effect
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 5;
    const rotateY = ((x - centerX) / centerX) * -5;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});


