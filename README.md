# Ejointini Food Spot — Website

A static catalogue website for Ejointini Food Spot, 40 Kadebe Street, White City, Jabavu, Soweto 1809.
This is a **catalogue only** — customers browse the menu, prices and specials; there is
**no cart, no checkout and no online ordering** here. Orders happen in the store or on
[Mr D](https://www.mrd.com/delivery/restaurant/ejointini-food-spot-jabavu-white-city/33181).

## Pages

| Page           | Purpose |
|----------------|---------|
| `index.html`   | Home — hero, "Why Order From Us", **This Week's Specials**, category tiles, newsletter signup |
| `shop.html`    | **The Menu** — all items loaded from Firestore, with category filter buttons and a specials section on top |
| `about.html`   | Store story, opening hours, services |
| `contact.html` | Contact details + validated contact form |

Shared header/footer are duplicated in each page (no templating — keep them in sync when editing).

## Project structure

```
liquor-store/
├── index.html            Home page (specials loaded from Firestore)
├── shop.html             Catalogue page (products loaded from Firestore)
├── about.html            About page
├── contact.html          Contact page
├── css/
│   └── styles.css        All styling — CSS variables at the top define the theme colours
├── js/
│   ├── script.js         Page interactions: age gate, mobile nav, category filters,
│   │                     contact-form validation, newsletter toast, active nav link
│   └── products.js       Firebase init + Firestore product loading + card rendering.
│                         No hardcoded fallback — the site shows exactly what is in Firestore.
├── seed-firestore.mjs    One-time (re-runnable) script that writes all products
│                         into the Firestore "products" collection
└── package.json          Only dependency: the `firebase` SDK (used by the seed script)
```

## Running locally

Any static server works. Two options:

```bash
# Option 1 — the Firebase SDK files the site uses are loaded from a CDN,
# so simply opening index.html in a browser also works for most features.

# Option 2 — recommended, matches how it behaves when hosted:
npx http-server -p 8741
# then open http://localhost:8741
```

## Products in Firestore

Products live in the **`products` collection** of the Firebase project **`gav-website`**
(web app config is in `js/products.js` and `seed-firestore.mjs`).

Each document has these fields:

| Field         | Type    | Required | Notes |
|---------------|---------|----------|-------|
| `name`        | string  | ✅ | Product name shown as the card title |
| `category`    | string  | ✅ | One of: `kota`, `dagwood`, `box`, `chicken`, `platter`, `drinks` — drives the filter buttons and tile colour |
| `price`       | number  | ✅ | Current price, in Rands |
| `wasPrice`    | number  | –   | Original price; when set, the card shows it struck through next to the new price |
| `special`     | boolean | ✅ | `true` puts the product in **This Week's Specials** on the home and shop pages |
| `description` | string  | ✅ | Menu item description shown on the card |
| `meta`        | string  | –   | Line under the name, e.g. `Kota Chips` |
| `imageUrl`    | string  | –   | Photo URL. If missing (or the image fails to load) the category emoji on a coloured gradient tile is shown instead |
| `icon`        | string  | –   | Emoji fallback, e.g. `🍟` |
| `badge`       | string  | –   | Corner label, e.g. `Most Ordered`, `Special`, `Staff Pick`. Empty = no badge |
| `stock`       | boolean | –   | Reserved for future use; seed script sets it to `true` |

### Seeding the database

The seed script creates/overwrites one document per product:

```bash
node seed-firestore.mjs
```

Before it can succeed, **Cloud Firestore must exist in the Firebase project**:

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → project **gav-website**
2. Left menu → **Firestore Database** → **Create database** (Start in test mode is fine)
3. Re-run `node seed-firestore.mjs`

If Firestore is not yet created, or the API is still propagating, the script fails with
`PERMISSION_DENIED: Cloud Firestore API has not been used in project gav-website before` —
that means step 2 hasn't been done (or was done less than a few minutes ago).

### Security rules

The site reads products from the browser with the public web config, so Firestore rules must
allow public **reads** of `products` and deny all writes (the seed script uses the same
public config; tighten to an authenticated/admin identity if you prefer):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if true;
      allow write: if false;   // widen deliberately if you build an admin editor
    }
  }
}
```

## How product loading works

1. `shop.html` / `index.html` include a small `type="module"` script that imports
   `js/products.js`.
2. `loadProducts()` queries the `products` collection (with `where("special", "==", true)`
   for the specials grids).
3. There is **no hardcoded fallback**. If Firestore is unreachable or the collection is
   empty, `loadProducts()` returns `[]` and the page shows a message —
   *"No products in the catalogue yet"* on the shop page, *"No specials right now"* on the
   home page. Nothing else is displayed.
4. `productCard(p)` builds each card. A photo (`imageUrl`) is layered over the emoji tile;
   if the image 404s, `onerror` removes it and the emoji tile shows through.
5. After rendering, `applyActiveFilter()` re-applies whichever category filter is active.

## Editing day-to-day

- **Change a price / description / special** → edit the document in Firestore Console
  (or update `PRODUCTS` in `seed-firestore.mjs` and re-run it). No code changes needed.
- **Add a menu item** → add a document to `products` with the fields above. It appears in the
  menu automatically; set `special: true` to also feature it in the specials.
- **Change theme colours** → CSS variables at the top of `css/styles.css`
  (`--amber`, `--red`, `--green`, `--ink`, `--paper`, etc.).
- **Firebase config** → kept in two places: `js/products.js` (website) and
  `seed-firestore.mjs` (seed script). Update both if the project changes.

## Known limitations

- No cart/checkout by design — this is a catalogue for a physical food spot; online orders go through Mr D.
- No hardcoded product fallback — if Firestore is unreachable or empty, the catalogue and
  specials show their "no items" message.
- Header and footer markup are duplicated across the four pages; changes must be repeated.
- Contact form and newsletter signup show success messages but do not send/store anything
  server-side yet.

---

Doing the Most since 2019.
© 2026 Ejointini Food Spot. All rights reserved.
