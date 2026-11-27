
/* ==========================
   MENÚ PARA CELULAR
========================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );
});

/* Cerrar menú al seleccionar una sección */

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-label", "Abrir menú");
    });
});

/* ==========================
   ANIMACIÓN AL DESPLAZARSE
========================== */

const sections = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});

/* ==========================
   AÑO AUTOMÁTICO DEL FOOTER
========================== */

const footerText = document.querySelector(".footer-bottom p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} La Historia | Proyecto Escolar`;
}
