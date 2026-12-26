/* Narvaez Soluciones — interacciones */
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");

  // Efecto discreto en el encabezado al desplazarse.
  const actualizarHeader = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 20);
  };
  actualizarHeader();
  window.addEventListener("scroll", actualizarHeader, { passive: true });

  // Mostrar los bloques cuando entran en pantalla.
  const elementos = document.querySelectorAll(".reveal");
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reducirMovimiento) {
    const observador = new IntersectionObserver((entradas, observer) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observer.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12 });

    elementos.forEach((elemento) => observador.observe(elemento));
  } else {
    elementos.forEach((elemento) => elemento.classList.add("visible"));
  }

  // Año automático en el pie de página.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Evitar que un enlace interno intente buscar un destino inexistente.
  document.querySelectorAll('a[href^="#"]').forEach((enlace) => {
    enlace.addEventListener("click", (event) => {
      const selector = enlace.getAttribute("href");
      if (!selector || selector === "#") return;
      const destino = document.querySelector(selector);
      if (destino) {
        event.preventDefault();
        destino.scrollIntoView({
          behavior: reducirMovimiento ? "auto" : "smooth",
          block: "start"
        });
      }
    });
  });

  // Efecto de onda en botones, sin interferir con el envío del formulario.
  document.querySelectorAll("button.button").forEach((boton) => {
    boton.addEventListener("pointerdown", (event) => {
      const rect = boton.getBoundingClientRect();
      const onda = document.createElement("span");
      onda.className = "ripple";
      onda.style.left = `${event.clientX - rect.left}px`;
      onda.style.top = `${event.clientY - rect.top}px`;
      boton.appendChild(onda);
      window.setTimeout(() => onda.remove(), 650);
    });
  });
});
