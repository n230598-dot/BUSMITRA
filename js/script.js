document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);

  // Time-based greeting and automatic footer year
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning! Where will today take you?" :
    hour < 17 ? "Good afternoon! Your next journey awaits." :
    "Good evening! Let's plan your next trip.";
  $("#greeting").textContent = greeting;
  $("#footerYear").textContent = new Date().getFullYear();

  // Mobile navigation
  $("#menuToggle").addEventListener("click", () => {
    const isOpen = $("#navLinks").classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(isOpen));
    $("#menuToggle").innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
      $("#navLinks").classList.remove("open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
      $("#menuToggle").innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
  });

  // Dark / light theme toggle
  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    $("#themeToggle").innerHTML = dark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    $("#themeToggle").setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  });

  // Services generated from an array using a loop
  const services = [
    { icon: "fa-bus", title: "Bus Discovery", description: "Explore sample government and private bus travel options in one place." },
    { icon: "fa-route", title: "Route Exploration", description: "Discover popular routes and plan the journey that suits your schedule." },
    { icon: "fa-calendar-check", title: "Trip Planning", description: "Keep your departure, destination and journey date organised." },
    { icon: "fa-ticket", title: "Booking Concept", description: "Understand a simple booking journey with clear demo interactions." },
    { icon: "fa-shield-halved", title: "Travel Confidence", description: "Review journey information before making your travel decision." },
    { icon: "fa-headset", title: "Travel Assistance", description: "Find contact information and send feedback through the enquiry form." }
  ];
  $("#serviceGrid").innerHTML = services.map(service => `
    <article class="service-card">
      <div class="service-icon"><i class="fa-solid ${service.icon}"></i></div>
      <h3>${service.title}</h3><p>${service.description}</p>
    </article>`).join("");

  // Sample route cards generated from an array
  const routes = [
    { from: "Vizianagaram", to: "Visakhapatnam", distance: "Short journey", type: "Coastal route" },
    { from: "Visakhapatnam", to: "Rajahmundry", distance: "Medium journey", type: "City connection" },
    { from: "Vijayawada", to: "Hyderabad", distance: "Long journey", type: "Intercity route" },
    { from: "Srikakulam", to: "Visakhapatnam", distance: "Short journey", type: "Regional route" },
    { from: "Vijayawada", to: "Tirupati", distance: "Long journey", type: "Pilgrim route" },
    { from: "Visakhapatnam", to: "Chennai", distance: "Long journey", type: "Interstate route" }
  ];
  $("#routeGrid").innerHTML = routes.map((route, index) => `
    <article class="route-card">
      <div class="route-top"><span>${route.type}</span><span>${route.distance}</span></div>
      <div class="route-line">${route.from}<i class="fa-solid fa-arrow-right"></i><span></span>${route.to}</div>
      <button type="button" class="route-select" data-index="${index}">Use this route <i class="fa-solid fa-arrow-right"></i></button>
    </article>`).join("");

  // Static demo "saved route" counter (not a real booking cart)
  let savedCount = 0;
  document.querySelectorAll(".route-select").forEach(button => {
    button.addEventListener("click", () => {
      const route = routes[Number(button.dataset.index)];
      $("#fromCity").value = route.from;
      $("#toCity").value = route.to;
      savedCount += 1;
      $("#cartCount").textContent = savedCount;
      $("#routeStatus").textContent = `${route.from} to ${route.to} added to your saved demo routes.`;
      $("#bookingForm").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  // Swap departure and destination
  $("#swapCities").addEventListener("click", () => {
    const from = $("#fromCity").value;
    $("#fromCity").value = $("#toCity").value;
    $("#toCity").value = from;
  });

  // Booking search demo + prompt and alert
  $("#bookingForm").addEventListener("submit", event => {
    event.preventDefault();
    const from = $("#fromCity").value.trim();
    const to = $("#toCity").value.trim();
    const date = $("#journeyDate").value;
    if (!from || !to || !date) {
      $("#bookingMessage").textContent = "Please enter a departure city, destination and journey date.";
      return;
    }
    if (from.toLowerCase() === to.toLowerCase()) {
      $("#bookingMessage").textContent = "Departure and destination should be different.";
      return;
    }
    const traveller = prompt("What name should we use for this demo search?");
    if (traveller === null) return;
    if (!traveller.trim()) {
      $("#bookingMessage").textContent = "Name was empty. Please try the demo search again.";
      return;
    }
    $("#bookingMessage").textContent = `Thank you, ${traveller.trim()}! Demo search: ${from} to ${to} on ${date}. No live buses are queried.`;
    alert("Your demo journey search is ready, " + traveller.trim() + "!");
  });

  // Background music: only starts after user action
  const music = $("#backgroundMusic");
  const musicButton = $("#musicButton");
  musicButton.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        musicButton.innerHTML = '<i class="fa-solid fa-pause"></i> Music Off';
      } catch (error) {
        $("#contactMessage").textContent = "Add audio/bus-music.mp3 to enable the music player.";
      }
    } else {
      music.pause();
      musicButton.innerHTML = '<i class="fa-solid fa-play"></i> Music On';
    }
  });

  // Contact form validation: name >= 3, valid email, message >= 10
  $("#contactForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const message = $("#message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    $("#nameError").textContent = name.length < 3 ? "Please enter at least 3 characters." : "";
    $("#emailError").textContent = !emailPattern.test(email) ? "Please enter a valid email address." : "";
    $("#messageError").textContent = message.length < 10 ? "Please enter at least 10 characters." : "";
    if (name.length < 3 || !emailPattern.test(email) || message.length < 10) {
      $("#contactMessage").textContent = "Please correct the highlighted fields.";
      return;
    }
    $("#contactMessage").textContent = `Thank you, ${name}! Your demo enquiry has been validated. It has not been sent to a server.`;
    alert("Thank you, " + name + "! Your demo enquiry is complete.");
    event.target.reset();
  });

  // confirm() before opening external social links
  document.querySelectorAll(".external-link").forEach(link => {
    link.addEventListener("click", event => {
      const proceed = confirm("You are leaving the BUSMITRA demo website. Continue?");
      if (!proceed) event.preventDefault();
    });
  });

  // Back-to-top button appears after scrolling 300px
  const backToTop = $("#backToTop");
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 300);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Set minimum journey date to today
  $("#journeyDate").min = new Date().toISOString().split("T")[0];
});
