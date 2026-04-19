/* =========================================
   SHYAM SWEETS — script.js
   Pure Vanilla JS. No dependencies.
   Works on XAMPP (file://) AND GitHub Pages.
   ========================================= */

"use strict";

// ══ MENU DATA ═════════════════════════════════
const MENU = [
  { id:1,  name:"Kaju Katli",      emoji:"💎", price:800,  unit:"kg",    desc:"Smooth cashew fudge with silver vark",            cat:"dry",     tag:"Bestseller" },
  { id:2,  name:"Gulab Jamun",     emoji:"🟤", price:300,  unit:"kg",    desc:"Soft milk dumplings soaked in rose-cardamom syrup",cat:"fried"  },
  { id:3,  name:"Rasgulla",        emoji:"⚪", price:280,  unit:"kg",    desc:"Spongy chhena balls in light sugar syrup",         cat:"milk",    tag:"Odisha Origin" },
  { id:4,  name:"Besan Ladoo",     emoji:"🟡", price:350,  unit:"kg",    desc:"Roasted gram flour balls with ghee & cardamom",    cat:"dry",     tag:"Bestseller" },
  { id:5,  name:"Milk Barfi",      emoji:"🤍", price:400,  unit:"kg",    desc:"Rich condensed milk fudge with cardamom",          cat:"milk"   },
  { id:6,  name:"Peda",            emoji:"🫶", price:450,  unit:"kg",    desc:"Soft khoya discs flavoured with saffron & pista",  cat:"milk"   },
  { id:7,  name:"Chhena Poda",     emoji:"🍮", price:250,  unit:"piece", desc:"Odisha's iconic baked cottage cheese dessert",     cat:"special", tag:"Local Favourite" },
  { id:8,  name:"Jalebi",          emoji:"🌀", price:200,  unit:"kg",    desc:"Crispy spirals soaked in warm saffron syrup",      cat:"fried"  },
  { id:9,  name:"Halwa",           emoji:"🟠", price:320,  unit:"kg",    desc:"Slow-cooked semolina halwa with dry fruits",       cat:"milk"   },
  { id:10, name:"Motichoor Ladoo", emoji:"🔶", price:380,  unit:"kg",    desc:"Fine-grain boondi ladoo with saffron & cardamom",  cat:"fried",   tag:"Festival Special" },
  { id:11, name:"Pista Barfi",     emoji:"💚", price:550,  unit:"kg",    desc:"Layered pistachio barfi with a rose centre",       cat:"dry"    },
  { id:12, name:"Rasmalai",        emoji:"🥛", price:420,  unit:"kg",    desc:"Chhena patties in chilled saffron-flavoured milk",  cat:"milk",    tag:"Premium" },
  { id:13, name:"Chhena Gaja",     emoji:"🔷", price:180,  unit:"piece", desc:"Traditional cottage cheese sweet in sugar syrup",  cat:"special", tag:"Local Favourite" },
  { id:14, name:"Kheer Sagar",     emoji:"🌙", price:300,  unit:"kg",    desc:"Mini rasgulla pieces floating in thickened milk",   cat:"special" },
  { id:15, name:"Chikki",          emoji:"🟫", price:180,  unit:"250g",  desc:"Crunchy peanut & jaggery brittle",                 cat:"dry"    },
  { id:16, name:"Balushahi",       emoji:"🍩", price:260,  unit:"kg",    desc:"Flaky, layered pastry dipped in sugar glaze",      cat:"fried"  },
];

// ══ CART STATE ════════════════════════════════
let cart = []; // [{ id, name, emoji, price, unit, qty }]

function cartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function cartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

// ══ CART UI ═══════════════════════════════════
function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (badge) badge.textContent = cartCount();
}

