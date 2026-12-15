(() => {
  const $ = (s) => document.querySelector(s);
  const modal = $("#product-modal");
  const form = $("#order-form");
  let selected = null;
  let intent = null;

  $("#year").textContent = new Date().getFullYear();

  const categoryButtons = document.querySelectorAll(".category-open");
  categoryButtons.forEach(button => button.addEventListener("click", () => {
    const category = window.AROMA_CATALOGO.categories[button.dataset.category];
    selected = { name: category.title, description: category.description, includes: category.includes };
    $("#modal-title").textContent = category.title;
    $("#modal-description").textContent = category.description;
    $("#modal-includes").textContent = category.includes;
    $("#modal-eyebrow").textContent = "LINHAS AROMA DE CAFÉ";
    $("#own-order").textContent = "Minha manhã especial";
    $("#gift-order").textContent = "Presentear com amor";
    form.hidden = true;
    $(".choice-buttons").hidden = false;
    $("#recipient-wrap").hidden = true;
    $("#buyer-name").value = "";
    $("#recipient-name").value = "";
    $("#gift-message").value = "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }));

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  $("#modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

  function showForm(gift) {
    intent = gift ? "presente" : "compra própria";
    $(".choice-buttons").hidden = true;
    form.hidden = false;
    $("#recipient-wrap").hidden = !gift;
    $("#recipient-name").required = gift;
    $("#buyer-name").focus();
  }
  $("#own-order").addEventListener("click", () => showForm(false));
  $("#gift-order").addEventListener("click", () => showForm(true));
  $("#back-choices").addEventListener("click", () => {
    form.hidden = true;
    $(".choice-buttons").hidden = false;
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const buyer = $("#buyer-name").value.trim();
    const recipient = $("#recipient-name").value.trim();
    const message = $("#gift-message").value.trim();
    let text = `Olá! Meu nome é ${buyer}. Tenho interesse em: ${selected.name}.`;
    if (intent === "presente") {
      text += ` Quero presentear ${recipient}.`;
      text += message ? ` Mensagem para o cartão: "${message}".` : " Não desejo adicionar mensagem personalizada ao cartão.";
    } else {
      text += " O pedido é para mim.";
    }
    text += " Gostaria de conversar sobre as opções disponíveis e combinar endereço, horário de entrega e eventual taxa de deslocamento.";
    window.AromaWhatsApp.open(text);
  });

  $("#contact-whatsapp").addEventListener("click", () => {
    window.AromaWhatsApp.open("Olá! Gostaria de conhecer as opções de cestas e presentes do Aroma de Café.");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const menu = $(".menu-toggle");
  menu.addEventListener("click", () => {
    const header = $(".site-header");
    const open = header.classList.toggle("menu-open");
    menu.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => $(".site-header").classList.remove("menu-open")));
})();