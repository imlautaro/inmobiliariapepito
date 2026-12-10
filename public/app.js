(function () {
  const cfg = window.INMOBILIARIA_CONFIG || {};

  // Aplicar datos de config.js en los elementos marcados del HTML
  document.querySelectorAll("[data-config-text]").forEach((el) => {
    const key = el.getAttribute("data-config-text");
    if (cfg[key]) el.textContent = cfg[key];
  });

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (key === "email" && cfg.email) {
      el.setAttribute("href", `mailto:${cfg.email}`);
    } else if (key === "telefono" && cfg.telefonoHref) {
      el.setAttribute("href", `tel:${cfg.telefonoHref}`);
    } else if (cfg[key]) {
      el.setAttribute("href", cfg[key]);
    }
  });

  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Formulario de consulta -> abre cliente de correo con el mensaje preparado
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nombre = (document.getElementById("nombre")?.value || "").trim();
      const motivo = (document.getElementById("motivo")?.value || "Consulta general").trim();
      const mensaje = (document.getElementById("mensaje")?.value || "").trim();
      const email = cfg.email || "contacto@inmobiliariapepito.com";

      const subject = encodeURIComponent(`Consulta web (${motivo}) - ${nombre || "Cliente"}`);
      const body = encodeURIComponent(
        [
          `Hola Inmobiliaria Pepito, soy ${nombre || "un cliente"}.`,
          `Motivo: ${motivo}.`,
          mensaje ? `Detalle: ${mensaje}` : ""
        ]
          .filter(Boolean)
          .join("\n")
      );

      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.textContent = `Se preparó tu consulta para enviar a ${email}.`;
      }
    });
  }
})();
