/* =====================================================
   JOVÉN — script.js
   Edit PRODUCTS and TESTIMONIALS below to update content.
   Edit WHATSAPP_NUMBER to your real Nigerian WhatsApp number.
===================================================== */

/* ---------- 1. CONFIG ---------- */

// Replace with your real WhatsApp number in international format, no + or spaces.
const WHATSAPP_NUMBER = "2348103373785";

// Easy-to-edit product catalog. JOVÉN resells real watch brands, so `name`
// should be the actual brand + model. `featured: true` also shows the item
// in the "Featured Timepieces" section near the top of the page.
// `accent` controls the color of the placeholder watch illustration —
// swap `image` in each card's markup later for a real product photo.
// `category` should match one of the Collection buckets: Classic, Luxury, Everyday.
const PRODUCTS = [
  {
    id: "hublot-big-bang",
    name: "Hublot Big Bang",
    category: "Luxury",
    price: 1850000,
    desc: "A bold, statement chronograph with fusion-material styling for serious collectors.",
    accent: "#0B0A08",
    face: "#C9C2B4",
    featured: true
  },
  {
    id: "gshock-ga2100",
    name: "Casio G-Shock GA-2100",
    category: "Everyday",
    price: 45000,
    desc: "The 'CasiOak' — rugged, lightweight and built for daily wear and impact resistance.",
    accent: "#1D1B18",
    face: "#2A2723",
    featured: true
  },
  {
    id: "fossil-grant",
    name: "Fossil Grant Chronograph",
    category: "Classic",
    price: 120000,
    desc: "A classic leather-strap chronograph with a warm, vintage-inspired dial.",
    accent: "#6E5A3E",
    face: "#F6F2E8",
    featured: true
  },
  {
    id: "rolex-oyster",
    name: "Rolex Oyster Perpetual",
    category: "Luxury",
    price: 2200000,
    desc: "A timeless icon with clean lines and understated everyday luxury.",
    accent: "#8B857A",
    face: "#F6F2E8",
    featured: false
  },
  {
    id: "tag-carrera",
    name: "TAG Heuer Carrera",
    category: "Luxury",
    price: 950000,
    desc: "A racing-inspired chronograph balancing precision engineering with sharp style.",
    accent: "#1D1B18",
    face: "#E7D9B4",
    featured: false
  },
  {
    id: "casio-edifice",
    name: "Casio Edifice EQB",
    category: "Classic",
    price: 85000,
    desc: "Sleek stainless steel styling with smartphone link and solar power.",
    accent: "#2A2723",
    face: "#C9C2B4",
    featured: false
  }
];

// Replace these with real customer reviews.
const TESTIMONIALS = [
  {
    name: "Ada",
    quote: "My G-Shock arrived exactly as described. Ordering through WhatsApp was fast and easy — got it in two days."
  },
  {
    name: "Tunde",
    quote: "Clean packaging, great communication, and the Hublot feels 100% authentic. Already eyeing my next piece."
  },
  {
    name: "Chiamaka",
    quote: "I get compliments on my TAG Heuer every time I wear it. Exactly the everyday-luxury look I wanted."
  }
];

const NAIRA = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0
});

/* ---------- 2. WATCH ICON (placeholder product illustration) ---------- */

function watchIconSVG(accent, face){
  return `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="50" y="4" width="20" height="22" rx="4" fill="${accent}"/>
    <rect x="50" y="94" width="20" height="22" rx="4" fill="${accent}"/>
    <circle cx="60" cy="60" r="48" fill="${accent}"/>
    <circle cx="60" cy="60" r="40" fill="${face}"/>
    <g stroke="${accent}" stroke-width="1.6" opacity="0.55">
      <line x1="60" y1="24" x2="60" y2="30"/>
      <line x1="60" y1="90" x2="60" y2="96"/>
      <line x1="24" y1="60" x2="30" y2="60"/>
      <line x1="90" y1="60" x2="96" y2="60"/>
    </g>
    <line x1="60" y1="60" x2="60" y2="38" stroke="${accent}" stroke-width="3.4" stroke-linecap="round"/>
    <line x1="60" y1="60" x2="76" y2="60" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="3" fill="${accent}"/>
  </svg>`;
}

