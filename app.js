// Gatas World - Event Ticketing Platform
// =======================================

// Sample Events Data
let eventsData = [
  {
    id: 1,
    name: "Vibrant Echoes: The Fusion Fest",
    category: "festival",
    date: "Feb 24, 2027",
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
    date: "Jan 12, 2027",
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
    date: "Feb 14, 2027",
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
    date: "Mar 16, 2027",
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
    date: "Jan 05, 2027",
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
    date: "Mar 20, 2027",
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
    date: "Dec 14, 2027",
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
    date: "Sept 12, 2027",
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

try {
  const savedEvents = JSON.parse(localStorage.getItem("createdEvents") || "[]");
  if (Array.isArray(savedEvents)) eventsData = [...eventsData, ...savedEvents];
} catch (error) {
  localStorage.removeItem("createdEvents");
}

// Shopping Cart
let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
  if (Array.isArray(savedCart)) {
    cart = savedCart.map((item) => ({
      ...item,
      quantity: Math.max(0, Number(item.quantity) || 0),
      price: Math.max(0, Number(item.price) || 0),
      currency: item.currency || "USD",
      fee: Number.isFinite(Number(item.fee)) && item.fee !== undefined
        ? Math.max(0, Number(item.fee))
        : (item.currency === "NGN" ? Math.round((Number(item.price) || 0) * 0.045) : 4.5),
    })).filter((item) => item.quantity > 0);
  }
} catch (error) {
  localStorage.removeItem("cart");
}
let selectedPaymentMethod = "credit";
let currentCategory = "all";

// Initialize app on page load
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  syncAllTicketDisplays();
  syncCartIndicators();

  if (currentPage === "index.html" || currentPage === "") {
    initializeExplorePage();
  } else if (currentPage === "events.html") {
    initializeEventCatalogPage();
  } else if (currentPage === "ticket.html") {
    initializeTicketPage();
  } else if (currentPage === "cart.html") {
    initializeCartPage();
  } else if (currentPage === "order-confirmation.html") {
    initializeOrderConfirmationPage();
  } else if (currentPage === "upcoming-events.html") {
    initializeUpcomingEventsPage();
  } else if (currentPage === "live-events.html") {
    initializeLiveEventsPage();
  } else if (currentPage === "dashboard.html") {
    initializeDashboard();
  } else if (currentPage === "ticket-tier-management.html") {
    initializeCreateEventPage();
  } else if (currentPage === "create-event.html") {
    initializeStandaloneCreateEventPage();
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
    (first, second) => {
      const firstOrder = featuredOrder.indexOf(first.id);
      const secondOrder = featuredOrder.indexOf(second.id);
      return (firstOrder < 0 ? Infinity : firstOrder) -
        (secondOrder < 0 ? Infinity : secondOrder);
    },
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
            <span class="explore-poster-price">${event.price > 0 ? formatMoney(event.price, event.currency || "USD") : "Free Entry"}</span>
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
        <strong>${event.price > 0 ? formatMoney(event.price, event.currency || "USD") : "Free Entry"}</strong>
      </div>
      <button class="personalized-add" type="button" aria-label="Add ${event.name} ticket to cart" onclick="addToCartAndOpenCart('${event.name}', ${event.price}, { eventId: ${event.id} })">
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

let catalogCategory = "all";

function initializeEventCatalogPage() {
  renderEventCatalog();
}

function setCatalogFilter(category, button) {
  catalogCategory = category;
  document.querySelectorAll(".catalog-filters button").forEach((item) => item.classList.remove("is-active"));
  button?.classList.add("is-active");
  renderEventCatalog();
}

function renderEventCatalog() {
  const container = document.getElementById("eventCatalog");
  if (!container) return;
  const search = document.getElementById("catalogSearch")?.value.toLowerCase().trim() || "";
  const list = eventsData.filter((event) => {
    const categoryMatch = catalogCategory === "all" || event.category === catalogCategory;
    const searchMatch = !search || [event.name, event.location, event.description, ...event.artists]
      .some((value) => String(value).toLowerCase().includes(search));
    return categoryMatch && searchMatch;
  });

  if (!list.length) {
    container.innerHTML = '<div class="catalog-empty"><i class="fa-solid fa-magnifying-glass"></i><h2>No matching events</h2><p>Try a different search or category.</p></div>';
    return;
  }

  container.innerHTML = list.map((event) => `
    <article class="catalog-event-card">
      <div class="catalog-event-art" style="background: ${event.image}">
        <span>${escapeHTML(event.status)}</span>
      </div>
      <div class="catalog-event-copy">
        <span class="catalog-event-category">${escapeHTML(event.category)}</span>
        <h2>${escapeHTML(event.name)}</h2>
        <p><i class="fa-regular fa-calendar"></i> ${escapeHTML(event.date)} · ${escapeHTML(event.time)}</p>
        <p><i class="fa-solid fa-location-dot"></i> ${escapeHTML(event.location)}</p>
        <div class="catalog-event-actions">
          <strong>${event.price ? formatMoney(event.price, event.currency || "USD") : "Free entry"}</strong>
          <button type="button" onclick="viewEventDetails(${Number(event.id)})">Details</button>
          <button type="button" aria-label="Add ${escapeHTML(event.name)} to cart" onclick="addEventToCartById(${Number(event.id)})"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
    </article>`).join("");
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
    bookingPrice.innerHTML = `${formatMoney(event.price, event.currency || "USD")} <small>/person</small>`;
  }
  document.title = `Gatas World - ${event.name}`;
}

function bookSelectedEvent() {
  const eventId = Number(sessionStorage.getItem("selectedEventId")) || 1;
  const event = eventsData.find((item) => item.id === eventId) || eventsData[0];
  addToCart(event.name, event.price, { eventId: event.id });
  navigateTo("cart.html");
}

function toggleOrganizerFollow() {
  const button = document.getElementById("followOrganizerButton");
  if (!button) return;

  const isFollowing = button.dataset.following === "true";
  button.dataset.following = String(!isFollowing);
  button.textContent = isFollowing ? "Follow Organizer" : "Following";
}

// ===== CART PAGE =====
function initializeCartPage() {
  renderCartPage();
}

function getCartTotals() {
  return cart.reduce(
    (totals, item) => {
      const currency = item.currency || "USD";
      totals[currency] ||= { subtotal: 0, fees: 0, total: 0 };
      totals[currency].subtotal += item.price * item.quantity;
      totals[currency].fees += item.fee;
      totals[currency].total += item.price * item.quantity + item.fee;
      return totals;
    },
    {},
  );
}

function formatMoney(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "NGN" ? 0 : 2,
  }).format(amount);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function renderCartPage() {
  const container = document.getElementById("cartPageItems");
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = `
      <div class="cart-empty-state">
        <span><i class="fa-solid fa-basket-shopping"></i></span>
        <h2>Your cart is empty</h2>
        <p>Explore events and add tickets to get started.</p>
        <a href="index.html">Browse events</a>
      </div>`;
    document.getElementById("cartPageSummary")?.setAttribute("hidden", "");
    return;
  }

  document.getElementById("cartPageSummary")?.removeAttribute("hidden");
  container.innerHTML = cart.map((item, index) => `
    <article class="cart-line-item">
      <div class="cart-line-copy">
        <h2>${escapeHTML(item.name)}</h2>
        <p>${formatMoney(item.price, item.currency)} each · ${formatMoney(item.fee, item.currency)} fee</p>
        <strong>${formatMoney(item.price * item.quantity, item.currency)}</strong>
      </div>
      <div class="cart-line-controls" aria-label="Quantity for ${escapeHTML(item.name)}">
        <button type="button" aria-label="Remove one ${escapeHTML(item.name)}" onclick="changeCartQuantity(${index}, -1)"><i class="fa-solid fa-minus"></i></button>
        <span>${item.quantity}</span>
        <button type="button" aria-label="Add one ${escapeHTML(item.name)}" onclick="changeCartQuantity(${index}, 1)"><i class="fa-solid fa-plus"></i></button>
      </div>
      <button type="button" class="cart-line-remove" aria-label="Remove ${escapeHTML(item.name)}" onclick="removeCartItem(${index})"><i class="fa-solid fa-trash-can"></i></button>
    </article>`).join("");

  const totals = getCartTotals();
  const currencies = Object.keys(totals);
  ["cartSubtotal", "cartFees", "cartGrandTotal"].forEach((id, index) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.textContent = currencies.map((currency) => {
      const value = index === 0 ? totals[currency].subtotal : index === 1 ? totals[currency].fees : totals[currency].total;
      return formatMoney(value, currency);
    }).join(" + ");
  });
}

