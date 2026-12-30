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
  syncAllTicketDisplays();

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
  } else if (currentPage === "ticket-tier-management.html") {
    initializeCreateEventPage();
  } else if (currentPage === "info.html") {
    initializeEventInfoPage();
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

  const featuredOrder = [2, 1, 3, 4, 5, 6, 7, 8];
  const orderedEvents = [...events].sort(
    (first, second) =>
      featuredOrder.indexOf(first.id) - featuredOrder.indexOf(second.id),
  );

  grid.innerHTML = orderedEvents
    .map(
      (event) => `
    <article class="event-card explore-poster poster-${event.id}">
      <div class="explore-poster-content">
        <span class="explore-poster-badge">${event.status}</span>
        <div class="explore-poster-info">
          <h3>${event.name}</h3>
          <p><i class="fa-solid fa-clock"></i> ${event.date} · ${event.time}</p>
          <div class="explore-poster-bottom">
            <span class="explore-poster-price">${event.price > 0 ? `$${event.price.toFixed(2)}` : "Free Entry"}</span>
            <button type="button" onclick="viewEventDetails(${event.id})">Get Tickets</button>
          </div>
        </div>
      </div>
    </article>
  `,
    )
    .join("");
}

function displayPersonalizedEvents() {
  const grid = document.getElementById("personalizedGrid");
  if (!grid) return;

  const personalized = [3, 4, 6]
    .map((id) => eventsData.find((event) => event.id === id))
    .filter(Boolean);
  grid.innerHTML = personalized
    .map(
      (event) => `
    <article class="personalized-event personalized-${event.id}">
      <button class="personalized-art" type="button" aria-label="View ${event.name}" onclick="viewEventDetails(${event.id})">
        <i class="${event.id === 3 ? "fa-solid fa-music" : event.id === 4 ? "fa-solid fa-guitar" : "fa-solid fa-microphone-lines"}"></i>
      </button>
      <div class="personalized-event-copy">
        <span>${event.status}</span>
        <h3>${event.name}</h3>
        <p>${event.date} <b>•</b> ${event.time}</p>
        <strong>${event.price > 0 ? `$${event.price.toFixed(2)}` : "Free Entry"}</strong>
      </div>
      <button class="personalized-add" type="button" aria-label="Add ${event.name} ticket to cart" onclick="addToCart('${event.name}', ${event.price})">
        <i class="fa-solid fa-plus"></i>
      </button>
    </article>
  `,
    )
    .join("");
}

function filterByCategory(category, evt) {
  currentCategory = category;
  document
    .querySelectorAll(".filter-btn")
    .forEach((btn) => btn.classList.remove("active"));
  const activeButton = evt?.target?.closest(".filter-btn");
  if (activeButton) activeButton.classList.add("active");

  const searchTerm =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  displayEvents(getFilteredEvents(searchTerm));
}

function filterEvents() {
  const searchTerm =
    document.getElementById("searchInput")?.value.toLowerCase() || "";
  const filtered = getFilteredEvents(searchTerm);
  displayEvents(filtered);
}

