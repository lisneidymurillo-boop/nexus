/* ============================================================================
   NEXUS FITNESS — Script principal
   ----------------------------------------------------------------------------
   Índice
   01. Utilidades
   02. Header: scroll y navegación móvil
   03. Enlace activo según la sección visible
   04. Animaciones de aparición (reveal)
   05. Contadores animados
   06. Cuenta atrás de la promoción
   07. Galería con lightbox
   08. Validación del formulario
   09. Detalles finales (año del footer)
============================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     01. UTILIDADES
  ========================================================================== */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const pad = (value) => String(value).padStart(2, "0");

  /* ==========================================================================
     02. HEADER: SCROLL Y NAVEGACIÓN MÓVIL
  ========================================================================== */
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");

  // Añade fondo sólido al header cuando se hace scroll
  const onScrollHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  // Menú móvil
  const openNav = () => {
    nav.classList.add("is-open");
    navToggle.classList.add("is-active");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Cerrar menú");
    document.body.classList.add("no-scroll");
  };

  const closeNav = () => {
    nav.classList.remove("is-open");
    navToggle.classList.remove("is-active");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
    document.body.classList.remove("no-scroll");
  };

  navToggle.addEventListener("click", () => {
    if (nav.classList.contains("is-open")) {
      closeNav();
    } else {
      openNav();
    }
  });

  // Cierra el menú al pulsar un enlace
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  // Cierra el menú con Escape o al volver al escritorio
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeNav();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1100) closeNav();
  });

  /* ==========================================================================
     03. ENLACE ACTIVO SEGÚN LA SECCIÓN VISIBLE
  ========================================================================== */
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const sections = Array.from(document.querySelectorAll("section[id]"));

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = "inicio";

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) currentId = section.id;
    });

    // Si estamos al final de la página, activa Contacto
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
      currentId = "contacto";
    }

    navLinks.forEach((link) => {
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === `#${currentId}`
      );
    });
  };

  updateActiveLink();
  window.addEventListener("scroll", updateActiveLink, { passive: true });

  /* ==========================================================================
     04. ANIMACIONES DE APARICIÓN (REVEAL)
  ========================================================================== */
  const revealElements = document.querySelectorAll(".reveal");

  // Retardo escalonado para elementos dentro de una misma cuadrícula
  document.querySelectorAll("[data-stagger]").forEach((group) => {
    group.querySelectorAll(".reveal").forEach((element, index) => {
      element.style.transitionDelay = `${index * 90}ms`;
    });
  });

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    // Sin soporte o con movimiento reducido: mostrar todo directamente
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  /* ==========================================================================
     05. CONTADORES ANIMADOS
  ========================================================================== */
  const counters = document.querySelectorAll("[data-counter]");

  const animateCounter = (element) => {
    const target = Number(element.dataset.counter) || 0;

    if (prefersReducedMotion) {
      element.textContent = target;
      return;
    }

    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cúbico
      element.textContent = Math.floor(eased * target);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = target;
      }
    };

    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach((counter) => {
      counter.textContent = counter.dataset.counter;
    });
  }

  /* ==========================================================================
     06. CUENTA ATRÁS DE LA PROMOCIÓN
     Finaliza el último día del mes en curso a las 23:59:59.
  ========================================================================== */
  const countdown = document.getElementById("countdown");

  if (countdown) {
    const daysEl = document.getElementById("cd-days");
    const hoursEl = document.getElementById("cd-hours");
    const minutesEl = document.getElementById("cd-minutes");
    const secondsEl = document.getElementById("cd-seconds");

    const now = new Date();
    const target = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59
    );

    let countdownTimer = null;

    const updateCountdown = () => {
      const diff = target - new Date();

      if (diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        clearInterval(countdownTimer);
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor(diff / 3600000) % 24;
      const minutes = Math.floor(diff / 60000) % 60;
      const seconds = Math.floor(diff / 1000) % 60;

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minutesEl.textContent = pad(minutes);
      secondsEl.textContent = pad(seconds);
    };

    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 1000);
  }

  /* ==========================================================================
     07. GALERÍA CON LIGHTBOX
  ========================================================================== */
  const galleryItems = Array.from(document.querySelectorAll(".gallery__item"));
  const lightbox = document.getElementById("lightbox");

  if (galleryItems.length && lightbox) {
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    let currentIndex = 0;
    let lastFocusedElement = null;

    const updateLightbox = () => {
      const item = galleryItems[currentIndex];
      const image = item.querySelector("img");

      lightboxImg.src = image.src;
      lightboxImg.alt = image.alt;
      lightboxCaption.textContent =
        item.dataset.caption || image.alt || "Galería Nexus Fitness";
    };

    const openLightbox = (index) => {
      currentIndex = index;
      lastFocusedElement = document.activeElement;
      updateLightbox();
      lightbox.hidden = false;
      document.body.classList.add("no-scroll");
      lightboxClose.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.classList.remove("no-scroll");

      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    };

    const showImage = (direction) => {
      currentIndex =
        (currentIndex + direction + galleryItems.length) % galleryItems.length;
      updateLightbox();
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener("click", () => openLightbox(index));
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () => showImage(-1));
    lightboxNext.addEventListener("click", () => showImage(1));

    // Cierra al hacer clic fuera de la imagen
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    // Navegación por teclado
    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;

      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showImage(-1);
      if (event.key === "ArrowRight") showImage(1);
    });
  }

  /* ==========================================================================
     08. VALIDACIÓN DEL FORMULARIO
     Formulario demostrativo: no envía datos a ningún servidor.
  ========================================================================== */
  const form = document.getElementById("contactForm");

  if (form) {
    const status = document.getElementById("formStatus");

    const validators = {
      nombre: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return "El nombre es obligatorio.";
        if (trimmed.length < 3) return "El nombre debe tener al menos 3 caracteres.";
        if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'.-]+$/.test(trimmed)) {
          return "El nombre solo puede contener letras y espacios.";
        }
        return "";
      },
      email: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return "El correo electrónico es obligatorio.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
          return "Ingresa un correo válido (ej. nombre@correo.com).";
        }
        return "";
      },
      telefono: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return "El teléfono es obligatorio.";
        const digits = trimmed.replace(/[\s()+-]/g, "");
        if (!/^\d{7,15}$/.test(digits)) {
          return "Ingresa un teléfono válido (entre 7 y 15 dígitos).";
        }
        return "";
      },
      servicio: (value) => {
        if (!value) return "Selecciona un servicio de interés.";
        return "";
      },
      mensaje: (value) => {
        const trimmed = value.trim();
        if (!trimmed) return "Cuéntanos brevemente tu objetivo.";
        if (trimmed.length < 10) return "El mensaje debe tener al menos 10 caracteres.";
        return "";
      },
      privacidad: (_value, input) => {
        if (!input.checked) return "Debes aceptar la política de privacidad.";
        return "";
      },
    };

    // Referencias a los campos y sus mensajes de error
    const fields = {};
    Object.keys(validators).forEach((name) => {
      fields[name] = form.elements[name];
    });

    const getWrapper = (input) =>
      input.closest(".field") || input.closest(".checkbox");

    const showError = (name, message) => {
      const input = fields[name];
      if (!input) return;

      const errorElement = form.querySelector(`[data-error-for="${name}"]`);
      const wrapper = getWrapper(input);

      if (message) {
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        if (wrapper) wrapper.classList.add("field--error");
        if (errorElement) errorElement.textContent = message;
      } else {
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
        if (wrapper) wrapper.classList.remove("field--error");
        if (errorElement) errorElement.textContent = "";
      }
    };

    const validateField = (name) => {
      const input = fields[name];
      if (!input) return true;

      const message = validators[name](input.value, input);
      showError(name, message);
      return message === "";
    };

    // Validación en vivo: al salir del campo y al corregir un error
    Object.keys(validators).forEach((name) => {
      const input = fields[name];
      if (!input) return;

      input.addEventListener("blur", () => validateField(name));
      input.addEventListener("change", () => {
        const wrapper = getWrapper(input);
        if (wrapper && wrapper.classList.contains("field--error")) {
          validateField(name);
        }
      });
      input.addEventListener("input", () => {
        const wrapper = getWrapper(input);
        if (wrapper && wrapper.classList.contains("field--error")) {
          validateField(name);
        }
      });
    });

    // Al enviar
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const fieldsAreValid = Object.keys(validators)
        .map((name) => validateField(name))
        .every(Boolean);

      if (!fieldsAreValid) {
        status.textContent = "Revisa los campos marcados en rojo antes de continuar.";
        status.className = "form__status is-error";

        const firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const submitButton = form.querySelector('button[type="submit"]');
      const originalContent = submitButton.innerHTML;

      submitButton.disabled = true;
      submitButton.textContent = "Enviando...";
      status.textContent = "";
      status.className = "form__status";

      // Simulación de envío (no hay servidor ni base de datos)
      window.setTimeout(() => {
        submitButton.disabled = false;
        submitButton.innerHTML = originalContent;

        form.reset();
        Object.keys(validators).forEach((name) => showError(name, ""));

        status.textContent =
          "¡Gracias! Hemos recibido tu solicitud. Te contactaremos en menos de 24 horas.";
        status.className = "form__status is-success";
      }, 1100);
    });

    // Oculta el mensaje de éxito cuando el usuario empieza a escribir de nuevo
    form.addEventListener("input", () => {
      if (status.classList.contains("is-success")) {
        status.textContent = "";
        status.className = "form__status";
      }
    });
  }

  /* ==========================================================================
     09. DETALLES FINALES
  ========================================================================== */
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