function changeCartQuantity(index, delta) {
  const item = cart[index];
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart.splice(index, 1);
  saveCart();
  renderCartPage();
}

function removeCartItem(index) {
  if (index < 0 || index >= cart.length) return;
  cart.splice(index, 1);
  saveCart();
  renderCartPage();
}

function goToCheckout() {
  if (!cart.length) {
    alert("Your cart is empty. Add tickets before continuing.");
    return;
  }
  navigateTo("ticket.html");
}

// ===== TICKET PAGE =====
function initializeTicketPage() {
  if (!cart.length) {
    navigateTo("cart.html");
    return;
  }
  let billingData = {};
  try {
    billingData = JSON.parse(localStorage.getItem("billingDetails") || "{}");
  } catch (error) {
    localStorage.removeItem("billingDetails");
  }
  ["billingName", "billingEmail", "billingPhone", "mobileProvider", "mobileNumber"].forEach((id) => {
    const field = document.getElementById(id);
    if (field && billingData[id]) field.value = billingData[id];
  });
  document.querySelectorAll("#billingName, #billingEmail, #billingPhone").forEach((field) => {
    field.addEventListener("input", saveBillingDetails);
  });
  document.getElementById("mobileProvider")?.addEventListener("change", saveBillingDetails);
  document.getElementById("mobileNumber")?.addEventListener("input", saveBillingDetails);
  displayCartItems();
  updateTotal();
  syncAllTicketDisplays();
  syncPaymentFields();
}

