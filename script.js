// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Check if dark mode is saved in local storage
if (localStorage.getItem("dark-mode") === "enabled") {
    body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

// Toggle dark mode
themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    if (body.classList.contains("dark-mode")) {
        localStorage.setItem("dark-mode", "enabled");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("dark-mode", "disabled");
        themeToggle.textContent = "🌙";
    }
});

// Smooth Scrolling
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const targetSection = document.getElementById(targetId);
        targetSection.scrollIntoView({ behavior: "smooth" });
    });
});

// Scroll Animation
const sections = document.querySelectorAll(".section");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));