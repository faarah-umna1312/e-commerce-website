const cards = document.querySelectorAll(".about-card");
const stats = document.querySelectorAll(".stat-box");
const members = document.querySelectorAll(".member");

const items = [...cards, ...stats, ...members];

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

items.forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "all 0.7s ease";
    observer.observe(item);
});

const button = document.querySelector(".banner button");

button.addEventListener("mouseenter", () => {
    button.style.transform = "scale(1.05)";
});

button.addEventListener("mouseleave", () => {
    button.style.transform = "scale(1)";
});

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
        link.style.transform = "translateY(-2px)";
    });

    link.addEventListener("mouseleave", () => {
        link.style.transform = "translateY(0)";
    });
});