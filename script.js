document.addEventListener("DOMContentLoaded", () => {
  feather.replace();

  // Fundo animado
  VANTA.NET({
    el: "#vanta-bg",
    mouseControls: true,
    touchControls: true,
    color: 0x013856,
    backgroundColor: 0xffffff,
    points: 12.0,
    maxDistance: 22.0,
    spacing: 18.0,
  });

  // LGPD
  const checkbox = document.getElementById("lgpd-consent");
  const submitBtn = document.getElementById("submit-btn");
  checkbox.addEventListener("change", () => {
    submitBtn.disabled = !checkbox.checked;
  });
// ===== FORMULÁRIO DE SUCESSO =====
const form = document.querySelector(".form-elegante");
const successMessage = document.getElementById("success-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Simula envio (você pode integrar com back-end depois)
  setTimeout(() => {
    successMessage.classList.remove("hidden");
    feather.replace(); // para atualizar o ícone

    // Reseta formulário
    form.reset();
    submitBtn.disabled = true;

    // Oculta a mensagem após 5 segundos
    setTimeout(() => {
      successMessage.classList.add("hidden");
    }, 5000);
  }, 1000);
});



  // Scroll suave
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });
});

// ===== HEADER SCROLL SHADOW =====
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ===== MENU MOBILE =====
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});