function saveBillingDetails() {
  const ids = ["billingName", "billingEmail", "billingPhone", "mobileProvider", "mobileNumber"];
  const details = {};
  ids.forEach((id) => {
    const field = document.getElementById(id);
    if (field) details[id] = field.value;
  });
  localStorage.setItem("billingDetails", JSON.stringify(details));
}

function addToCart(ticketName, price, options = {}) {
  const linkedEvent = options.eventId
    ? eventsData.find((event) => event.id === options.eventId)
    : eventsData.find((event) => event.name === ticketName);
  const currency = options.currency || linkedEvent?.currency || "USD";
  const eventId = options.eventId || linkedEvent?.id || null;
  const existingItem = cart.find(
    (item) => item.name === ticketName && item.eventId === eventId && item.currency === currency,
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: ticketName,
      price: price,
      quantity: 1,
      fee: price === 0 ? 0 : currency === "NGN" ? Math.round(price * 0.045) : 4.5,
      currency,
      eventId,
    });
  }

  syncTicketDisplay(ticketName);
  updateCartDisplay();
  saveCart();
}

function addToCartAndOpenCart(ticketName, price, options = {}) {
  addToCart(ticketName, price, options);
  navigateTo("cart.html");
}

function addEventToCartById(eventId) {
  const event = eventsData.find((item) => item.id === eventId);
  if (!event) return;
  addToCartAndOpenCart(event.name, event.price, { eventId: event.id });
}

