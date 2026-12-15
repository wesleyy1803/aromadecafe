window.AromaWhatsApp = {
  ready() { return /^\d{12,13}$/.test(window.AROMA_CATALOGO.whatsapp || ""); },
  open(message) {
    if (!this.ready()) {
      const toast = document.getElementById("toast");
      toast.textContent = "O número oficial do WhatsApp ainda precisa ser configurado em js/catalogo.js.";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 4200);
      return;
    }
    const url = "https://wa.me/" + window.AROMA_CATALOGO.whatsapp + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }
};