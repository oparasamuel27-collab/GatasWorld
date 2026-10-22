// Gatas World - Event Ticketing Platform
// =======================================

// Sample Events Data
const eventsData = [
  {
    id: 1,
    name: "Vibrant Echoes: The Fusion Fest",
    category: "festival",
    date: "Dec 24, 2024",
    time: "6:00 PM",
    location: "Emerald Gardens Arena, Lagos",
    price: 45,
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    status: "MAIN EVENT",
    description: "Experience the ultimate convergence of rhythms...",
    artists: ["Burna Boy", "Tems", "Sarkodie", "Black Sherif"],
    ticketsSold: 850,
    capacity: 1000,
  },
  {
    id: 2,
    name: "Neon Jungle Beats: Summer Finale",
    category: "concert",
    date: "Oct 12, 2024",
    time: "9:00 PM",
    location: "Landmark Event Center",
    price: 45,
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    status: "LIVE CONCERT",
    description: "The hottest summer concert event...",
    artists: ["DJ Snake", "Calvin Harris", "Diplo"],
    ticketsSold: 920,
    capacity: 1200,
  },
  {
    id: 3,
    name: "Misty Blue Sessions",
    category: "concert",
    date: "Oct 14, 2024",
    time: "7:00 PM",
    location: "Victoria Island Venue",
    price: 15,
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    status: "JAZZ NIGHT",
    description: "An intimate jazz night experience...",
    artists: ["Blue Notes Quartet"],
    ticketsSold: 340,
    capacity: 500,
  },
  {
    id: 4,
    name: "The Attic Underground",
    category: "workshop",
    date: "Oct 16, 2024",
    time: "8:30 PM",
    location: "Ikoyi District",
    price: 0,
    image: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    status: "INDIE ROCK",
    description: "Indie rock showcase featuring underground artists...",
    artists: ["Local Indie Bands"],
    ticketsSold: 180,
    capacity: 300,
  },
  {
    id: 5,
    name: "Africa Tech Summit 2025",
    category: "workshop",
    date: "Jan 05, 2025",
    time: "9:00 AM",
    location: "Landmark Centre",
    price: 100,
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    status: "TECH EVENT",
    description: "The largest tech conference in Africa...",
    artists: ["Tech Leaders & Innovators"],
    ticketsSold: 450,
    capacity: 800,
  },
  {
    id: 6,
    name: "Rhythmic Voices Live",
    category: "concert",
    date: "Oct 20, 2024",
    time: "6:00 PM",
    location: "Convention Centre",
    price: 10,
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    status: "POETRY SLAM",
    description: "A night of poetry, music and spoken word...",
    artists: ["Local Poets & Musicians"],
    ticketsSold: 200,
    capacity: 400,
  },
  {
    id: 7,
    name: "Lagos Afrobeat Fusion 2024",
    category: "festival",
    date: "Dec 14, 2024",
    time: "8:00 PM",
    location: "Eko Atlantic City",
    price: 25,
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    status: "MAIN EVENT",
    description: "The biggest afrobeat festival of the year...",
    artists: ["Top Afrobeat Artists"],
    ticketsSold: 980,
    capacity: 1000,
  },
  {
    id: 8,
    name: "Digital Creatives Mixer",
    category: "premium",
    date: "Sept 12, 2024",
    time: "6:30 PM",
    location: "Victoria Island",
    price: 50,
    image: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    status: "UPCOMING",
    description: "Network with digital creators and innovators...",
    artists: ["Creative Industry Leaders"],
    ticketsSold: 320,
    capacity: 600,
  },
];

// Shopping Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let selectedPaymentMethod = "credit";
let currentCategory = "all";

// Initialize app on page load
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  if (currentPage === "index.html" || currentPage === "") {
    initializeExplorePage();
  } else if (currentPage === "ticket.html") {
    initializeTicketPage();
  } else if (currentPage === "upcoming-events.html") {
    initializeUpcomingEventsPage();
  } else if (currentPage === "live-events.html") {
    initializeLiveEventsPage();
  } else if (currentPage === "dashboard.html") {
    initializeDashboard();
  }
});

