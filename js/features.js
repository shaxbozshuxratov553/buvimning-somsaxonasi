// Premium qo‘shimchalar: aksiya, setlar, saralanganlar, test, fikrlar, buyurtma holati, galereya
const find = id => PRODUCTS.find(p => p.id === id);
const photo = id => `<img src="${PHOTOS[id]}" alt="${find(id).name}" loading="lazy">`;

if ($("offer")) $("offer").innerHTML = `
  <figure>${photo("gosht")}${heart("bugun")}</figure>
  <div><span class="badge">−2 000 SO‘M AKSIYA</span><h2>Bugungi somsa</h2><p>${find("bugun").desc}</p>
  <p class="price"><s>${money(12000)}</s> <b>${money(find("bugun").price)}</b></p>
  <button class="btn" data-add="bugun">Savatga qo‘shish</button><p><small class="note">Namunaviy taklif.</small></p></div>`;

if ($("combos")) $("combos").innerHTML = PRODUCTS.filter(p => p.cat === "set").map(p => `
  <article class="card">
    <figure class="trio">${p.items.map(([id]) => photo(id)).join("")}</figure>${heart(p.id)}
    <div><h3>${p.name}</h3><ul>${p.items.map(([id, n]) => `<li>${n} × ${find(id).name}</li>`).join("")}</ul>
    <b class="price">${money(p.price)}</b><button class="btn" data-add="${p.id}">Savatga qo‘shish</button></div>
  </article>`).join("");

function renderFavorites() {
  document.querySelectorAll("[data-fav]").forEach(b => {
    const on = favorites.includes(b.dataset.fav);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });
  if (!$("favorites")) return;
  $("favorites").innerHTML = PRODUCTS.filter(p => favorites.includes(p.id)).map(p => `
    <article class="box"><h3>${p.name}</h3><p class="price">${money(p.price)}</p>
    <button class="btn" data-add="${p.id}">Savatga qo‘shish</button> ${heart(p.id)}</article>`).join("")
    || "<p>Hali saralangan mahsulot yo‘q. Yurakcha tugmasini bosing.</p>";
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-fav]");
  if (!b) return;
  const id = b.dataset.fav;
  favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
  try { localStorage.setItem("favorites", JSON.stringify(favorites)); } catch (err) {}
  renderFavorites();
});
renderFavorites();

if ($("quiz")) $("quiz").addEventListener("submit", e => {
  e.preventDefault();
  const { filling, taste, texture } = Object.fromEntries(new FormData(e.target));
  const crispy = texture === "qarsildoq";
  const id = filling === "gosht"
    ? (taste === "achchiq" ? "qoy" : crispy ? "gosht" : "tovuq")
    : (taste === "achchiq" ? "kok" : crispy ? "kartoshka" : "qovoq");
  const p = find(id);
  $("result").innerHTML = `<article class="card">${"<figure>" + photo(id) + "</figure>"}${heart(id)}
    <div><h3>Sizga mos: ${p.name}</h3><p>${p.desc}${taste === "achchiq" ? " Achchiq ta’m uchun qalampir qo‘shing." : ""}</p>
    <b class="price">${money(p.price)}</b><button class="btn" data-add="${id}">Savatga qo‘shish</button></div></article>`;
  renderFavorites();
});

// Fikrlar (faqat shu brauzerda saqlanadi)
if ($("reviewForm")) {
  let reviews = [];
  try { reviews = JSON.parse(localStorage.getItem("reviews")) || []; } catch (e) {}
  const show = r => {
    const el = document.createElement("blockquote");
    el.className = "box";
    el.innerHTML = `<span class="stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span><p></p><b></b><small class="note">Shu qurilmada saqlangan</small>`;
    el.querySelector("p").textContent = r.text;
    el.querySelector("b").textContent = r.name;
    $("myReviews").prepend(el);
  };
  reviews.forEach(show);
  $("reviewForm").addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(e.target);
    const r = { name: d.get("name").trim(), text: d.get("text").trim(), stars: Number(d.get("stars")) };
    if (r.name.length < 2 || r.text.length < 5) return showToast("Ism va fikringizni to‘liqroq yozing");
    reviews.push(r);
    try { localStorage.setItem("reviews", JSON.stringify(reviews)); } catch (err) {}
    show(r);
    e.target.reset();
    showToast("Fikringiz qo‘shildi");
  });
}

// Buyurtma jarayoni (simulyatsiya)
document.body.insertAdjacentHTML("beforeend", `
  <aside class="progress" id="progress" hidden aria-live="polite">
    <b>Demo buyurtma holati</b>
    <ol><li>Buyurtma qabul qilindi</li><li>Tayyorlanmoqda</li><li>Tayyor</li></ol>
    <small class="note">Simulyatsiya: haqiqiy kuzatuv emas.</small>
    <button class="btn ghost" id="progressClose">Yopish</button>
  </aside>`);
let timers = [];
function startOrder() {
  timers.forEach(clearTimeout);
  const steps = $("progress").querySelectorAll("li");
  const set = n => steps.forEach((li, i) => li.classList.toggle("done", i <= n));
  set(0);
  $("progress").hidden = false;
  timers = [setTimeout(() => set(1), 4000), setTimeout(() => set(2), 9000)];
}
$("progressClose").addEventListener("click", () => $("progress").hidden = true);

if ($("gallery")) $("gallery").innerHTML = ["gosht", "tovuq", "choy", "qovoq", "kok", "qoy"]
  .map(id => `<a href="#" data-social="instagram" aria-label="Instagram sahifamiz">${photo(id).replace("w=600", "w=400")}</a>`).join("");