function renderCartDrawer() {
  const body  = document.getElementById("cartBody");
  const foot  = document.getElementById("cartFoot");
  const total = document.getElementById("cartTotalAmt");

  if (!body) return;
  body.innerHTML = "";

  if (cart.length === 0) {
    body.innerHTML = `<div class="cart-empty-msg"><p>🍬</p><p>Your cart is empty.<br/>Add items from the menu!</p></div>`;
    if (foot) foot.style.display = "none";
    return;
  }

  cart.forEach(item => {
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <div class="ci-emoji">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">₹${item.price}/${item.unit} × ${item.qty} = ₹${item.price * item.qty}</div>
      </div>
      <div class="ci-controls">
        <button class="ci-btn" data-id="${item.id}" data-action="dec">−</button>
        <span class="ci-qty">${item.qty}</span>
        <button class="ci-btn" data-id="${item.id}" data-action="inc">+</button>
      </div>`;
    body.appendChild(el);
  });

  if (foot)  foot.style.display = "flex";
  if (total) total.textContent  = `₹${cartTotal()}`;

  // Bind qty buttons
  body.querySelectorAll(".ci-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id     = Number(btn.dataset.id);
      const action = btn.dataset.action;
      const idx    = cart.findIndex(i => i.id === id);
      if (idx === -1) return;
      if (action === "inc") cart[idx].qty++;
      else { cart[idx].qty--; if (cart[idx].qty <= 0) cart.splice(idx, 1); }
      renderCartDrawer();
      renderOrderSummary();
      updateCartBadge();
    });
  });
}

function openCart() {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("cartOverlay")?.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("cartOverlay")?.classList.remove("open");
  document.body.style.overflow = "";
}

// ══ ORDER SUMMARY ═════════════════════════════
function renderOrderSummary() {
  const list  = document.getElementById("summaryList");
  const row   = document.getElementById("summaryTotalRow");
  const total = document.getElementById("summaryTotalAmt");
  if (!list) return;

  list.innerHTML = "";
  if (cart.length === 0) {
    list.innerHTML = `<p class="empty-msg">No items yet — <a href="#menu">browse the menu!</a></p>`;
    if (row) row.style.display = "none";
    return;
  }
  cart.forEach(item => {
    const d = document.createElement("div");
    d.className = "summary-item";
    d.innerHTML = `<span>${item.emoji} ${item.name} × ${item.qty}${item.unit}</span><span>₹${item.price * item.qty}</span>`;
    list.appendChild(d);
  });
  if (row) row.style.display = "flex";
  if (total) total.textContent = `₹${cartTotal()}`;
}

// ══ ADD TO CART ════════════════════════════════
function addToCart(id) {
  const item = MENU.find(m => m.id === id);
  if (!item) return;
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty++;
  else cart.push({ id: item.id, name: item.name, emoji: item.emoji, price: item.price, unit: item.unit, qty: 1 });

  updateCartBadge();
  renderCartDrawer();
  renderOrderSummary();

  // Flash button
  const btn = document.querySelector(`.add-cart-btn[data-id="${id}"]`);
  if (btn) {
    btn.textContent = "✔ Added!";
    btn.classList.add("added");
    setTimeout(() => { btn.textContent = "+ Add"; btn.classList.remove("added"); }, 1200);
  }

  showToast(`${item.emoji} ${item.name} added to cart!`);
}

// ══ RENDER MENU ════════════════════════════════
function renderMenu(filter = "all") {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const items = filter === "all" ? MENU : MENU.filter(i => i.cat === filter);
  items.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "menu-card reveal";
    card.style.transitionDelay = `${Math.min(idx * 50, 400)}ms`;
    card.innerHTML = `
      <div class="mc-emoji">${item.emoji}</div>
      ${item.tag ? `<span class="mc-tag">${item.tag}</span>` : ""}
      <div class="mc-name">${item.name}</div>
      <div class="mc-desc">${item.desc}</div>
      <div class="mc-footer">
        <span class="mc-price">₹${item.price}/${item.unit}</span>
        <button class="add-cart-btn" data-id="${item.id}">+ Add</button>
      </div>`;
    grid.appendChild(card);
  });

  // Bind add buttons
  grid.querySelectorAll(".add-cart-btn").forEach(btn => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
  });

  observeReveal();
}

// ══ FILTER TABS ════════════════════════════════
function initFilters() {
  document.querySelectorAll(".ftab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".ftab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderMenu(btn.dataset.filter);
    });
  });
}

// ══ NAVBAR ════════════════════════════════════
function initNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ══ HAMBURGER ══════════════════════════════════
function initHamburger() {
  const ham   = document.getElementById("hamburger");
  const links = document.getElementById("navLinks");
  if (!ham || !links) return;

  ham.addEventListener("click", () => {
    links.classList.toggle("open");
    ham.classList.toggle("open");
  });
  links.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => { links.classList.remove("open"); ham.classList.remove("open"); });
  });
}

// ══ ACTIVE NAV LINK ════════════════════════════
function initActiveNav() {
  if (!("IntersectionObserver" in window)) return;
  const sections = document.querySelectorAll("section[id]");
  const links    = document.querySelectorAll(".nav-link");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove("active"));
        document.querySelector(`.nav-link[href="#${e.target.id}"]`)?.classList.add("active");
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => obs.observe(s));
}

// ══ SCROLL REVEAL ══════════════════════════════
function observeReveal() {
  const els = document.querySelectorAll(".reveal:not(.visible)");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("visible")); return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ══ COUNTER ANIMATION ══════════════════════════
function initCounters() {
  if (!("IntersectionObserver" in window)) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = Number(el.dataset.target);
      const dur    = 1400;
      const start  = performance.now();
      const tick   = now => {
        const progress = Math.min((now - start) / dur, 1);
        const ease     = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(ease * target);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".snum[data-target]").forEach(el => obs.observe(el));
}

// ══ SMOOTH SCROLL (offset for sticky nav) ══════
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

// ══ ORDER FORM ═════════════════════════════════
function initOrderForm() {
  // Set min date = today
  const dateEl = document.getElementById("oDate");
  if (dateEl) {
    const now = new Date();
    dateEl.min = now.toISOString().split("T")[0];
  }

  // Proceed button in cart → close cart + scroll to order
  document.getElementById("proceedBtn")?.addEventListener("click", () => closeCart());

  const form    = document.getElementById("orderForm");
  const success = document.getElementById("orderSuccess");
  const again   = document.getElementById("orderAgain");

  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name  = document.getElementById("oName").value.trim();
    const phone = document.getElementById("oPhone").value.trim();
    const date  = document.getElementById("oDate").value;

    if (!name)  return showToast("Please enter your name.", "err");
    if (!/^\d{10}$/.test(phone)) return showToast("Enter a valid 10-digit phone number.", "err");
    if (!date)  return showToast("Please select a pickup date.", "err");
    if (cart.length === 0) return showToast("Your cart is empty! Add items from the menu first.", "err");

    // Build success message
    const itemList = cart.map(i => `${i.emoji} ${i.name} × ${i.qty}`).join(", ");
    document.getElementById("successMsg").innerHTML =
      `Thank you, <strong>${name}</strong>! We'll call <strong>${phone}</strong> to confirm.<br/><br/>Order: ${itemList}.<br/>Pickup: ${date}.`;

    form.style.display    = "none";
    success.style.display = "flex";

    // Clear cart
    cart = [];
    updateCartBadge();
    renderCartDrawer();
    renderOrderSummary();
    showToast("🎉 Order placed successfully!");
  });

  again?.addEventListener("click", () => {
    form.style.display    = "";
    success.style.display = "none";
    form.reset();
    if (dateEl) dateEl.min = new Date().toISOString().split("T")[0];
  });
}