// ===== EXPLORE PAGE =====
function initializeExplorePage() {
  displayEvents(eventsData);
  displayPersonalizedEvents();
}

function displayEvents(events) {
  const grid = document.getElementById("eventsGrid");
  if (!grid) return;

  grid.innerHTML = events
    .map(
      (event) => `
    <div class="event-card">
      <div class="event-card-image ${getGradientClass(event.id)}" style="background: ${event.image};">
        <span class="event-badge">${event.status}</span>
      </div>
      <div class="event-card-content">
        <h3>${event.name}</h3>
        <div class="event-info">
          <span><i class="fas fa-calendar"></i> ${event.date}</span>
          <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
        </div>
        <div class="event-price">$${event.price}</div>
        <div class="event-card-action">
          <button class="btn-primary" onclick="viewEventDetails(${event.id})">Get Tickets</button>
          <button class="btn-secondary" onclick="shareEvent(${event.id})">
            <i class="fas fa-share"></i>
          </button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

function displayPersonalizedEvents() {
  const grid = document.getElementById("personalizedGrid");
  if (!grid) return;

  const personalized = eventsData.slice(0, 4);
  grid.innerHTML = personalized
    .map(
      (event) => `
    <div class="event-card">
      <div class="event-card-image" style="background: ${event.image};">
        <span class="event-badge">${event.status}</span>
      </div>
      <div class="event-card-content">
        <h3>${event.name}</h3>
        <div class="event-info">
          <span><i class="fas fa-calendar"></i> ${event.date}</span>
        </div>
        <div class="event-price">$${event.price}</div>
        <button class="btn-primary" style="width: 100%; margin-top: 10px;" onclick="viewEventDetails(${event.id})">
          <i class="fas fa-plus"></i> Add to Cart
        </button>
      </div>
    </div>
  `,
    )
    .join("");
}

function filterByCategory(category, evt) {
  currentCategory = category;
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => btn.classList.remove("active"));
  if (evt && evt.target) {
    evt.target.classList.add("active");
  }

  let filtered = eventsData;
  if (category !== "all") {
    filtered = eventsData.filter((e) => e.category === category);
  }
  displayEvents(filtered);
}

function filterEvents() {
  const searchTerm =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const filtered = eventsData.filter(
    (e) =>
      e.name.toLowerCase().includes(searchTerm) ||
      e.location.toLowerCase().includes(searchTerm) ||
      e.artists.some((a) => a.toLowerCase().includes(searchTerm)),
  );
  displayEvents(filtered);
}

function getGradientClass(id) {
  const gradients = ["gradient-1", "gradient-2", "gradient-3"];
  return gradients[(id - 1) % gradients.length];
}

function viewEventDetails(eventId) {
  sessionStorage.setItem("selectedEventId", eventId);
  navigateTo("info.html");
}

function shareEvent(eventId) {
  const event = eventsData.find((e) => e.id === eventId);
  if (navigator.share) {
    navigator.share({
      title: event.name,
      text: event.description,
      url: window.location.href,
    });
  } else {
    alert(`Sharing: ${event.name}\n\nCheck it out on Gatas World!`);
  }
}

// ===== TICKET PAGE =====
function initializeTicketPage() {
  displayCartItems();
  updateTotal();
}

function addToCart(ticketName, price) {
  const existingItem = cart.find((item) => item.name === ticketName);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: ticketName,
      price: price,
      quantity: 1,
      fee: 4.5,
    });
  }

  updateCartDisplay();
  saveCart();
}

function increaseQty(event) {
  const container = event.target.closest(".add-to-cart");
  const qtySpan = container.querySelector(".qty");
  qtySpan.textContent = parseInt(qtySpan.textContent) + 1;
}

function decreaseQty(event) {
  const container = event.target.closest(".add-to-cart");
  const qtySpan = container.querySelector(".qty");
  const current = parseInt(qtySpan.textContent);
  if (current > 0) {
    qtySpan.textContent = current - 1;
  }
}

function updateCartDisplay() {
  displayCartItems();
  updateTotal();
}

function displayCartItems() {
  const cartContainer = document.getElementById("cartItems");
  if (!cartContainer) return;

  if (cart.length === 0) {
    cartContainer.innerHTML =
      '<p style="text-align: center; color: var(--text-gray);">Your cart is empty</p>';
    return;
  }

  cartContainer.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <span>${item.name} (x${item.quantity})</span>
      <span>$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
    <div class="cart-item" style="border-bottom: 1px solid var(--border-color);">
      <span style="font-size: 12px; color: var(--text-gray);">Processing Fee</span>
      <span>$${item.fee.toFixed(2)}</span>
    </div>
  `,
    )
    .join("");
}