function syncCartIndicators() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll("#cartCountBadge").forEach((badge) => {
    badge.textContent = count;
    badge.hidden = count === 0;
  });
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
    const linkedEvent = eventsData.find((event) => event.name === ticketName);
    const currency = linkedEvent?.currency || "USD";
    cart.push({
      name: ticketName,
      price,
      quantity: 1,
      fee: price === 0 ? 0 : currency === "NGN" ? Math.round(price * 0.045) : 4.5,
      currency,
      eventId: linkedEvent?.id || null,
    });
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
      <span>${escapeHTML(item.name)} (x${item.quantity})</span>
      <span>${formatMoney(item.price * item.quantity, item.currency)}</span>
    </div>
    <div class="cart-item" style="border-bottom: 1px solid var(--border-color);">
      <span style="font-size: 12px; color: var(--text-gray);">Processing Fee</span>
      <span>${formatMoney(item.fee, item.currency)}</span>
    </div>
  `,
    )
    .join("");
}

function updateTotal() {
  const totalElement = document.getElementById("totalPrice");
  if (!totalElement) return;

  const totals = getCartTotals();
  totalElement.textContent = Object.entries(totals)
    .map(([currency, values]) => formatMoney(values.total, currency))
    .join(" + ") || "$0.00";
}

function selectPayment(method, element) {
  selectedPaymentMethod = method;
  document.querySelectorAll(".credit, .mobile").forEach((el) => {
    el.classList.remove("is-selected");
  });
  element.classList.add("is-selected");
  localStorage.setItem("paymentMethod", method);
  syncPaymentFields();
}

function syncPaymentFields() {
  const method = localStorage.getItem("paymentMethod") || selectedPaymentMethod;
  selectedPaymentMethod = method;
  const card = document.getElementById("cardPaymentFields");
  const mobile = document.getElementById("mobilePaymentFields");
  if (card) card.hidden = method !== "credit";
  if (mobile) mobile.hidden = method !== "mobile";
  document.querySelectorAll(".credit, .mobile").forEach((button) => {
    button.classList.toggle("is-selected", button.classList.contains(method));
  });
}

function confirmPurchase() {
  // Validate cart
  if (cart.length === 0) {
    alert("Please add tickets to your cart");
    return;
  }

  const name = document.getElementById("billingName")?.value.trim();
  const email = document.getElementById("billingEmail")?.value.trim();
  const phone = document.getElementById("billingPhone")?.value.trim();
  if (!name || !email || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Enter your name, a valid email address, and phone number.");
    return;
  }

  saveBillingDetails();
  const isFreeOrder = cart.every((item) => item.price === 0 && item.fee === 0);
  if (isFreeOrder) {
    processPayment();
    return;
  }

  if (selectedPaymentMethod === "credit") {
    const cardNo = document.getElementById("card-no")?.value || "";
    const expiry = document.getElementById("expiry")?.value || "";
    const cvv = document.getElementById("cvv")?.value || "";
    if (!validateCardNumber(cardNo)) {
      alert("Enter a valid demo card number (13–19 digits).");
      return;
    }
    if (!validateExpiry(expiry)) {
      alert("Enter a valid future expiry date (MM/YY).");
      return;
    }
    if (!validateCVV(cvv)) {
      alert("Enter a valid CVV (3–4 digits).");
      return;
    }
  } else {
    const provider = document.getElementById("mobileProvider")?.value;
    const mobileNumber = document.getElementById("mobileNumber")?.value.trim();
    if (!provider || !/^\+?[0-9\s()-]{7,20}$/.test(mobileNumber || "")) {
      alert("Choose a mobile money provider and enter a valid wallet number.");
      return;
    }
  }

  processPayment();
}

function validateCardNumber(cardNo) {
  const digits = cardNo.replace(/\D/g, "");
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function validateExpiry(expiry) {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(expiry);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const expiryDate = new Date(year, month, 1);
  return expiryDate > new Date(new Date().getFullYear(), new Date().getMonth(), 1);
}

function validateCVV(cvv) {
  return /^\d{3,4}$/.test(cvv);
}

function processPayment() {
  const orderId = `GW-${Date.now().toString(36).toUpperCase()}`;
  const totals = getCartTotals();
  const order = {
    id: orderId,
    createdAt: new Date().toISOString(),
    items: cart.map((item) => ({ ...item })),
    totals,
    paymentMethod: selectedPaymentMethod,
    customer: {
      name: document.getElementById("billingName")?.value.trim() || "Guest",
      email: document.getElementById("billingEmail")?.value.trim() || "",
      phone: document.getElementById("billingPhone")?.value.trim() || "",
    },
  };
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem("orders") || "[]");
    if (!Array.isArray(orders)) orders = [];
  } catch (error) {
    orders = [];
  }
  orders.unshift(order);
  localStorage.setItem("orders", JSON.stringify(orders));
  sessionStorage.setItem("lastOrderId", orderId);
  cart = [];
  saveCart();
  navigateTo("order-confirmation.html");
}

function initializeOrderConfirmationPage() {
  const receipt = document.getElementById("orderReceipt");
  if (!receipt) return;

  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem("orders") || "[]");
    if (!Array.isArray(orders)) orders = [];
  } catch (error) {
    orders = [];
  }
  const orderId = sessionStorage.getItem("lastOrderId");
  const order = orders.find((item) => item.id === orderId) || orders[0];
  if (!order) {
    receipt.innerHTML = "<p>No recent order was found.</p>";
    return;
  }

  receipt.innerHTML = `
    <div class="order-receipt-heading"><span>Order reference</span><strong>${escapeHTML(order.id)}</strong></div>
    ${order.items.map((item) => `<div class="order-receipt-line"><span>${escapeHTML(item.name)} × ${item.quantity}</span><strong>${formatMoney(item.price * item.quantity, item.currency)}</strong></div>`).join("")}
    <div class="order-receipt-total"><span>Total paid (simulated)</span><strong>${Object.entries(order.totals).map(([currency, value]) => formatMoney(value.total, currency)).join(" + ")}</strong></div>
    <p class="order-receipt-email">Confirmation for ${escapeHTML(order.customer.email)}</p>`;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  syncCartIndicators();
}

// ===== UPCOMING EVENTS PAGE =====
function initializeUpcomingEventsPage() {
  displayUpcomingEventsList();
}

function displayUpcomingEventsList(mode = "upcoming") {
  const container = document.getElementById("eventsListContainer");
  if (!container) return;

  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem("orders") || "[]");
    if (!Array.isArray(orders)) orders = [];
  } catch (error) {
    orders = [];
  }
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
  eventsData.slice(8).forEach((event) => {
    moreEvents.push({
      name: event.name,
      date: event.date,
      venue: event.location,
      time: event.time,
      price: event.price,
      icon: "fa-calendar-day",
      style: "created",
    });
  });

  const purchasedTickets = orders.flatMap((order) =>
    (order.items || []).map((item, index) => ({
      order,
      item,
      index,
      event: eventsData.find((entry) => entry.id === item.eventId),
    })),
  ).filter(({ event }) => {
    if (!event) return mode === "upcoming";
    const date = new Date(event.date);
    if (Number.isNaN(date.getTime())) return mode === "upcoming";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);
    return mode === "past" ? date < today : date >= today;
  });
  const ownedTicketsMarkup = purchasedTickets.length
    ? purchasedTickets.map(({ order, item, index, event }) => {
        const eventDate = event?.date || "Ticket purchased";
        const eventTime = event?.time || "See event details";
        const venue = event?.location || "Event location to be announced";
        const code = `${String(order.id).slice(-4)}-${index + 1}`.toUpperCase();
        return `
          <article class="owned-ticket">
            <div class="owned-ticket-cover">
              <span class="owned-ticket-status">Confirmed Ticket · x${item.quantity}</span>
              <span class="owned-ticket-watermark">GATAS WORLD</span>
              <h1>${escapeHTML(item.name)}</h1>
            </div>
            <div class="owned-ticket-details">
              <div class="owned-ticket-datetime"><div><span>EVENT DATE &amp; TIME</span><strong>${escapeHTML(eventDate)} • ${escapeHTML(eventTime)}</strong></div><i class="fa-regular fa-calendar"></i></div>
              <p class="owned-ticket-location"><i class="fa-solid fa-location-dot"></i> ${escapeHTML(venue)}</p>
              <div class="owned-ticket-divider"></div>
              <div class="ticket-qr-frame" role="img" aria-label="Demo ticket code"><div class="ticket-qr-art"><span class="ticket-qr-camera"><i class="fa-solid fa-camera"></i></span><span class="ticket-qr-block"></span><small>DEMO TICKET</small></div></div>
              <div class="owned-ticket-code"><strong>${escapeHTML(code)}</strong><span>Order ${escapeHTML(order.id)}</span></div>
              <div class="owned-ticket-divider"></div>
              <div class="owned-ticket-actions"><button class="owned-ticket-share" onclick="shareOrder('${escapeHTML(order.id)}')"><i class="fa-solid fa-share-nodes"></i> Share Ticket</button><button class="owned-ticket-download" aria-label="Download ticket" onclick="downloadTicket('${escapeHTML(order.id)}', ${index})"><i class="fa-solid fa-download"></i></button></div>
            </div>
          </article>`;
      }).join("")
    : `<div class="wallet-empty-state"><i class="fa-solid fa-ticket"></i><h2>No tickets yet</h2><p>Your purchased tickets will appear here after checkout.</p><a href="index.html">Explore events</a></div>`;

  container.innerHTML = `
    ${ownedTicketsMarkup}

    ${mode === "upcoming" ? `<section class="more-upcoming" aria-labelledby="more-upcoming-title">
      <h2 id="more-upcoming-title">More Upcoming</h2>
      <div class="more-upcoming-list">
        ${moreEvents
          .map(
            (event) => `
          <article class="more-upcoming-card">
            <button class="more-upcoming-art ${event.style}-art" aria-label="Add ${event.name} ticket" onclick="addToCartAndOpenCart('${event.name}', ${event.price})"><i class="fa-solid ${event.icon}"></i></button>
            <div class="more-upcoming-copy">
              <span>${event.date}</span>
              <h3>${event.name}</h3>
              <p>${event.venue} • ${event.time}</p>
            </div>
            <button class="more-upcoming-menu" aria-label="Add ${event.name} ticket to cart" onclick="addToCartAndOpenCart('${event.name}', ${event.price})"><i class="fa-solid fa-ellipsis-vertical"></i></button>
            <button class="more-upcoming-add" aria-label="Add ${event.name} ticket to cart" onclick="addToCartAndOpenCart('${event.name}', ${event.price})"><i class="fa-solid fa-qrcode"></i></button>
          </article>
        `,
          )
          .join("")}
      </div>
    </section>` : ""}
  `;
}

function showUpcomingEvents(event) {
  document.getElementById("upcomingTab")?.classList.add("is-active");
  document.getElementById("pastEventsTab")?.classList.remove("is-active");
  if (event) event.currentTarget?.classList.add("is-active");
  displayUpcomingEventsList("upcoming");
}

function showPastEvents(event) {
  document.getElementById("pastEventsTab")?.classList.add("is-active");
  document.getElementById("upcomingTab")?.classList.remove("is-active");
  if (event) event.currentTarget?.classList.add("is-active");
  displayUpcomingEventsList("past");
}

function downloadTicket(orderId, itemIndex = 0) {
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem("orders") || "[]");
  } catch (error) {
    return;
  }
  const order = orders.find((entry) => entry.id === orderId);
  const item = order?.items?.[itemIndex];
  if (!item) return;
  const event = eventsData.find((entry) => entry.id === item.eventId);
  const ticketDetails = [
    "Gatas World - Demo Ticket",
    item.name,
    `${item.quantity} ticket(s)`,
    event ? `${event.date} · ${event.time}` : "Event date to be announced",
    event?.location || "Event location to be announced",
    `Order reference: ${order.id}`,
  ].join("\n");
  const file = new Blob([ticketDetails], { type: "text/plain" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `gatas-world-ticket-${order.id}-${itemIndex + 1}.txt`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function shareOrder(orderId) {
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem("orders") || "[]");
  } catch (error) {
    return;
  }
  const order = orders.find((entry) => entry.id === orderId);
  if (!order) return;
  const text = `My Gatas World ticket: ${order.items.map((item) => `${item.name} × ${item.quantity}`).join(", ")} (Order ${order.id})`;
  if (navigator.share) {
    navigator.share({ title: "Gatas World Ticket", text, url: window.location.href });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => alert("Ticket details copied."));
  } else {
    alert(text);
  }
}

// ===== LIVE EVENTS PAGE =====
function initializeLiveEventsPage() {
  displayLiveEventsList("upcoming");
}

function showLiveEvents(mode, button) {
  const upcomingTab = document.getElementById("liveUpcomingTab");
  const pastTab = document.getElementById("livePastTab");
  upcomingTab?.classList.toggle("active", mode === "upcoming");
  pastTab?.classList.toggle("active", mode === "past");
  if (upcomingTab) upcomingTab.style.borderBottom = mode === "upcoming" ? "3px solid var(--primary-color)" : "none";
  if (pastTab) pastTab.style.borderBottom = mode === "past" ? "3px solid var(--primary-color)" : "none";
  button?.classList.add("active");
  displayLiveEventsList(mode);
}

function displayLiveEventsList(mode = "upcoming") {
  const container = document.getElementById("liveEventsContainer");
  if (!container) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const visibleEvents = eventsData.filter((event) => {
    const date = new Date(event.date);
    if (Number.isNaN(date.getTime())) return mode === "upcoming";
    date.setHours(0, 0, 0, 0);
    return mode === "past" ? date < today : date >= today;
  });

  if (!visibleEvents.length) {
    container.innerHTML = `<p class="past-events-empty">No ${mode === "past" ? "past" : "upcoming"} events right now.</p>`;
    return;
  }

  container.innerHTML = visibleEvents
    .map(
      (event) => `
    <div style="background-color: var(--card-bg); border-radius: 15px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
      <div style="height: 250px; background: ${event.image};"></div>
      <div style="padding: 25px;">
        <div style="display: flex; gap: 10px; margin-bottom: 15px;">
          <span class="event-badge" style="background-color: var(--accent-color);">${escapeHTML(event.status)}</span>
        </div>
        <h2 style="margin-bottom: 15px; color: var(--text-dark);">${escapeHTML(event.name)}</h2>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px;">
          <div>
            <label style="font-size: 12px; color: var(--text-gray); font-weight: 600;">Date</label>
            <p>${escapeHTML(event.date)}</p>
          </div>
          <div>
            <label style="font-size: 12px; color: var(--text-gray); font-weight: 600;">Time</label>
            <p>${escapeHTML(event.time)}</p>
          </div>
        </div>
        <p style="margin-bottom: 15px;"><i class="fas fa-map-marker-alt"></i> ${escapeHTML(event.location)}</p>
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
      name: (eventsData.find((event) => event.id === 7) || eventsData[0]).name,
      date: (eventsData.find((event) => event.id === 7) || eventsData[0]).date,
      status: "UPCOMING",
      soldPercent: 85,
      cover: "cover-live",
    },
    {
      event: eventsData.find((event) => event.id === 8) || eventsData[1],
      name: (eventsData.find((event) => event.id === 8) || eventsData[1]).name,
      date: (eventsData.find((event) => event.id === 8) || eventsData[1]).date,
      status: "UPCOMING",
      soldPercent: 32,
      cover: "cover-upcoming",
    },
    ...eventsData.slice(8).map((event) => ({
      event,
      name: event.name,
      date: event.date,
      status: "UPCOMING",
      soldPercent: 0,
      cover: "cover-upcoming",
    })),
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
          <button type="button" onclick="viewEventDetails(${event.id})"><i class="fa-solid fa-arrow-up-right-from-square"></i> View Details</button>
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
  const eventForm = document.getElementById("newEventForm");
  const titleField = document.getElementById("eventName");
  const previewTitle = document.getElementById("eventHeroTitle");
  if (eventForm) {
    eventForm.addEventListener("input", () => {
      saveEventDraft();
      if (titleField?.value.trim() && previewTitle) {
        previewTitle.textContent = titleField.value.trim();
      }
    });
  }
  document.getElementById("eventTierForm")?.addEventListener("input", saveEventDraft);
  document.getElementById("eventTierForm")?.addEventListener("change", saveEventDraft);

  const savedDraft = localStorage.getItem("eventDraft");
  if (!savedDraft) return;

  try {
    const draft = JSON.parse(savedDraft);
    const eventForm = document.getElementById("newEventForm");
    const form = document.getElementById("eventTierForm");

    if (eventForm && draft.event) {
      Object.entries(draft.event).forEach(([name, value]) => {
        const field = eventForm.elements.namedItem(name);
        if (field && value) field.value = value;
      });
      if (draft.event.eventName && previewTitle) {
        previewTitle.textContent = draft.event.eventName;
      }
    }

    if (form && draft.tier) {
      Object.entries(draft.tier).forEach(([name, value]) => {
        const field = form.elements.namedItem(name);
        if (field && value) field.value = value;
      });
    }
    if (draft.tiers) renderSavedEventTiers(draft.tiers);
    if (draft.heroImage) {
      const art = document.querySelector("#eventHeroPreview .event-hero-preview-art");
      if (art) art.style.backgroundImage = `linear-gradient(180deg, transparent 30%, rgba(8, 6, 6, 0.8) 100%), url("${draft.heroImage}")`;
    }
  } catch (error) {
    localStorage.removeItem("eventDraft");
  }
}

