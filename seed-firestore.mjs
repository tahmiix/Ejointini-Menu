/* ===== Seed the "products" collection in Firestore =====
   Run:  node seed-firestore.mjs
   Requires: ./serviceAccountKey.json in the same folder
   Creates/overwrites one document per product in collection "products".
*/
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { readFileSync } from "node:fs";

const serviceAccount = JSON.parse(
  readFileSync("./serviceAccountKey.json", "utf8")
);

initializeApp({
  credential: cert(serviceAccount),
});

const db = getFirestore();

const PRODUCTS = [
  /* ----- Kota Chips ----- */
  { id: "moroka-north-kota",  name: "Moroka North Kota",        category: "kota", price: 21.00, special: true,  meta: "Kota Chips", icon: "🍟", badge: "Most Ordered", description: "Lettuce, achaar, fried egg & cheese.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "molapo-kota",        name: "Molapo Kota",              category: "kota", price: 24.00, special: false, meta: "Kota Chips", icon: "🍟", badge: "", description: "Lettuce, achaar, fried egg, cheese & fried vienna.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "rockville-kota",     name: "Rockville Kota",           category: "kota", price: 29.00, special: true,  meta: "Kota Chips", icon: "🍟", badge: "Most Ordered", description: "Lettuce, achaar, fried egg, cheese & grilled beef burger.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "moletsani-kota",     name: "Moletsani Kota",           category: "kota", price: 38.00, special: false, meta: "Kota Chips", icon: "🍟", badge: "", description: "Lettuce, achaar, fried egg, cheese & grilled chicken patty.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "central-west-kota",  name: "Central West Jabavu Kota", category: "kota", price: 42.00, special: false, meta: "Kota Chips", icon: "🍟", badge: "", description: "Lettuce, achaar, fried egg, cheese & fried russian.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "khenza-wcj-kota",    name: "Khenza WCJ Kota",          category: "kota", price: 54.00, special: false, meta: "Kota Chips", icon: "🍟", badge: "", description: "Lettuce, achaar, fried egg, cheese & grilled rib burger.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },

  /* ----- Kota Mince ----- */
  { id: "kota-mince-1",       name: "Kota Mince 1",             category: "kota", price: 23.00, special: true,  meta: "Kota Mince", icon: "🍛", badge: "Most Ordered", description: "Creamy mash potato with mince meat & achaar.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "kota-mince-2",       name: "Kota Mince 2",             category: "kota", price: 27.00, special: false, meta: "Kota Mince", icon: "🍛", badge: "", description: "Creamy mash potato with mince meat, achaar & cheese.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "kota-mince-3",       name: "Kota Mince 3",             category: "kota", price: 27.00, special: false, meta: "Kota Mince", icon: "🍛", badge: "", description: "Creamy mash potato with mince meat, achaar & fried egg.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "kota-mince-4",       name: "Kota Mince 4",             category: "kota", price: 31.00, special: false, meta: "Kota Mince", icon: "🍛", badge: "", description: "Creamy mash potato with mince meat, achaar, cheese & egg.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "kota-mince-5",       name: "Kota Mince 5",             category: "kota", price: 37.00, special: false, meta: "Kota Mince", icon: "🍛", badge: "", description: "Mash potato with mince meat, achaar & fried russian.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "paqama-kota",        name: "Paqama Kota",              category: "kota", price: 30.00, special: false, meta: "Kota Mince", icon: "🍛", badge: "", description: "Half paqama with creamy mash potato, mince meat & achaar.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },
  { id: "chip-kota",          name: "Chip Kota",                category: "kota", price: 30.00, special: false, meta: "Kota Mince", icon: "🍛", badge: "", description: "Fried chips & mince meat.", imageUrl: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80" },

  /* ----- Dagwoods ----- */
  { id: "dagwood-1",          name: "Dagwood 1",                category: "dagwood", price: 32.00, special: true,  meta: "Dagwood", icon: "🥪", badge: "Most Ordered", description: "Lettuce, tomato slice, cheese, fried egg & grilled beef burger.", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
  { id: "dagwood-2",          name: "Dagwood 2",                category: "dagwood", price: 47.00, special: false, meta: "Dagwood", icon: "🥪", badge: "", description: "Lettuce, tomato slice, cheese, fried egg & grilled chicken burger.", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
  { id: "dagwood-3",          name: "Dagwood 3",                category: "dagwood", price: 47.00, special: false, meta: "Dagwood", icon: "🥪", badge: "", description: "Lettuce, tomato slice, cheese, fried egg & grilled russian.", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
  { id: "dagwood-4",          name: "Dagwood 4",                category: "dagwood", price: 70.00, special: false, meta: "Dagwood", icon: "🥪", badge: "", description: "Lettuce, tomato slice, cheese, fried egg & grilled rib burger.", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },
  { id: "dagwood-5",          name: "Dagwood 5",                category: "dagwood", price: 82.00, special: false, meta: "Dagwood", icon: "🥪", badge: "", description: "Lettuce, tomato slice, cheese, fried egg & a grilled t-bone steak.", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80" },

  /* ----- Box Meals ----- */
  { id: "box-meal-1",         name: "Box Meal 1",               category: "box", price: 89.00,  special: false, meta: "Box Meals", icon: "🍱", badge: "", description: "Dagwood, green salad, regular fries & 200g grilled chicken wings.", imageUrl: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80" },
  { id: "box-meal-2",         name: "Box Meal 2",               category: "box", price: 84.00,  special: false, meta: "Box Meals", icon: "🍱", badge: "", description: "Dagwood, green salad, regular fries and 2 grilled sausages.", imageUrl: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80" },
  { id: "box-meal-3",         name: "Box Meal 3",               category: "box", price: 105.00, special: false, meta: "Box Meals", icon: "🍱", badge: "", description: "Dagwood, green salad, regular fries and grilled 250g t-bone steak.", imageUrl: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80" },
  { id: "box-meal-4",         name: "Box Meal 4",               category: "box", price: 125.00, special: true,  meta: "Box Meals", icon: "🍱", badge: "Special", description: "Dagwood, green salad, regular fries and 300g grilled pork ribs.", imageUrl: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80" },
  { id: "box-meal-5",         name: "Box Meal 5",               category: "box", price: 230.00, special: false, meta: "Box Meals", icon: "🍱", badge: "Feast", description: "Dagwood, 200g grilled wings, 2 sausages, 250g t-bone steak & 300g ribs.", imageUrl: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80" },

  /* ----- Chicken ----- */
  { id: "3-wings",            name: "3 Wings",                  category: "chicken", price: 75.00,  special: false, meta: "Chicken", icon: "🍗", badge: "", description: "3 grilled wings with regular fried chips.", imageUrl: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600&q=80" },
  { id: "8-wings",            name: "8 Wings",                  category: "chicken", price: 125.00, special: false, meta: "Chicken", icon: "🍗", badge: "", description: "8 grilled wings with regular fried chips.", imageUrl: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600&q=80" },
  { id: "quarter-chicken",    name: "Quarter Chicken",          category: "chicken", price: 65.00,  special: false, meta: "Chicken", icon: "🍗", badge: "", description: "Grilled quarter leg chicken with fried chips & green salad.", imageUrl: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600&q=80" },
  { id: "half-chicken",       name: "Half Chicken",             category: "chicken", price: 90.00,  special: false, meta: "Chicken", icon: "🍗", badge: "", description: "Grilled half chicken with fried chips & green salad.", imageUrl: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600&q=80" },
  { id: "full-chicken",       name: "Full Chicken",             category: "chicken", price: 135.00, special: false, meta: "Chicken", icon: "🍗", badge: "", description: "Grilled full chicken.", imageUrl: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600&q=80" },
  { id: "full-chicken-combo", name: "Full Chicken Combo",       category: "chicken", price: 150.00, special: true,  meta: "Chicken", icon: "🍗", badge: "Special", description: "Grilled full chicken with fried chips.", imageUrl: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600&q=80" },

  /* ----- Platters ----- */
  { id: "t-bone-platter",     name: "T-Bone Platter",           category: "platter", price: 85.00,  special: false, meta: "Platters", icon: "🥩", badge: "", description: "250g grilled T-bone steak with fried chips & green salad.", imageUrl: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=600&q=80" },
  { id: "rib-platter",        name: "Rib Platter",              category: "platter", price: 110.00, special: false, meta: "Platters", icon: "🍖", badge: "", description: "300g grilled pork ribs with fried chips & green salad.", imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80" },
  { id: "mix-grill",          name: "Mix Grill",                category: "platter", price: 171.00, special: true,  meta: "Platters", icon: "🔥", badge: "Staff Pick", description: "200g wings, 250g t-bone steak, 200g pork ribs & 2 sausages.", imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80" },
  { id: "family-treat",       name: "Family Treat",             category: "platter", price: 282.00, special: false, meta: "Platters", icon: "🔥", badge: "", description: "Grilled full chicken, 250g T-bone steak, 300g pork ribs & 2 sausages.", imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80" },

  /* ----- Beverages ----- */
  { id: "coke-440ml",         name: "Coke 440ml",               category: "drinks", price: 18.00, special: true,  meta: "Beverages", icon: "🥤", badge: "Most Ordered", description: "A non-alcoholic beverage that is carbonated & served chilled.", imageUrl: "" },
  { id: "stoney-440ml",       name: "Stoney 440ml",             category: "drinks", price: 18.00, special: false, meta: "Beverages", icon: "🥤", badge: "", description: "A non-alcoholic beverage that is carbonated & served chilled.", imageUrl: "" },
  { id: "sprite-440ml",       name: "Sprite 440ml",             category: "drinks", price: 18.00, special: false, meta: "Beverages", icon: "🥤", badge: "", description: "A non-alcoholic beverage that is carbonated & served chilled.", imageUrl: "" },
  { id: "mofaya-500ml",       name: "Mofaya 500ml",             category: "drinks", price: 12.00, special: false, meta: "Beverages", icon: "🥤", badge: "", description: "Energy drink designed to boost alertness and performance.", imageUrl: "" },
  { id: "switch-500ml",       name: "Switch 500ml",             category: "drinks", price: 12.00, special: false, meta: "Beverages", icon: "🥤", badge: "", description: "Energy drink designed to boost alertness and performance.", imageUrl: "" },
  { id: "dragon-500ml",       name: "Dragon 500ml",             category: "drinks", price: 12.00, special: false, meta: "Beverages", icon: "🥤", badge: "", description: "Energy drink designed to boost alertness and performance.", imageUrl: "" },
  { id: "redbull-250ml",      name: "Redbull 250ml",            category: "drinks", price: 22.00, special: false, meta: "Beverages", icon: "🥤", badge: "", description: "Energy drink designed to boost alertness and performance.", imageUrl: "" },
  { id: "play-500ml",         name: "Play 500ml",               category: "drinks", price: 22.00, special: false, meta: "Beverages", icon: "🥤", badge: "", description: "Energy drink designed to boost alertness and performance.", imageUrl: "" },
  { id: "monster-500ml",      name: "Monster 500ml",            category: "drinks", price: 22.00, special: false, meta: "Beverages", icon: "🥤", badge: "", description: "Energy drink designed to boost alertness and performance.", imageUrl: "" },
];

let done = 0;
for (const { id, ...data } of PRODUCTS) {
  await db.collection("products").doc(id).set({ ...data, stock: true });
  done++;
  console.log("  ✔ " + id + " (" + data.name + ")");
}
console.log(`\nSeeded ${done} products into project "${serviceAccount.project_id}" collection "products".`);