function updateTotal() {
  const totalElement = document.getElementById("totalPrice");
  if (!totalElement) return;

  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity + item.fee;
  });

  totalElement.textContent = `$${total.toFixed(2)}`;
}

function selectPayment(method, element) {
  selectedPaymentMethod = method;
  document.querySelectorAll(".credit, .mobile").forEach((el) => {
    el.style.borderColor = "rgb(209, 208, 208)";
    el.style.backgroundColor =
      method === "credit" && el.classList.contains("credit")
        ? "rgb(241, 226, 215)"
        : method === "mobile" && el.classList.contains("mobile")
          ? "rgb(240, 238, 238)"
          : el.style.backgroundColor;
  });

  element.style.borderColor = "var(--primary-color)";
  element.style.backgroundColor = "rgba(217, 83, 31, 0.1)";
}

function confirmPurchase() {
  // Validate cart
  if (cart.length === 0) {
    alert("Please add tickets to your cart");
    return;
  }

  // Validate card details
  const cardNo = document.getElementById("card-no")?.value;
  const expiry = document.getElementById("expiry")?.value;
  const cvv = document.getElementById("cvv")?.value;

  if (!cardNo || !expiry || !cvv) {
    alert("Please fill in all payment details");
    return;
  }

  if (!validateCardNumber(cardNo)) {
    alert("Invalid card number");
    return;
  }

  if (!validateExpiry(expiry)) {
    alert("Invalid expiry date (use MM/YY format)");
    return;
  }

  if (!validateCVV(cvv)) {
    alert("Invalid CVV (3-4 digits)");
    return;
  }

  // Process payment
  processPayment();
}

function validateCardNumber(cardNo) {
  return (
    cardNo.replace(/\s/g, "").length >= 13 &&
    cardNo.replace(/\s/g, "").length <= 19
  );
}

function validateExpiry(expiry) {
  const pattern = /^\d{2}\/\d{2}$/;
  return pattern.test(expiry);
}

function validateCVV(cvv) {
  return /^\d{3,4}$/.test(cvv);
}

