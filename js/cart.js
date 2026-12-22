// Mahsulotlar: [id, nom, tavsif, narx (so'm), kategoriya]
const PRODUCTS = [
  ["gosht", "Go‘shtli somsa", "Mol go‘shti, piyoz va zira.", 12000, "gosht"],
  ["qoy", "Qo‘y go‘shtli somsa", "Sersuv qo‘y go‘shti va dumba.", 15000, "gosht"],
  ["tovuq", "Tovuqli somsa", "Mayin tovuq go‘shti va ziravorlar.", 10000, "gosht"],
  ["qovoq", "Qovoqli somsa", "Shirin qovoq va piyoz.", 8000, "sabzavot"],
  ["kartoshka", "Kartoshkali somsa", "Kartoshka, piyoz va ko‘katlar.", 7000, "sabzavot"],
  ["kok", "Ko‘k somsa", "Bahoriy ko‘katlar bilan.", 8000, "sabzavot"],
  ["choy", "Ko‘k choy", "Bir choynak issiq choy.", 5000, "ichimlik"],
  ["kompot", "Uy kompoti", "Mevali kompot, 1 litr.", 14000, "ichimlik"]
].map(([id, name, desc, price, cat]) => ({ id, name, desc, price, cat }));

// Aksiya va setlar
PRODUCTS.push({ id: "bugun", name: "Bugungi somsa (go‘shtli)", desc: "Issiq go‘shtli somsa, bugungi maxsus narxda.", price: 10000, cat: "aksiya" });
[["oila", "Oilaviy set", 62000, [["gosht", 4], ["qovoq", 2], ["choy", 1]]],
 ["dost", "Do‘stlar seti", 58000, [["tovuq", 3], ["kartoshka", 3], ["kompot", 1]]],
 ["katta", "Katta dasturxon seti", 170000, [["gosht", 6], ["qoy", 4], ["kok", 4], ["kompot", 2]]]
].forEach(([id, name, price, items]) => PRODUCTS.push({ id, name, price, items, desc: "", cat: "set" }));

let favorites = [];
try { favorites = JSON.parse(localStorage.getItem("favorites")) || []; } catch (e) {}
const heart = id => `<button class="heart${favorites.includes(id) ? " on" : ""}" data-fav="${id}" aria-label="Saralanganlarga qo‘shish" aria-pressed="${favorites.includes(id)}">♥</button>`;

const money = n => n.toLocaleString("ru-RU") + " so‘m";

let cart = {};
try {
  const saved = JSON.parse(localStorage.getItem("cart")) || {};
  PRODUCTS.forEach(p => { if (saved[p.id] > 0) cart[p.id] = saved[p.id]; });
} catch (e) { cart = {}; }

document.body.insertAdjacentHTML("beforeend", `
  <aside class="drawer" id="drawer" aria-label="Savat">
    <button class="btn ghost" id="cartClose">Yopish</button>
    <h2>Savatingiz</h2>
    <div class="items" id="cartItems"></div>
    <p class="row"><span>Jami</span><b id="total"></b></p>
    <button class="btn" id="checkout">Buyurtmani tasdiqlash</button>
  </aside>`);

const $ = id => document.getElementById(id);

function renderCart() {
  const list = PRODUCTS.filter(p => cart[p.id]);
  $("cartItems").innerHTML = list.map(p => `
    <div class="item"><b>${p.name}</b><br>${money(p.price * cart[p.id])}<br>
      <button data-qty="-1" data-id="${p.id}" aria-label="Kamaytirish">−</button> ${cart[p.id]}
      <button data-qty="1" data-id="${p.id}" aria-label="Ko‘paytirish">+</button>
      <button data-remove="${p.id}">O‘chirish</button></div>`).join("")
    || `<p>Savat bo‘sh.</p><a class="btn" href="menu.html">Menyudan tanlash</a>`;
  $("cartCount").textContent = list.reduce((s, p) => s + cart[p.id], 0);
  const badge = $("cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  $("total").textContent = money(list.reduce((s, p) => s + p.price * cart[p.id], 0));
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
}

const toggleCart = open => $("drawer").classList.toggle("open", open);

document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const { add, qty, id, remove } = b.dataset;
  if (add) { cart[add] = (cart[add] || 0) + 1; showToast("Savatga qo‘shildi"); }
  if (qty) { cart[id] += Number(qty); if (cart[id] < 1) delete cart[id]; }
  if (remove) { delete cart[remove]; showToast("Mahsulot o‘chirildi"); }
  if (b.id === "cartOpen" || "order" in b.dataset) toggleCart(true);
  if (b.id === "cartClose") toggleCart(false);
  if (b.id === "checkout") {
    if (!Object.keys(cart).length) showToast("Avval mahsulot tanlang");
    else {
      $("confirmText").textContent = "Jami: " + $("total").textContent + ". Bu demo: buyurtma hech qayerga yuborilmaydi.";
      $("confirm").showModal();
    }
  }
  if (add || qty || remove || b.id === "checkout") renderCart();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") toggleCart(false); });
renderCart();

document.body.insertAdjacentHTML("beforeend", `
  <dialog id="confirm"><form method="dialog"><h3>Buyurtmani tasdiqlaysizmi?</h3><p id="confirmText"></p>
  <button class="btn" value="yes">Tasdiqlash</button> <button class="btn ghost" value="no">Bekor qilish</button></form></dialog>`);
$("confirm").addEventListener("close", () => {
  const yes = $("confirm").returnValue === "yes";
  $("confirm").returnValue = "";
  if (!yes) return;
  cart = {};
  renderCart();
  toggleCart(false);
  startOrder();
});