function initializeStandaloneCreateEventPage() {
  const form = document.getElementById("createEventForm");
  if (!form) return;

  try {
    const draft = JSON.parse(localStorage.getItem("eventDraft") || "{}");
    if (draft.event) {
      Object.entries(draft.event).forEach(([name, value]) => {
        const field = form.elements.namedItem(name);
        if (field && value) field.value = value;
      });
    }
  } catch (error) {
    localStorage.removeItem("eventDraft");
  }

  form.addEventListener("input", saveStandaloneEventDraft);
  form.addEventListener("change", saveStandaloneEventDraft);
}

function saveStandaloneEventDraft() {
  const form = document.getElementById("createEventForm");
  if (!form) return;

  let existingDraft = {};
  try {
    existingDraft = JSON.parse(localStorage.getItem("eventDraft") || "{}");
  } catch (error) {
    existingDraft = {};
  }
  const event = Object.fromEntries(new FormData(form).entries());
  localStorage.setItem("eventDraft", JSON.stringify({ ...existingDraft, event }));
}

function continueEventCreation(event) {
  event.preventDefault();
  const form = document.getElementById("createEventForm");
  if (!form || !form.reportValidity()) return;

  saveStandaloneEventDraft();
  navigateTo("ticket-tier-management.html");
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
    <button type="button" class="event-tier-delete" aria-label="Remove ticket tier" onclick="removeEventTier(this)">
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
  tier.dataset.tierName = name;
  tier.dataset.tierPrice = String(price);
  tier.dataset.tierQuantity = String(quantity);
  tier.dataset.tierPerks = perks || "Event access included.";
  tier.querySelector(".event-tier-meta > div:first-child strong").textContent =
    `₦${price.toLocaleString("en-NG")}`;
  tier.querySelector(".event-tier-meta > div:last-child strong").textContent =
    `${quantity} Tickets`;
  list.append(tier);
  saveEventDraft();
}