function getFilteredEvents(searchTerm = "") {
  return eventsData.filter((event) => {
    const matchesCategory =
      currentCategory === "all" || event.category === currentCategory;
    const matchesSearch =
      !searchTerm ||
      event.name.toLowerCase().includes(searchTerm) ||
      event.location.toLowerCase().includes(searchTerm) ||
      event.artists.some((artist) => artist.toLowerCase().includes(searchTerm));
    return matchesCategory && matchesSearch;
  });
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

function initializeEventInfoPage() {
  const selectedEventId = Number(sessionStorage.getItem("selectedEventId")) || 1;
  const event = eventsData.find((item) => item.id === selectedEventId) || eventsData[0];
  const hero = document.getElementById("eventInfoHero");
  const title = document.getElementById("eventInfoTitle");
  const badge = document.getElementById("eventInfoBadge");
  const date = document.getElementById("eventDate");
  const time = document.getElementById("eventTime");
  const location = document.getElementById("eventLocation");
  const locationRegion = document.getElementById("eventLocationRegion");
  const mapLink = document.getElementById("eventMapLink");
  const descriptionPrimary = document.getElementById("eventDescriptionPrimary");
  const descriptionSecondary = document.getElementById("eventDescriptionSecondary");
  const artistGrid = document.getElementById("eventArtistGrid");
  const artistCount = document.getElementById("eventArtistCount");
  const bookingPrice = document.getElementById("eventBookingPrice");

  if (hero) {
    hero.classList.add(`event-info-hero-${event.id}`);
    hero.dataset.eventId = event.id;
  }
  if (title) title.textContent = event.name;
  if (badge) {
    badge.innerHTML =
      event.id === 1
        ? "AFRO-FUSION <i>•</i> LIVE EVENT"
        : `${event.category.toUpperCase()} <i>•</i> ${event.status}`;
  }
  if (date) date.textContent = event.date;
  if (time) time.textContent = event.time;

  const [venue, ...regionParts] = event.location.split(",");
  if (location) location.textContent = venue.trim();
  if (locationRegion) {
    locationRegion.textContent =
      event.id === 1
        ? "Victoria Island, Lagos, NG"
        : regionParts.length
          ? `${regionParts.join(",").trim()}, NG`
          : event.location;
  }
  if (mapLink) {
    mapLink.href = `https://maps.google.com/?q=${encodeURIComponent(event.location)}`;
  }

  if (event.id !== 1) {
    if (descriptionPrimary) descriptionPrimary.textContent = event.description;
    if (descriptionSecondary) descriptionSecondary.hidden = true;
  }

  if (artistCount) {
    artistCount.textContent = `${event.id === 1 ? 12 : event.artists.length} Artists`;
  }
  if (artistGrid) {
    artistGrid.innerHTML = event.artists
      .slice(0, 3)
      .map(
        (artist, index) => `
          <article class="event-artist-card artist-portrait-${index + 1}">
            <div class="event-artist-art" aria-hidden="true"><i class="fa-solid ${index === 0 ? "fa-microphone-lines" : index === 1 ? "fa-music" : "fa-user"}"></i></div>
            <div class="event-artist-name">${artist}${index === 0 ? '<small>HEADLINER</small>' : ""}</div>
          </article>
        `,
      )
      .join("");
  }
  if (bookingPrice) {
    bookingPrice.innerHTML = `${formatCurrency(event.price)} <small>/person</small>`;
  }
  document.title = `Gatas World - ${event.name}`;
}

function bookSelectedEvent() {
  const eventId = Number(sessionStorage.getItem("selectedEventId")) || 1;
  const event = eventsData.find((item) => item.id === eventId) || eventsData[0];
  addToCart(event.name, event.price);
  navigateTo("ticket.html");
}

function toggleOrganizerFollow() {
  const button = document.getElementById("followOrganizerButton");
  if (!button) return;

  const isFollowing = button.dataset.following === "true";
  button.dataset.following = String(!isFollowing);
  button.textContent = isFollowing ? "Follow Organizer" : "Following";
}

// ===== TICKET PAGE =====
function initializeTicketPage() {
  displayCartItems();
  updateTotal();
  syncAllTicketDisplays();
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

  syncTicketDisplay(ticketName);
  updateCartDisplay();
  saveCart();
}

// Ticket quantity is stored in the cart itself — the display reads from it.
function getTicketQuantity(ticketName) {
  const item = cart.find((entry) => entry.name === ticketName);
  return item ? item.quantity : 0;
}

function changeQty(ticketName, price, delta, event) {
  event.preventDefault();
  event.stopPropagation();

  const existing = cart.find((entry) => entry.name === ticketName);

  if (existing) {
    existing.quantity += delta;
    if (existing.quantity <= 0) {
      cart = cart.filter((entry) => entry.name !== ticketName);
    }
  } else if (delta > 0) {
    cart.push({ name: ticketName, price: price, quantity: 1, fee: 4.5 });
  }

  saveCart();
  syncTicketDisplay(ticketName);
  updateCartDisplay();
}

function syncTicketDisplay(ticketName) {
  document.querySelectorAll(".add-to-cart").forEach((box) => {
    const name = box.dataset.ticket;
    if (name !== ticketName) return;
    box.querySelector(".qty").textContent = getTicketQuantity(ticketName);
  });
}

function syncAllTicketDisplays() {
  document.querySelectorAll(".add-to-cart").forEach((box) => {
    const name = box.dataset.ticket;
    box.querySelector(".qty").textContent = getTicketQuantity(name);
  });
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
    el.classList.remove("is-selected");
  });
  element.classList.add("is-selected");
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

  const ticketEvent = eventsData.find((event) => event.id === 7) || eventsData[0];
  const moreEvents = [
    {
      name: "Vibe Check: Rhythm",
      date: "DEC 20",
      venue: "The Skyloft",
      time: "9:00 PM",
      price: 55,
      icon: "fa-sliders",
      style: "vibe",
    },
    {
      name: "Africa Tech Summit",
      date: "JAN 05",
      venue: "Landmark Center",
      time: "09:00 AM",
      price: 100,
      icon: "fa-person-chalkboard",
      style: "tech",
    },
  ];

  container.innerHTML = `
    <article class="owned-ticket">
      <div class="owned-ticket-cover">
        <span class="owned-ticket-status">Active Ticket</span>
        <span class="owned-ticket-watermark">MAIN EVENT</span>
        <h1>${ticketEvent.name}</h1>
      </div>
      <div class="owned-ticket-details">
        <div class="owned-ticket-datetime">
          <div>
            <span>DATE &amp; TIME</span>
            <strong>Sat, Dec 14 • 8:00 PM</strong>
          </div>
          <i class="fa-regular fa-calendar"></i>
        </div>
        <p class="owned-ticket-location"><i class="fa-solid fa-location-dot"></i> Eko Atlantic City, Victoria Island</p>
        <div class="owned-ticket-divider"></div>
        <div class="ticket-qr-frame" role="img" aria-label="Demo ticket QR code">
          <div class="ticket-qr-art"><span class="ticket-qr-camera"><i class="fa-solid fa-camera"></i></span><span class="ticket-qr-block"></span><small>SAFE FOR WORK</small></div>
        </div>
        <div class="owned-ticket-code">
          <strong>GTS-9X2-KOL</strong>
          <span>Scan at main entrance gate 4</span>
        </div>
        <div class="owned-ticket-divider"></div>
        <div class="owned-ticket-actions">
          <button class="owned-ticket-share" onclick="shareEvent(${ticketEvent.id})"><i class="fa-solid fa-share-nodes"></i> Share Ticket</button>
          <button class="owned-ticket-download" aria-label="Download ticket" onclick="downloadTicket(${ticketEvent.id})"><i class="fa-solid fa-download"></i></button>
        </div>
      </div>
    </article>

    <section class="more-upcoming" aria-labelledby="more-upcoming-title">
      <h2 id="more-upcoming-title">More Upcoming</h2>
      <div class="more-upcoming-list">
        ${moreEvents
          .map(
            (event) => `
          <article class="more-upcoming-card">
            <button class="more-upcoming-art ${event.style}-art" aria-label="Add ${event.name} ticket" onclick="addToCart('${event.name}', ${event.price})"><i class="fa-solid ${event.icon}"></i></button>
            <div class="more-upcoming-copy">
              <span>${event.date}</span>
              <h3>${event.name}</h3>
              <p>${event.venue} • ${event.time}</p>
            </div>
            <button class="more-upcoming-menu" aria-label="Add ${event.name} ticket to cart" onclick="addToCart('${event.name}', ${event.price})"><i class="fa-solid fa-ellipsis-vertical"></i></button>
            <button class="more-upcoming-add" aria-label="Add ${event.name} ticket to cart" onclick="addToCart('${event.name}', ${event.price})"><i class="fa-solid fa-qrcode"></i></button>
          </article>
        `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function showUpcomingEvents(event) {
  document.getElementById("upcomingTab")?.classList.add("is-active");
  document.getElementById("pastEventsTab")?.classList.remove("is-active");
  if (event) event.currentTarget?.classList.add("is-active");
  displayUpcomingEventsList();
}

function showPastEvents(event) {
  document.getElementById("pastEventsTab")?.classList.add("is-active");
  document.getElementById("upcomingTab")?.classList.remove("is-active");
  if (event) event.currentTarget?.classList.add("is-active");
  const container = document.getElementById("eventsListContainer");
  if (container) {
    container.innerHTML =
      '<p class="past-events-empty">No past events available</p>';
  }
}

function downloadTicket(eventId) {
  const event = eventsData.find((item) => item.id === eventId);
  if (!event) return;

  const ticketDetails = [
    "Gatas World - Ticket",
    event.name,
    "Sat, Dec 14 • 8:00 PM",
    "Eko Atlantic City, Victoria Island",
    "Ticket code: GTS-9X2-KOL",
  ].join("\n");
  const file = new Blob([ticketDetails], { type: "text/plain" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gatas-world-ticket-${event.id}.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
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

  const activeEvents = [
    {
      event: eventsData.find((event) => event.id === 7) || eventsData[0],
      name: "Sun-Kissed Afro-Jazz Fest",
      date: "Aug 24, 2024",
      status: "LIVE NOW",
      soldPercent: 85,
      cover: "cover-live",
    },
    {
      event: eventsData.find((event) => event.id === 8) || eventsData[1],
      name: "Digital Creatives Mixer",
      date: "Sept 12, 2024",
      status: "UPCOMING",
      soldPercent: 32,
      cover: "cover-upcoming",
    },
  ].filter((item) => item.event);

  container.innerHTML = activeEvents
    .map(
      ({ event, name, date, status, soldPercent, cover }) => `
    <article class="dashboard-event-card">
      <div class="dashboard-event-cover ${cover}">
        <span class="dashboard-event-label">${status}</span>
        <h3>${name}</h3>
      </div>
      <div class="dashboard-event-body">
        <div class="dashboard-event-meta">
          <span><i class="fa-regular fa-calendar"></i>${date}</span>
          <strong>${soldPercent}% Sold</strong>
        </div>
        <div class="dashboard-event-progress" role="progressbar" aria-label="Tickets sold" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${soldPercent}">
          <span style="width: ${soldPercent}%"></span>
        </div>
        <div class="dashboard-event-actions">
          <button type="button" onclick="viewEventDetails(${event.id})"><i class="fa-solid fa-pen"></i> Edit</button>
          <button type="button" aria-label="More event options" onclick="viewEventDetails(${event.id})"><i class="fa-solid fa-ellipsis"></i></button>
        </div>
      </div>
    </article>
  `,
    )
    .join("");
}

// ===== CREATE EVENT PAGE =====
function initializeCreateEventPage() {
  const savedDraft = localStorage.getItem("eventDraft");
  if (!savedDraft) return;

  try {
    const draft = JSON.parse(savedDraft);
    const form = document.getElementById("eventTierForm");
    if (!form || !draft.tier) return;

    Object.entries(draft.tier).forEach(([name, value]) => {
      const field = form.elements.namedItem(name);
      if (field && value) field.value = value;
    });
  } catch (error) {
    localStorage.removeItem("eventDraft");
  }
}

function addEventTier() {
  const form = document.getElementById("eventTierForm");
  const list = document.getElementById("eventTierList");
  if (!form || !list) return;

  const formData = new FormData(form);
  const name = formData.get("tierName")?.trim();
  const price = Number(formData.get("tierPrice"));
  const quantity = Number(formData.get("tierQuantity"));
  const perks = formData.get("tierPerks")?.trim();

  if (!name || !Number.isFinite(price) || !Number.isFinite(quantity) || quantity < 1) {
    form.reportValidity();
    return;
  }

  const tier = document.createElement("article");
  tier.className = "event-tier-card";
  tier.innerHTML = `
    <div class="event-tier-badge"><i class="fa-solid fa-certificate"></i> NEW TIER</div>
    <button type="button" class="event-tier-delete" aria-label="Remove ${name} tier" onclick="removeEventTier(this)">
      <i class="fa-solid fa-trash-can"></i>
    </button>
    <h3></h3>
    <p></p>
    <div class="event-tier-meta">
      <div><small>PRICE</small><strong></strong></div>
      <div><small>AVAILABLE</small><strong></strong></div>
    </div>
  `;
  tier.querySelector("h3").textContent = name;
  tier.querySelector("p").textContent = perks || "Event access included.";
  tier.querySelector(".event-tier-meta > div:first-child strong").textContent =
    `₦${price.toLocaleString("en-NG")}`;
  tier.querySelector(".event-tier-meta > div:last-child strong").textContent =
    `${quantity} Tickets`;
  list.append(tier);
}

function removeEventTier(button) {
  button.closest(".event-tier-card")?.remove();
}

function previewEventImage(event, previewId) {
  const file = event.target.files?.[0];
  const preview = document.getElementById(previewId);
  if (!file || !preview) return;

  const reader = new FileReader();
  reader.onload = () => {
    const art = preview.querySelector(".event-hero-preview-art");
    if (art) art.style.backgroundImage = `linear-gradient(180deg, transparent 30%, rgba(8, 6, 6, 0.8) 100%), url("${reader.result}")`;
  };
  reader.readAsDataURL(file);
}

function updateGalleryUpload(event) {
  const files = Array.from(event.target.files || []);
  const helper = document.querySelector(".event-gallery-upload small");
  if (files.length > 5) {
    event.target.value = "";
    if (helper) helper.textContent = "Upload up to 5 more event photos";
    alert("Please choose up to 5 event photos.");
    return;
  }
  if (helper && files.length) {
    helper.textContent = `${files.length} photo${files.length === 1 ? "" : "s"} selected`;
  }
}

function setCreateEventStep(step) {
  const steps = document.querySelectorAll(".create-step");
  steps.forEach((button, index) => {
    const number = index + 1;
    button.classList.toggle("is-current", number === step);
    button.classList.toggle("is-complete", number < step);
  });

  if (step === 3) {
    document.getElementById("event-media-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (step === 1 || step === 2) {
    document.getElementById("tier-management-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function saveEventDraft(event) {
  if (event) event.preventDefault();
  const form = document.getElementById("eventTierForm");
  if (!form) return;

  const tier = Object.fromEntries(new FormData(form).entries());
  const existingDraft = JSON.parse(localStorage.getItem("eventDraft") || "{}");
  localStorage.setItem("eventDraft", JSON.stringify({ ...existingDraft, tier }));
}

function continueToEventReview() {
  saveEventDraft();
  setCreateEventStep(4);
}

function showCreateEventHelp() {
  alert("Add ticket tiers, event images, then continue to review your event draft.");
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

/*
function initializeTooltips() {
  const tooltips = document.querySelectorAll("[data-tooltip]");
  tooltips.forEach((el) => {
    el.addEventListener("hover", () => {
      console.log(el.getAttribute("data-tooltip"));
    });
  });
}
*/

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
