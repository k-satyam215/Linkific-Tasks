/* ==========================================================================
   Kadam Coffee Roasters — script.js
   Day 3 practice: variables, data types, operators, loops, functions,
   arrays, objects, and DOM manipulation — all used to make the landing
   page from Day 2 interactive.
   ========================================================================== */

// ---------- 1. VARIABLES & DATA TYPES ----------
// let  -> value can change (block-scoped)
// const -> value cannot be reassigned (block-scoped)
// var   -> old-style, function-scoped, avoided in modern code

const bagItems = [];              // array (reference type) — holds objects
let bagOpen = false;               // boolean — tracks whether the bag panel is open
const TAX_RATE = 0.05;             // number (constant) — 5% tax, never changes
let lastScrollY = 0;               // number — used for header shadow on scroll

// ---------- 2. OBJECTS ----------
// Each menu item added to the bag is stored as an object: { name, price, qty }

function createBagItem(name, price) {
  return { name: name, price: price, qty: 1 }; // object literal
}

// ---------- 3. FUNCTIONS ----------

// Adds an item to the bag array, or increases qty if it already exists
function addToBag(name, price) {
  // .find() — array method, returns the first match or undefined
  const existing = bagItems.find(function (item) {
    return item.name === name;
  });

  if (existing) {
    existing.qty += 1; // operator: += (compound assignment)
  } else {
    bagItems.push(createBagItem(name, price)); // array method: push
  }

  renderBag();
  pulseBagCount();
}

// Calculates the total price using a loop
function calculateTotal() {
  let total = 0;
  // for...of loop — iterates over array values directly
  for (const item of bagItems) {
    total += item.price * item.qty; // operator: * and +=
  }
  const totalWithTax = total + total * TAX_RATE;
  return Math.round(totalWithTax); // built-in function, rounds to nearest rupee
}

// Counts total number of items (not unique items) using reduce
function calculateItemCount() {
  return bagItems.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
}

// ---------- 4. DOM MANIPULATION ----------

const bagCountEl = document.getElementById("bagCount");
const bagPanel = document.getElementById("bagPanel");
const bagOverlay = document.getElementById("bagOverlay");
const bagItemsEl = document.getElementById("bagItems");
const bagTotalEl = document.getElementById("bagTotal");
const bagBtn = document.getElementById("bagBtn");
const bagClose = document.getElementById("bagClose");

// Re-renders the bag list every time it changes
function renderBag() {
  bagCountEl.textContent = calculateItemCount(); // update badge

  if (bagItems.length === 0) {
    bagItemsEl.innerHTML = '<li class="bag-empty">Your bag is empty.</li>';
    bagTotalEl.textContent = "₹0";
    return;
  }

  // Build HTML using a loop + array.map(), then inject it into the DOM
  const rows = bagItems
    .map(function (item) {
      return (
        '<li class="bag-item">' +
        '<span class="bag-item-name">' + item.name + " × " + item.qty + "</span>" +
        '<span class="bag-item-price">₹' + (item.price * item.qty) + "</span>" +
        "</li>"
      );
    })
    .join("");

  bagItemsEl.innerHTML = rows;
  bagTotalEl.textContent = "₹" + calculateTotal();
}

// Small visual "pulse" when an item is added — pure DOM class toggling
function pulseBagCount() {
  bagCountEl.classList.add("pulse");
  setTimeout(function () {
    bagCountEl.classList.remove("pulse");
  }, 300);
}

function openBag() {
  bagOpen = true;
  bagPanel.classList.add("open");
  bagOverlay.classList.add("open");
  bagPanel.setAttribute("aria-hidden", "false");
}

function closeBag() {
  bagOpen = false;
  bagPanel.classList.remove("open");
  bagOverlay.classList.remove("open");
  bagPanel.setAttribute("aria-hidden", "true");
}

// ---------- 5. EVENT HANDLING ----------

bagBtn.addEventListener("click", openBag);
bagClose.addEventListener("click", closeBag);
bagOverlay.addEventListener("click", closeBag);

// querySelectorAll returns a NodeList — looped with forEach
const addButtons = document.querySelectorAll(".add-to-bag");
addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // .closest() walks up the DOM tree to find the parent <article>
    const card = button.closest(".menu-card");
    const name = card.dataset.name;              // reading a data-* attribute
    const price = Number(card.dataset.price);     // type conversion: string -> number
    addToBag(name, price);
  });
});

// ---------- 6. HAMBURGER MENU (mobile nav toggle) ----------

const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("open"); // toggle returns true/false
  navToggle.classList.toggle("active");
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false"); // ternary operator
});

// Close mobile nav automatically after clicking a link
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("open");
    navToggle.classList.remove("active");
  });
});

// ---------- 7. ACTIVE NAV LINK ON SCROLL (IntersectionObserver) ----------

const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      const link = document.querySelector('.nav-link[href="#' + entry.target.id + '"]');
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(function (l) { l.classList.remove("active"); });
        link.classList.add("active");
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" } // triggers when section is near vertical center
);

sections.forEach(function (section) {
  observer.observe(section);
});

// ---------- 8. HEADER SHADOW + BACK-TO-TOP ON SCROLL ----------

const siteHeader = document.querySelector(".site-header");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
  const currentY = window.scrollY;

  // conditional (if/else) — add shadow only after scrolling down a bit
  if (currentY > 10) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }

  // show back-to-top button after scrolling past the hero
  if (currentY > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }

  lastScrollY = currentY;
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- 9. INITIAL RENDER ----------
renderBag();