// ══ TOAST ══════════════════════════════════════
function showToast(msg, type = "ok") {
  document.querySelector(".ss-toast")?.remove();
  const t = document.createElement("div");
  t.className = "ss-toast";
  t.textContent = msg;
  Object.assign(t.style, {
    position:"fixed", bottom:"28px", right:"28px", zIndex:"9999",
    background: type === "err" ? "#c0392b" : "#2ecc71",
    color:"#fff", padding:"13px 22px", borderRadius:"12px",
    fontSize:".86rem", fontFamily:"'Poppins',sans-serif", fontWeight:"500",
    boxShadow:"0 8px 28px rgba(0,0,0,.18)",
    animation:"ssToastIn .35s ease", maxWidth:"320px"
  });
  if (!document.getElementById("ss-toast-style")) {
    const s = document.createElement("style");
    s.id = "ss-toast-style";
    s.textContent = "@keyframes ssToastIn{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}";
    document.head.appendChild(s);
  }
  document.body.appendChild(t);
  setTimeout(() => { t.style.transition="opacity .4s"; t.style.opacity="0"; setTimeout(()=>t.remove(),420); }, 3200);
}

// ══ INIT ═══════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  initFilters();
  initNavbar();
  initHamburger();
  initActiveNav();
  initCounters();
  initSmoothScroll();
  initOrderForm();
  observeReveal();

  // Cart open/close
  document.getElementById("cartBtn")?.addEventListener("click", openCart);
  document.getElementById("cartClose")?.addEventListener("click", closeCart);
  document.getElementById("cartOverlay")?.addEventListener("click", closeCart);

  // Initial cart render
  renderCartDrawer();
  renderOrderSummary();
});
