/**
 * Script.js - Interatividade do Site de Receita
 * Projeto: Bolo de Cenoura com Cobertura de Chocolate
 */

document.addEventListener("DOMContentLoaded", function () {
  // ================================================
  // EVENT LISTENER - BOTÃO PRINCIPAL
  // ================================================
  const btnPrepare = document.getElementById("prepareBtn");

  if (btnPrepare) {
    btnPrepare.addEventListener("click", function () {
      alert("Bom apetite! Prepare o café!");
    });

    // Adiciona efeito visual extra
    btnPrepare.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05)";
    });

    btnPrepare.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)";
    });
  }

  // ================================================
  // SMOOTH SCROLL - NAVEGAÇÃO
  // ================================================
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#") {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // ================================================
  // LAZY LOADING - IMAGEM (Future enhancement)
  // ================================================
  const img = document.querySelector(".recipe-image");
  if (img && "IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const image = entry.target;
          // Você pode adicionar lógica de carregamento aqui
          observer.unobserve(image);
        }
      });
    });
    imageObserver.observe(img);
  }

  // ================================================
  // ANALYTICS - Log quando o site é aberto (opcional)
  // ================================================
  console.log(
    "%c🎂 Bem-vindo ao site de Receita de Bolo de Cenoura!",
    "color: #FF8C00; font-size: 16px; font-weight: bold;",
  );
  console.log(
    "%cDesenvolvido com HTML5, CSS3 e JavaScript vanilla.",
    "color: #8B4513; font-size: 12px;",
  );
});

// ================================================
// FUNCIONALIDADE - COPIAR RECEITA (Future)
// ================================================
function copyRecipe() {
  const recipeText = document.body.innerText;
  navigator.clipboard
    .writeText(recipeText)
    .then(() => {
      alert("Receita copiada para a área de transferência!");
    })
    .catch(() => {
      alert("Erro ao copiar a receita.");
    });
}

// Funções globais para possível uso em HTML
window.copyRecipe = copyRecipe;
