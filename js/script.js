// Bildirishnoma
document.body.insertAdjacentHTML("beforeend", '<div class="toast" id="toast" role="status"></div>');
let toastTimer;
function showToast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2500);
}

// Mobil menyu
$("burger").addEventListener("click", () => {
  const open = $("nav").classList.toggle("open");
  $("burger").setAttribute("aria-expanded", open);
});

// Skroll paytida paydo bo‘lish
if ("IntersectionObserver" in window) {
  const watcher = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); watcher.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll(".section").forEach(el => { el.classList.add("fade"); watcher.observe(el); });
}

// Forma tekshiruvi
const form = $("form");
if (form) {
  const rules = {
    name: [v => v.length >= 2, "Ismingizni kiriting (kamida 2 harf)."],
    phone: [v => /^\+998\d{9}$/.test(v.replace(/[\s()-]/g, "")), "+998 va 9 ta raqam kiriting."],
    message: [v => v.length >= 10, "Xabar kamida 10 belgidan iborat bo‘lsin."]
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;
    for (const [name, [test, message]] of Object.entries(rules)) {
      const field = form.elements[name];
      const ok = test(field.value.trim());
      field.nextElementSibling.textContent = ok ? "" : message;
      field.setAttribute("aria-invalid", !ok);
      if (!ok) valid = false;
    }
    if (valid) { form.reset(); showToast("Xabar tekshirildi. Demo rejimida yuborilmaydi."); }
    else showToast("Belgilangan maydonlarni to‘g‘rilang");
  });
}
