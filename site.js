// Shared site chrome + helpers. Loaded on every page after data.js.
const fmt = n => "$" + Number(n).toFixed(2);
const qs  = k => new URLSearchParams(location.search).get(k);

function cartGet() { try { return JSON.parse(localStorage.getItem("cart")||"[]"); } catch { return []; } }
function cartSet(c){ localStorage.setItem("cart", JSON.stringify(c)); updateCartCount(); }
function cartAdd(slug,size){ const c = cartGet(); const r = c.find(i=>i.slug===slug && i.size===size); r ? r.qty++ : c.push({slug,size,qty:1}); cartSet(c); }
function cartRemove(slug,size){ cartSet(cartGet().filter(i=>!(i.slug===slug && i.size===size))); }
function cartCount(){ return cartGet().reduce((s,i)=>s+i.qty,0); }
function updateCartCount(){ const el = document.getElementById("cart-count"); if (el) el.textContent = cartCount(); }

function renderHeader() {
  const host = document.getElementById("site-header");
  if (!host) return;
  host.innerHTML = `
    <div class="bar">
      <div class="menu-wrap">
        <button class="icon menu-btn" aria-label="Menu" aria-expanded="false" onclick="toggleMenu(event)">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <div id="menu-dropdown" class="menu-dropdown" hidden>
          ${NAV.primary.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}
          ${NAV.secondary.length ? '<div class="menu-sep"></div>' : ''}
          ${NAV.secondary.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}
          <div class="menu-sep"></div>
          <a href="cart.html">CART</a>
        </div>
      </div>
      <a class="logo" href="index.html">${BRAND.name}</a>
      <div class="icons">
        <a class="icon cart-link" href="cart.html" aria-label="Cart" title="Cart">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 8H6"/><circle cx="9" cy="21" r="1.4"/><circle cx="18" cy="21" r="1.4"/></svg>
          <span id="cart-count" class="cart-badge">0</span>
        </a>
      </div>
    </div>
    <nav class="nav primary">
      ${NAV.primary.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}
    </nav>
    ${NAV.secondary.length ? `<nav class="nav secondary">${NAV.secondary.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}</nav>` : ''}
  `;
  // Highlight active collection if applicable
  const active = qs("c");
  if (active) {
    host.querySelectorAll(".nav.primary a").forEach(a => {
      if (a.getAttribute("href").includes("c="+active)) a.classList.add("active");
    });
  }
  updateCartCount();
}

function renderFooter() {
  const host = document.getElementById("site-footer");
  if (!host) return;
  host.innerHTML = `
    <div class="cols">
      <div>
        <h4>SHOP</h4>
        ${NAV.primary.slice(0,7).map(l=>`<a href="${l.href}">${l.label}</a>`).join("")}
      </div>
      <div>
        <h4>HELP</h4>
        ${NAV.footer.map(l=>`<a href="${l.href}">${l.label}</a>`).join("")}
      </div>
      <div>
        <h4>FOLLOW</h4>
        <a href="${BRAND.instagram}" target="_blank" rel="noopener">Instagram</a>
        <a href="${BRAND.tiktok}" target="_blank" rel="noopener">TikTok</a>
      </div>
      <div>
        <h4>NEWSLETTER</h4>
        <p>Get 10% off your first order.</p>
        <form onsubmit="event.preventDefault();this.reset();alert('Subscribed (demo)');">
          <input type="email" placeholder="email@example.com" required />
          <button>JOIN</button>
        </form>
      </div>
    </div>
    <p class="copy">© ${new Date().getFullYear()} ${BRAND.name} — local dev clone.</p>
  `;
}

function productCard(p){
  return `
    <a class="card" href="product.html?p=${p.slug}">
      <div class="imgwrap">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        ${p.soldOut?'<span class="badge">SOLD OUT</span>':''}
      </div>
      <div class="title">${p.title}</div>
      <div class="price">${p.soldOut?'Sold Out':fmt(p.price)}</div>
    </a>`;
}

function toggleMenu(e){
  if (e) e.stopPropagation();
  const dd = document.getElementById("menu-dropdown");
  if (!dd) return;
  const open = !dd.hasAttribute("hidden");
  if (open) dd.setAttribute("hidden",""); else dd.removeAttribute("hidden");
  document.querySelector(".menu-btn")?.setAttribute("aria-expanded", String(!open));
}

document.addEventListener("click", (e) => {
  const dd = document.getElementById("menu-dropdown");
  if (!dd || dd.hasAttribute("hidden")) return;
  if (!e.target.closest(".menu-wrap")) dd.setAttribute("hidden","");
});

document.addEventListener("DOMContentLoaded", () => {
  document.title = document.title.replace(/RYOKO RAIN|drippppaprearl|drip apparel/gi, BRAND.name);
  renderHeader();
  renderFooter();
});