function removeEventTier(button) {
  button.closest(".event-tier-card")?.remove();
  saveEventDraft();
}

function getEventTiers() {
  return Array.from(document.querySelectorAll("#eventTierList .event-tier-card")).map((card) => ({
    name: card.dataset.tierName || card.querySelector("h3")?.textContent.trim() || "General Admission",
    price: Number(card.dataset.tierPrice) || 0,
    quantity: Number(card.dataset.tierQuantity) || 0,
    perks: card.dataset.tierPerks || card.querySelector("p")?.textContent.trim() || "",
  }));
}

function renderSavedEventTiers(tiers) {
  const list = document.getElementById("eventTierList");
  if (!list || !Array.isArray(tiers)) return;
  list.replaceChildren();
  tiers.forEach((tierData, index) => {
    const tier = document.createElement("article");
    tier.className = "event-tier-card";
    tier.dataset.tierName = tierData.name;
    tier.dataset.tierPrice = String(tierData.price);
    tier.dataset.tierQuantity = String(tierData.quantity);
    tier.dataset.tierPerks = tierData.perks || "";
    tier.innerHTML = `
      <div class="event-tier-badge"><i class="fa-solid fa-certificate"></i> ${index === 0 ? "EARLY BIRD" : "TICKET TIER"}</div>
      <button type="button" class="event-tier-delete" aria-label="Remove ticket tier"><i class="fa-solid fa-trash-can"></i></button>
      <h3></h3><p></p>
      <div class="event-tier-meta"><div><small>PRICE</small><strong></strong></div><div><small>AVAILABLE</small><strong></strong></div></div>`;
    tier.querySelector("h3").textContent = tierData.name;
    tier.querySelector("p").textContent = tierData.perks || "Event access included.";
    tier.querySelector(".event-tier-meta > div:first-child strong").textContent = `₦${Number(tierData.price).toLocaleString("en-NG")}`;
    tier.querySelector(".event-tier-meta > div:last-child strong").textContent = `${tierData.quantity} Tickets`;
    tier.querySelector(".event-tier-delete").addEventListener("click", (event) => removeEventTier(event.currentTarget));
    list.append(tier);
  });
}