function processPayment() {
  // Simulate payment processing
  const totalElement = document.getElementById("totalPrice");
  const total = totalElement ? totalElement.textContent : "$0.00";

  alert(
    `Payment of ${total} processed successfully!\n\nTransaction ID: TXN${Date.now()}\n\nThank you for your purchase!`,
  );

  // Clear cart and redirect
  cart = [];
  saveCart();
  setTimeout(() => {
    navigateTo("dashboard.html");
  }, 1500);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ===== UPCOMING EVENTS PAGE =====
function initializeUpcomingEventsPage() {
  displayUpcomingEventsList();
}

function displayUpcomingEventsList() {
  const container = document.getElementById("eventsListContainer");
  if (!container) return;

  container.innerHTML = eventsData
    .map(
      (event) => `
    <div style="background-color: var(--card-bg); border-radius: 15px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1); display: flex;">
      <div style="width: 200px; height: 200px; background: ${event.image}; flex-shrink: 0;"></div>
      <div style="flex: 1; padding: 25px; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <div style="display: flex; gap: 10px; margin-bottom: 10px;">
            <span class="event-badge">${event.status}</span>
            <span style="background-color: var(--accent-color); color: white; padding: 5px 10px; border-radius: 5px; font-size: 12px; font-weight: 600;">
              ${event.ticketsSold}/${event.capacity} sold
            </span>
          </div>
          <h2 style="margin-bottom: 10px; color: var(--text-dark);">${event.name}</h2>
          <p style="color: var(--text-gray); margin-bottom: 15px;">${event.description}</p>
          <div style="display: flex; gap: 20px; color: var(--text-gray); font-size: 14px;">
            <span><i class="fas fa-calendar"></i> ${event.date}</span>
            <span><i class="fas fa-clock"></i> ${event.time}</span>
            <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
          </div>
        </div>
        <div style="display: flex; gap: 10px; align-items: center; margin-top: 15px;">
          <span style="font-size: 24px; font-weight: 700; color: var(--primary-color);">$${event.price}</span>
          <button class="btn-primary" onclick="viewEventDetails(${event.id})" style="margin-left: auto;">
            View Details
          </button>
          <button class="btn-secondary" onclick="addToCart('${event.name}', ${event.price})">
            <i class="fas fa-cart-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

function showPastEvents() {
  const container = document.getElementById("eventsListContainer");
  if (container) {
    container.innerHTML =
      '<p style="text-align: center; padding: 40px; color: var(--text-gray);">No past events available</p>';
  }
}

// ===== LIVE EVENTS PAGE =====
function initializeLiveEventsPage() {
  displayLiveEventsList();
}

function displayLiveEventsList() {
  const container = document.getElementById("liveEventsContainer");
  if (!container) return;

  container.innerHTML = eventsData
    .slice(0, 3)
    .map(
      (event) => `
    <div style="background-color: var(--card-bg); border-radius: 15px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
      <div style="height: 250px; background: ${event.image};"></div>
      <div style="padding: 25px;">
        <div style="display: flex; gap: 10px; margin-bottom: 15px;">
          <span class="event-badge" style="background-color: var(--accent-color);">${event.status}</span>
        </div>
        <h2 style="margin-bottom: 15px; color: var(--text-dark);">${event.name}</h2>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px;">
          <div>
            <label style="font-size: 12px; color: var(--text-gray); font-weight: 600;">Date</label>
            <p>${event.date}</p>
          </div>
          <div>
            <label style="font-size: 12px; color: var(--text-gray); font-weight: 600;">Time</label>
            <p>${event.time}</p>
          </div>
        </div>
        <p style="margin-bottom: 15px;"><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
        <button class="btn-book" onclick="viewEventDetails(${event.id})">
          Learn More & Book
        </button>
      </div>
    </div>
  `,
    )
    .join("");
}

// ===== DASHBOARD =====
function initializeDashboard() {
  loadDashboardData();
}

function loadDashboardData() {
  const container = document.getElementById("activeEventsContainer");
  if (!container) return;

  const activeEvents = eventsData.slice(0, 2);
  container.innerHTML = activeEvents
    .map(
      (event) => `
    <div style="background-color: var(--card-bg); border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
      <div style="height: 150px; background: ${event.image};"></div>
      <div style="padding: 20px;">
        <h3>${event.name}</h3>
        <p style="color: var(--text-gray); margin-bottom: 10px;">
          <i class="fas fa-calendar"></i> ${event.date}
        </p>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span style="color: var(--primary-color); font-weight: 700;">
            ${event.ticketsSold}/${event.capacity} Sold
          </span>
          <button class="btn-secondary" style="padding: 8px 15px;">
            <i class="fas fa-edit"></i> Edit
          </button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
}

// ===== UTILITY FUNCTIONS =====
function navigateTo(page) {
  window.location.href = page;
}

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function formatDate(date) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(date).toLocaleDateString("en-US", options);
}

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  // Add keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      // Close any open modals
    }
  });

  // Initialize tooltips
  initializeTooltips();
});

function initializeTooltips() {
  const tooltips = document.querySelectorAll("[data-tooltip]");
  tooltips.forEach((el) => {
    el.addEventListener("hover", () => {
      console.log(el.getAttribute("data-tooltip"));
    });
  });
}

// Export functions for debugging
window.debugApp = {
  cart,
  eventsData,
  clearCart: () => {
    cart = [];
    saveCart();
  },
  getCart: () => cart,
  getAllEvents: () => eventsData,
};
