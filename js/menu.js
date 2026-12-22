// Mahsulot rasmlari (Pexels va Unsplash)
const PHOTOS = {
  "gosht": "https://images.pexels.com/photos/14286677/pexels-photo-14286677.jpeg?auto=compress&cs=tinysrgb&w=600",
  "qoy": "https://images.pexels.com/photos/33637734/pexels-photo-33637734.jpeg?auto=compress&cs=tinysrgb&w=600",
  "tovuq": "https://images.pexels.com/photos/19441250/pexels-photo-19441250.jpeg?auto=compress&cs=tinysrgb&w=600",
  "qovoq": "https://images.pexels.com/photos/8730098/pexels-photo-8730098.jpeg?auto=compress&cs=tinysrgb&w=600",
  "kartoshka": "https://images.pexels.com/photos/7960424/pexels-photo-7960424.jpeg?auto=compress&cs=tinysrgb&w=600",
  "kok": "https://images.pexels.com/photos/7960429/pexels-photo-7960429.jpeg?auto=compress&cs=tinysrgb&w=600",
  "choy": "https://images.pexels.com/photos/29502843/pexels-photo-29502843.jpeg?auto=compress&cs=tinysrgb&w=600",
  "kompot": "https://images.unsplash.com/photo-1542115655-1ed9cbbf7140?auto=format&fit=crop&q=75&w=600"
};

const card = p => `
  <article class="card">
    <figure><img loading="lazy" decoding="async" src="${PHOTOS[p.id]}" alt="${p.name}"></figure>${heart(p.id)}
    <div><h3>${p.name}</h3><p>${p.desc}</p><b class="price">${money(p.price)}</b>
    <button class="btn" data-add="${p.id}">Savatga qo‘shish</button></div>
  </article>`;

if ($("popular")) $("popular").innerHTML = PRODUCTS.slice(0, 3).map(card).join("");

if ($("menuList")) {
  let category = "all";
  // Turli apostroflarni bir xil qiladi: o', o‘, o’
  const clean = t => t.toLowerCase().replace(/['‘’ʻ`]/g, "");
  const draw = () => {
    const q = clean($("search").value.trim());
    const found = PRODUCTS.filter(p => PHOTOS[p.id] &&
      (category === "all" || p.cat === category) && clean(p.name + " " + p.desc).includes(q));
    $("menuList").innerHTML = found.map(card).join("");
    $("empty").hidden = found.length > 0;
  };
  $("search").addEventListener("input", draw);
  $("filters").addEventListener("click", e => {
    if (!e.target.dataset.cat) return;
    category = e.target.dataset.cat;
    document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === e.target));
    draw();
  });
  draw();
}
