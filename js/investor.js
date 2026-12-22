// Investor sahifasi: demo grafiklar, animatsiyali sonlar, forma
(() => {
  const names = ["Restoran", "Onlayn", "Kombolar", "Katering"];
  const inputs = [...document.querySelectorAll("#controls input")];
  const fmt = n => Math.round(n).toLocaleString("ru-RU") + " mln";
  let selected = 0;
  $("months").addEventListener("click", e => {
    const b = e.target.closest("[data-month]");
    if (!b) return;
    selected = Number(b.dataset.month);
    draw();
    $("months").children[selected].focus();
  });
  function draw() {
    inputs.forEach(i => $(i.id + "Out").textContent = i.value);
    const v = names.map((_, i) => Number($("s" + i).value));
    const sum = v.reduce((a, b) => a + b, 0);
    const spend = sum * $("cost").value / 100;
    $("bars").innerHTML = names.map((n, i) => `<div class="bar">${n}: ${v[i]} mln<i style="width:${v[i]}%"></i></div>`).join("");
    $("total3").textContent = fmt(sum);
    $("spend").textContent = fmt(spend);
    $("left").textContent = fmt(sum - spend);
    const months = [...Array(12)].map((_, m) => sum * (1 + $("growth").value / 100) ** m);
    const max = Math.max(...months, 1);
    $("months").innerHTML = months.map((y, m) => `<button type="button" data-month="${m}" aria-label="${m + 1}-oy: ${fmt(y)}" aria-pressed="${m === selected}"><i style="height:${y / max * 140}px"></i>${m + 1}</button>`).join("");
    $("mValue").textContent = fmt(months[selected]);
    $("mChange").textContent = selected ? "+" + fmt(months[selected] - months[selected - 1]) : "—";
    $("mYear").textContent = fmt(months.reduce((a, b) => a + b, 0));
    $("line").innerHTML = `<polyline fill="none" stroke="var(--terracotta)" stroke-width="3" points="${months.map((y, m) => `${8 + m * 27.6},${122 - y / max * 110}`).join(" ")}"/>`;
    $("last").textContent = "12-oy: " + fmt(months[11]) + " (DEMO)";
  }
  inputs.forEach(i => i.addEventListener("input", draw));
  $("reset").addEventListener("click", () => { inputs.forEach(i => i.value = i.defaultValue); draw(); });
  draw();

  const count = el => {
    const end = Number(el.dataset.count);
    let n = 0;
    el.textContent = n;
    const t = setInterval(() => { el.textContent = ++n; if (n >= end) clearInterval(t); }, 180);
  };
  const watch = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { count(e.target); watch.unobserve(e.target); }
  }));
  document.querySelectorAll("[data-count]").forEach(el => watch.observe(el));

  const rules = {
    fullname: [v => v.length >= 3, "Ism va familiyangizni kiriting."],
    email: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "To‘g‘ri email kiriting."],
    phone: [v => /^\+998\d{9}$/.test(v.replace(/[\s()-]/g, "")), "+998 va 9 ta raqam kiriting."],
    interest: [v => v !== "", "Yo‘nalishni tanlang."],
    message: [v => v.length >= 10, "Kamida 10 ta belgi yozing."]
  };
  $("partnerForm").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.target;
    let valid = true;
    Object.entries(rules).forEach(([name, [test, message]]) => {
      const field = form.elements[name];
      const ok = test(field.value.trim());
      field.parentElement.querySelector("small").textContent = ok ? "" : message;
      field.setAttribute("aria-invalid", !ok);
      if (!ok) valid = false;
    });
    if (valid) { form.reset(); showToast("Demo: ma’lumot to‘g‘ri, lekin hech qayerga yuborilmadi."); }
  });
})();
