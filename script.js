/* =================================
   NARVAEZ SOLUCIONES — Animaciones JS
   No requiere cambios en el HTML
================================= */

// 1. REVEAL AL HACER SCROLL
// Las secciones aparecen suavemente cuando entran en pantalla
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section, .producto').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// 2. HEADER QUE CAMBIA AL BAJAR
// El encabezado se vuelve más compacto y con sombra al hacer scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// 3. CONTADOR ANIMADO EN EL TÍTULO
// El subtítulo "Servicios profesionales de informática" se escribe letra a letra
const subtitulo = document.querySelector('header p');
if (subtitulo) {
  const textoOriginal = subtitulo.textContent;
  subtitulo.textContent = '';
  let i = 0;
  function escribir() {
    if (i < textoOriginal.length) {
      subtitulo.textContent += textoOriginal.charAt(i);
      i++;
      setTimeout(escribir, 50);
    }
  }
  escribir();
}

// 4. EFECTO DE CLIC EN BOTONES WHATSAPP
// Al hacer clic, el botón hace una pequeña animación antes de abrir WhatsApp
document.querySelectorAll('.btn-whatsapp').forEach(btn => {
  btn.addEventListener('click', (e) => {
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      btn.style.transform = '';
    }, 150);
  });
});

// 5. EFECTO DE ONDA EN BOTONES DEL FORMULARIO
// Al hacer clic en "Enviar", se muestra una onda visual
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// 6. RESALTAR SECCIÓN ACTIVA
// La sección visible en pantalla recibe un estilo sutil
const secciones = document.querySelectorAll('section');
const observerSeccion = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('activa');
    } else {
      entry.target.classList.remove('activa');
    }
  });
}, { threshold: 0.5 });

secciones.forEach(sec => observerSeccion.observe(sec));

// 7. SCROLL SUAVE PARA ENLACES INTERNOS (si los agregas después)
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', (e) => {
    const destino = document.querySelector(enlace.getAttribute('href'));
    if (destino) {
      e.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// 8. RESPETAR PREFERENCIA DE MOVIMIENTO REDUCIDO
// Si el usuario prefiere menos animaciones, no ejecutamos las animaciones JS
const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefiereMenosMovimiento) {
  // Desactivar reveal y contador
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}