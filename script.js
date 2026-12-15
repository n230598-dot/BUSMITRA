// BUSMITRA JavaScript - all interactive features are kept in this file.
"use strict";

const busServices = [
  { name: "Ordinary Bus", category: "Government", price: 80, description: "A practical choice for short and everyday journeys.", image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80" },
  { name: "Express Bus", category: "Government", price: 120, description: "A convenient option for connecting nearby cities.", image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80" },
  { name: "Deluxe Bus", category: "Government", price: 180, description: "Extra comfort for longer intercity travel.", image: "https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?auto=format&fit=crop&w=900&q=80" },
  { name: "AC Seater", category: "Private", price: 250, description: "Air-conditioned seating for a relaxed ride.", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80" },
  { name: "AC Sleeper", category: "Private", price: 450, description: "Sleeper-style comfort for overnight journeys.", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80" },
  { name: "Luxury Coach", category: "Private", price: 550, description: "A premium travel option for special trips.", image: "https://images.unsplash.com/photo-1509744645300-5d4f6e7f1a3c?auto=format&fit=crop&w=900&q=80" }
];

let bookingCount = 0;
const busGrid = document.getElementById("busGrid");
const cartCount = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");

function renderBuses(filter = "All") {
  busGrid.innerHTML = "";
  const filteredBuses = busServices.filter(bus => filter === "All" || bus.category === filter);

  filteredBuses.forEach(bus => {
    const card = document.createElement("article");
    card.className = "bus-card";
    card.innerHTML = `
      <img src="${bus.image}" alt="${bus.name} service bus" loading="lazy">
      <div class="bus-card-body">
        <span class="bus-category">${bus.category}</span>
        <h3>${bus.name}</h3>
        <p>${bus.description}</p>
        <div class="bus-card-bottom">
          <span class="bus-price">₹${bus.price}<small> / sample</small></span>
          <button class="add-btn" type="button">Add to list +</button>
        </div>
      </div>`;
    card.querySelector(".add-btn").addEventListener("click", () => {
      bookingCount += 1;
      cartCount.textContent = `Bookings (${bookingCount})`;
      cartMessage.textContent = `${bus.name} added to your demo booking list. Total: ${bookingCount}.`;
    });
    busGrid.appendChild(card);
  });
}

renderBuses();

// Time-based greeting
const hour = new Date().getHours();
let greeting = "Welcome to BUSMITRA!";
if (hour < 12) greeting = "Good morning! Ready for a new journey?";
else if (hour < 17) greeting = "Good afternoon! Where are you heading?";
else greeting = "Good evening! Plan your next journey with us.";
document.getElementById("greeting").textContent = greeting;

// Current footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Filter buttons
document.getElementById("filterRow").addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderBuses(button.dataset.filter);
});

// Theme toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const darkOn = document.body.classList.contains("dark");
  document.getElementById("themeToggle").textContent = darkOn ? "☀" : "☾";
  localStorage.setItem("busmitraTheme", darkOn ? "dark" : "light");
});
if (localStorage.getItem("busmitraTheme") === "dark") {
  document.body.classList.add("dark");
  document.getElementById("themeToggle").textContent = "☀";
}

// Demo route search
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const from = document.getElementById("fromCity").value.trim();
  const to = document.getElementById("toCity").value.trim();
  const date = document.getElementById("journeyDate").value;
  if (from.toLowerCase() === to.toLowerCase()) {
    alert("Please choose two different places.");
    return;
  }
  alert(`Demo search: ${from} to ${to} on ${date}. Live bus results are not connected in this student project.`);
  document.getElementById("buses").scrollIntoView({ behavior: "smooth" });
});

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.getElementById("nameError").textContent = name.length < 3 ? "Name must contain at least 3 characters." : "";
  document.getElementById("emailError").textContent = !emailPattern.test(email) ? "Enter a valid email address." : "";
  document.getElementById("messageError").textContent = message.length < 10 ? "Message must contain at least 10 characters." : "";

  if (name.length >= 3 && emailPattern.test(email) && message.length >= 10) {
    document.getElementById("formSuccess").textContent = "Thank you! Your demo enquiry has been validated successfully.";
    event.target.reset();
  } else {
    document.getElementById("formSuccess").textContent = "";
  }
});

// Confirm before opening external social links
document.querySelectorAll(".external-link").forEach(link => {
  link.addEventListener("click", event => {
    const okay = confirm(`Open ${link.textContent} in a new tab?`);
    if (!okay) event.preventDefault();
  });
});

// Welcome pop-up (once per browser session)
if (!sessionStorage.getItem("busmitraWelcomed")) {
  alert("Welcome to BUSMITRA! Explore this student demo and plan your journey.");
  sessionStorage.setItem("busmitraWelcomed", "yes");
}

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Back-to-top button appears after 300px
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 300);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Set the minimum journey date to today
document.getElementById("journeyDate").min = new Date().toISOString().split("T")[0];
