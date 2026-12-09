/* ===== Firebase + product loading (shared) =====
   Products come from the Firestore "products" collection. If Firestore is
   unreachable, the collection is empty, or it still contains retired catalogue
   data (no items in the current menu categories), loadProducts() falls back to
   the bundled Ejointini menu in js/menu-data.js. Seeding Firestore with the
   same items (node seed-firestore.mjs) makes Firestore the live source again.

   Document fields: name, category, price, wasPrice, special, description,
                    meta, imageUrl, icon, badge, stock */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore, collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { EJOINTINI_MENU, MENU_CATEGORIES } from "./menu-data.js";

const firebaseConfig = {
  apiKey: "AIzaSyAg9Oo8BT2H8hJJgbTn0PjirZly4DGqvRw",
  authDomain: "ejontini-db.firebaseapp.com",
  projectId: "ejontini-db",
  storageBucket: "ejontini-db.firebasestorage.app",
  messagingSenderId: "769777788524",
  appId: "1:769777788524:web:c873af521351a904b81a49",
  measurementId: "G-Z8KLFYBP0N"
};

const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

/* Load products from Firestore; specialOnly=true returns only specials.
   Falls back to the bundled Ejointini menu when Firestore yields nothing
   usable (unreachable, empty, or still holding retired catalogue data). */
export async function loadProducts(specialOnly = false) {
  try {
    const q = specialOnly
      ? query(collection(db, "products"), where("special", "==", true))
      : query(collection(db, "products"));
    const snap = await getDocs(q);
    const docs = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .filter((p) => MENU_CATEGORIES.includes(p.category));
    if (docs.length) return docs;
    console.warn("[products] Firestore has no current menu items — using bundled Ejointini menu.");
  } catch (err) {
    console.warn("[products] Firestore unavailable, using bundled menu:", err.message);
  }
  return specialOnly ? EJOINTINI_MENU.filter((p) => p.special) : EJOINTINI_MENU;
}

/* Empty-state message for a product grid */
export function emptyMessage(text) {
  const el = document.createElement("p");
  el.className = "empty-products";
  el.style.cssText = "grid-column:1/-1; text-align:center; color:#6b7099; padding:2.5rem 0;";
  el.textContent = text;
  return el;
}

/* Build one product card. Shows the photo when imageUrl is set,
   otherwise the category emoji on a coloured gradient tile. */
export function productCard(p) {
  const card = document.createElement("article");
  card.className = "product-card" + (p.special ? " special-card" : "");
  card.dataset.cat = p.category;

  const iconClass = "thumb-" + p.category;
  const media = p.imageUrl
    ? `<img class="product-img" src="${p.imageUrl}" alt="${p.name}" loading="lazy"
           onerror="this.remove();"><div class="product-thumb ${iconClass}">${p.icon || "🍟"}</div>`
    : `<div class="product-thumb ${iconClass}">${p.icon || "🍟"}</div>`;

  const badge = p.badge ? `<span class="badge">${p.badge}</span>` : "";
  const was   = p.wasPrice ? `<span class="price-was">R${Number(p.wasPrice).toFixed(2)}</span> ` : "";

  card.innerHTML = `
    <div class="product-thumb-wrap">${badge}${media}</div>
    <div class="product-body">
      <h3>${p.name}</h3>
      <p class="product-meta">${p.meta || ""}</p>
      <p class="product-desc">${p.description || ""}</p>
      <div class="product-foot">
        <span>${was}<span class="price">R${Number(p.price).toFixed(2)}</span></span>
      </div>
    </div>`;
  return card;
}

/* Re-run the shop filter after cards are (re)rendered */
export function applyActiveFilter() {
  const btn = document.querySelector(".filter-btn.active");
  const cat = btn ? btn.dataset.filter : "all";
  document.querySelectorAll(".product-card").forEach((card) => {
    card.classList.toggle("hidden", cat !== "all" && card.dataset.cat !== cat);
  });
}
