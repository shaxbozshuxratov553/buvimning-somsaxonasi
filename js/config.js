// Havolalarni shu yerga yozing. Bo‘sh qolsa, tugma "hali sozlanmagan" deb aytadi.
const SITE_CONFIG = {
  whatsapp: "",   // faqat raqam WhatsApp’da ro‘yxatdan o‘tgan bo‘lsa: "https://wa.me/998992299236"
  telegram: "",   // "https://t.me/USERNAME"
  instagram: "",  // "https://instagram.com/USERNAME"
  facebook: ""
};
document.querySelectorAll("[data-social]").forEach(link => {
  const url = SITE_CONFIG[link.dataset.social];
  if (url) {
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
  } else {
    link.addEventListener("click", e => {
      e.preventDefault();
      showToast("Bu havola hali sozlanmagan");
    });
  }
});