/* ---------- 3. RENDER PRODUCTS ---------- */

function productCardHTML(product){
  return `
    <article class="product-card reveal" data-id="${product.id}">
      <div class="product-card__media">${watchIconSVG(product.accent, product.face)}</div>
      <div class="product-card__body">
        <p class="product-card__cat">${product.category}</p>
        <h3 class="product-card__name">${product.name}</h3>
        <p class="product-card__desc">${product.desc}</p>
        <div class="product-card__foot">
          <span class="product-card__price">${NAIRA.format(product.price)}</span>
          <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </article>`;
}

function renderProducts(){
  const featuredGrid = document.getElementById("featuredGrid");
  const productsGrid = document.getElementById("productsGrid");

  featuredGrid.innerHTML = PRODUCTS.filter(p => p.featured).map(productCardHTML).join("");
  productsGrid.innerHTML = PRODUCTS.map(productCardHTML).join("");
}

function renderTestimonials(){
  const grid = document.getElementById("testimonialGrid");
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card reveal">
      <div class="testimonial-card__stars">★★★★★</div>
      <p class="testimonial-card__quote">"${t.quote}"</p>
      <p class="testimonial-card__name">${t.name}</p>
    </div>
  `).join("");
}

/* ---------- 4. CART ---------- */

let cart = []; // { id, name, price, qty }

function findProduct(id){
  return PRODUCTS.find(p => p.id === id);
}

function addToCart(id){
  const product = findProduct(id);
  if(!product) return;

  const existing = cart.find(item => item.id === id);
  if(existing){
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1, accent: product.accent, face: product.face });
  }
  renderCart();
  flashAddedState(id);
  openCart();
}

function removeFromCart(id){
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function cartTotal(){
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function cartCount(){
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCart(){
  const list = document.getElementById("cartItems");
  const emptyMsg = document.getElementById("cartEmpty");
  const totalEl = document.getElementById("cartTotal");
  const countEl = document.getElementById("cartCount");
  const whatsappBtn = document.getElementById("whatsappOrder");

  countEl.textContent = cartCount();
  totalEl.textContent = NAIRA.format(cartTotal());

  if(cart.length === 0){
    emptyMsg.style.display = "block";
    list.innerHTML = "";
    whatsappBtn.disabled = true;
    return;
  }

  emptyMsg.style.display = "none";
  whatsappBtn.disabled = false;

  list.innerHTML = cart.map(item => `
    <li class="cart-item">
      <div class="cart-item__thumb">${watchIconSVG(item.accent, item.face)}</div>
      <div>
        <p class="cart-item__name">${item.name}${item.qty > 1 ? ` × ${item.qty}` : ""}</p>
        <p class="cart-item__price">${NAIRA.format(item.price * item.qty)}</p>
      </div>
      <button class="cart-item__remove" data-id="${item.id}">Remove</button>
    </li>
  `).join("");
}

function flashAddedState(id){
  const btns = document.querySelectorAll(`.add-to-cart[data-id="${id}"]`);
  btns.forEach(btn => {
    const original = btn.textContent;
    btn.textContent = "Added ✓";
    btn.classList.add("is-added");
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("is-added");
    }, 1400);
  });
}

/* ---------- 5. CART DRAWER OPEN/CLOSE ---------- */

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");

function openCart(){
  cartDrawer.classList.add("is-open");
  cartOverlay.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart(){
  cartDrawer.classList.remove("is-open");
  cartOverlay.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

/* ---------- 6. WHATSAPP ORDER ---------- */

function buildWhatsAppMessage(){
  const lines = [
    "Hi JOVÉN! I'd like to place an order:",
    "",
    ...cart.map(item => `• ${item.name}${item.qty > 1 ? ` (x${item.qty})` : ""} — ${NAIRA.format(item.price * item.qty)}`),
    "",
    `Total: ${NAIRA.format(cartTotal())}`,
    "",
    "Please let me know how to proceed with delivery and payment. Thank you!"
  ];
  return lines.join("\n");
}

document.getElementById("whatsappOrder").addEventListener("click", () => {
  if(cart.length === 0) return;
  const message = encodeURIComponent(buildWhatsAppMessage());
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  window.open(url, "_blank", "noopener");
});

/* ---------- 7. DELEGATED CLICK HANDLERS (add / remove) ---------- */

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest(".add-to-cart");
  if(addBtn){
    addToCart(addBtn.dataset.id);
    return;
  }
  const removeBtn = e.target.closest(".cart-item__remove");
  if(removeBtn){
    removeFromCart(removeBtn.dataset.id);
    return;
  }
  const scrollBtn = e.target.closest(".js-scroll-to");
  if(scrollBtn){
    const target = document.querySelector(scrollBtn.dataset.target);
    if(target) target.scrollIntoView({ behavior: "smooth" });
  }
});

/* ---------- 8. NAVIGATION: mobile menu ---------- */

const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

hamburger.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("is-open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

/* ---------- 9. CONTACT FORM VALIDATION ---------- */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("cf-name");
  const email = document.getElementById("cf-email");
  const message = document.getElementById("cf-message");
  const errName = document.getElementById("err-name");
  const errEmail = document.getElementById("err-email");
  const errMessage = document.getElementById("err-message");
  const success = document.getElementById("formSuccess");

  let valid = true;
  [name, email, message].forEach(f => f.classList.remove("is-error"));
  [errName, errEmail, errMessage].forEach(f => f.textContent = "");
  success.classList.remove("is-visible");

  if(name.value.trim().length < 2){
    errName.textContent = "Please enter your name.";
    name.classList.add("is-error");
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailPattern.test(email.value.trim())){
    errEmail.textContent = "Please enter a valid email address.";
    email.classList.add("is-error");
    valid = false;
  }

  if(message.value.trim().length < 10){
    errMessage.textContent = "Message should be at least 10 characters.";
    message.classList.add("is-error");
    valid = false;
  }

  if(!valid) return;

  success.classList.add("is-visible");
  contactForm.reset();
});

/* ---------- 10. NEWSLETTER ---------- */

const newsletterForm = document.getElementById("newsletterForm");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const successMsg = document.getElementById("newsletterSuccess");
  successMsg.classList.add("is-visible");
  newsletterForm.reset();
});

/* ---------- 11. LIVE HERO WATCH ---------- */

function buildWatchMarkers(){
  const group = document.getElementById("watchMarkers");
  if(!group) return;
  const cx = 210, cy = 210, rOuter = 132, rInner = 118;
  let markup = "";
  for(let i = 0; i < 12; i++){
    const angle = (Math.PI / 6) * i;
    const x1 = cx + rOuter * Math.sin(angle);
    const y1 = cy - rOuter * Math.cos(angle);
    const x2 = cx + rInner * Math.sin(angle);
    const y2 = cy - rInner * Math.cos(angle);
    markup += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" />`;
  }
  group.innerHTML = markup;
}

