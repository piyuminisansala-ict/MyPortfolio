// Mobile Navigation Menu
const nav = document.querySelector("nav");

const menuButton = document.createElement("button");
menuButton.textContent = "☰";
menuButton.className = "menu-toggle";

nav.parentNode.insertBefore(menuButton, nav);

menuButton.addEventListener("click", function () {
    nav.classList.toggle("active");
});

// Close menu after clicking a navigation link
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("active");
    });
});

// Welcome message in the browser console
console.log("Welcome to my Portfolio Website!");