function previewEventImage(event, previewId) {
  const file = event.target.files?.[0];
  const preview = document.getElementById(previewId);
  if (!file || !preview) return;

  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 1200 / image.width, 700 / image.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      const compressedImage = canvas.toDataURL("image/jpeg", 0.82);
      const art = preview.querySelector(".event-hero-preview-art");
      if (art) art.style.backgroundImage = `linear-gradient(180deg, transparent 30%, rgba(8, 6, 6, 0.8) 100%), url("${compressedImage}")`;
      try {
        const draft = JSON.parse(localStorage.getItem("eventDraft") || "{}");
        localStorage.setItem("eventDraft", JSON.stringify({ ...draft, heroImage: compressedImage }));
      } catch (error) {
        alert("The image could not be saved to this browser draft.");
      }
    };
    image.src = reader.result;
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

  if (step === 1) {
    document.getElementById("new-event-details-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (step === 2) {
    document.getElementById("tier-management-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (step === 3) {
    document.getElementById("event-media-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (step === 4) {
    document.getElementById("event-review-title")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function saveEventDraft(event) {
  if (event) event.preventDefault();
  const tierForm = document.getElementById("eventTierForm");
  const eventForm = document.getElementById("newEventForm");
  if (!tierForm || !eventForm) return;

  const tier = Object.fromEntries(new FormData(tierForm).entries());
  const eventDetails = Object.fromEntries(new FormData(eventForm).entries());
  let existingDraft = {};
  try {
    existingDraft = JSON.parse(localStorage.getItem("eventDraft") || "{}");
  } catch (error) {
    existingDraft = {};
  }
  localStorage.setItem(
    "eventDraft",
    JSON.stringify({ ...existingDraft, tier, tiers: getEventTiers(), event: eventDetails }),
  );
}

function continueToEventReview() {
  const eventForm = document.getElementById("newEventForm");
  const tierForm = document.getElementById("eventTierForm");
  if (!eventForm || !eventForm.reportValidity()) {
    document.getElementById("new-event-details-title")?.scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (!tierForm?.reportValidity() || !getEventTiers().length) {
    document.getElementById("tier-management-title")?.scrollIntoView({ behavior: "smooth" });
    return;
  }

  saveEventDraft();
  const eventDetails = Object.fromEntries(new FormData(eventForm).entries());
  const tierDetails = tierForm
    ? Object.fromEntries(new FormData(tierForm).entries())
    : {};
  const summary = document.getElementById("eventReviewSummary");
  if (summary) {
    summary.textContent = `${eventDetails.eventName} · ${eventDetails.eventDate} at ${eventDetails.eventTime} · ${eventDetails.eventLocation} · Ticket tiers: ${getEventTiers().map((tier) => `${tier.name} (₦${tier.price.toLocaleString("en-NG")})`).join(", ")}`;
  }
  const review = document.getElementById("eventReviewPanel");
  if (review) review.hidden = false;
  const button = document.getElementById("createEventContinueButton");
  if (button) {
    button.innerHTML = 'Publish Event <i class="fa-solid fa-arrow-right"></i>';
    button.onclick = publishCreatedEvent;
  }
  setCreateEventStep(4);
}

function publishCreatedEvent() {
  const eventForm = document.getElementById("newEventForm");
  const tierForm = document.getElementById("eventTierForm");
  if (!eventForm || !tierForm) return;
  if (!eventForm.reportValidity() || !tierForm.reportValidity()) return;

  saveEventDraft();
  const details = Object.fromEntries(new FormData(eventForm).entries());
  const tiers = getEventTiers();
  if (!tiers.length) {
    alert("Add at least one ticket tier before publishing.");
    return;
  }
  let savedEvents = [];
  try {
    savedEvents = JSON.parse(localStorage.getItem("createdEvents") || "[]");
    if (!Array.isArray(savedEvents)) savedEvents = [];
  } catch (error) {
    savedEvents = [];
  }
  const newEvent = {
    id: Date.now(),
    name: details.eventName.trim().replace(/[^a-zA-Z0-9 &.,:()\-]/g, ""),
    category: details.eventCategory,
    date: new Date(`${details.eventDate}T00:00:00`).toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }),
    time: details.eventTime,
    location: details.eventLocation.trim(),
    price: tiers[0].price,
    currency: "NGN",
    image: (() => {
      try {
        return JSON.parse(localStorage.getItem("eventDraft") || "{}").heroImage || "linear-gradient(135deg, #25172f 0%, #ba421a 100%)";
      } catch (error) {
        return "linear-gradient(135deg, #25172f 0%, #ba421a 100%)";
      }
    })(),
    status: "UPCOMING",
    description: details.eventDescription.trim(),
    artists: ["Featured Artists"],
    ticketsSold: 0,
    capacity: tiers.reduce((total, tier) => total + tier.quantity, 0),
    ticketTiers: tiers,
  };

  savedEvents.push(newEvent);
  localStorage.setItem("createdEvents", JSON.stringify(savedEvents));
  eventsData.push(newEvent);
  localStorage.removeItem("eventDraft");
  alert("Your event has been published!");
  navigateTo("index.html");
}

function showCreateEventHelp() {
  alert("Add ticket tiers, event images, then continue to review your event draft.");
}

// ===== UTILITY FUNCTIONS =====
function navigateTo(page) {
  window.location.href = page;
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

  initializeTooltips();
});

function initializeTooltips() {
  const tooltips = document.querySelectorAll("[data-tooltip]");
  tooltips.forEach((el) => {
    el.setAttribute("title", el.dataset.tooltip);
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