function tickHeroWatch(){
  const now = new Date();
  const hours = now.getHours() % 12;
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const hourDeg = (hours + minutes / 60) * 30;
  const minuteDeg = (minutes + seconds / 60) * 6;
  const secondDeg = seconds * 6;

  const hourHand = document.getElementById("hourHand");
  const minuteHand = document.getElementById("minuteHand");
  const secondHand = document.getElementById("secondHand");

  if(hourHand) hourHand.style.transform = `rotate(${hourDeg}deg)`;
  if(minuteHand) minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
  if(secondHand) secondHand.style.transform = `rotate(${secondDeg}deg)`;
}

/* ---------- 12. SCROLL REVEAL ---------- */

function initScrollReveal(){
  const targets = document.querySelectorAll(".reveal");
  if(!("IntersectionObserver" in window)){
    targets.forEach(t => t.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(t => observer.observe(t));
}

/* ---------- 13. INIT ---------- */

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderTestimonials();
  renderCart();
  buildWatchMarkers();
  tickHeroWatch();
  setInterval(tickHeroWatch, 1000);
  initScrollReveal();

  // Mark static sections/cards for reveal animation too
  document.querySelectorAll(".collection-card, .feature-card, .value").forEach(el => {
    el.classList.add("reveal");
  });
  initScrollReveal();
});