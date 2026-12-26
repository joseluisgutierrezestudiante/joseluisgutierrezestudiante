const projects = [
  {
    title: "Spotlight — Auto Prime",
    category: "api",
    tag: "API REST",
    description: "API de productos en ASP.NET Core con EF Core, MySQL, Cloudinary y 71 pruebas automatizadas. Incluye storefront con catálogo, carrito y checkout.",
    tech: ["C#", "ASP.NET", "MySQL", "Cloudinary"]
  },
  {
    title: "Fogón Artesano",
    category: "web",
    tag: "Sitio web",
    description: "Sitio de restaurante de autor con GSAP, menú de alérgenos, reservas, modo día/noche persistente y diseño responsive accesible.",
    tech: ["HTML", "CSS", "JS", "GSAP"]
  },
  {
    title: "Impulso JS",
    category: "web",
    tag: "Aprendizaje",
    description: "Ruta de JavaScript desde cero en español: 9 lecciones con video, laboratorio ejecutable, retos y progreso en localStorage.",
    tech: ["JavaScript", "localStorage", "HTML"]
  },
  {
    title: "DataGuard CLI",
    category: "cli",
    tag: "Utilidad",
    description: "CLI en Python para auditoría de archivos con hashes SHA-256, historial en SQLite y reportes JSON. Arquitectura por capas.",
    tech: ["Python", "SQLite", "SHA-256"]
  }
];

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";

  const filtered = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  filtered.forEach((p, index) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.style.transitionDelay = `${index * 0.1}s`;
    card.innerHTML = `
      <span class="project-tag">${p.tag}</span>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="project-tech">
        ${p.tech.map(t => `<span>${t}</span>`).join("")}
      </div>
    `;
    grid.appendChild(card);
  });
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();

/* Theme toggle */
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector(".icon");
const htmlEl = document.documentElement;

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  htmlEl.setAttribute("data-theme", savedTheme);
  themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";
}

themeToggle.addEventListener("click", () => {
  const isDark = htmlEl.getAttribute("data-theme") === "dark";
  htmlEl.setAttribute("data-theme", isDark ? "light" : "dark");
  localStorage.setItem("theme", isDark ? "light" : "dark");
  themeIcon.textContent = isDark ? "🌙" : "☀️";
});

/* Navbar hide/show on scroll */
let lastScroll = 0;
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  const current = window.scrollY;
  if (current > lastScroll && current > 100) {
    navbar.classList.add("hidden");
  } else {
    navbar.classList.remove("hidden");
  }
  lastScroll = current;
});

/* Scroll reveal */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

/* Contact form */
const form = document.getElementById("contact-form");
const message = document.getElementById("form-message");
const toast = document.getElementById("toast");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = "Enviando...";
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
    form.reset();
    message.textContent = "Mensaje enviado correctamente ✅";
    message.classList.add("show");
    toast.classList.add("show");
    setTimeout(() => {
      message.classList.remove("show");
      toast.classList.remove("show");
    }, 4000);
  }, 1200);
});

/* Scroll top */
const scrollTop = document.getElementById("scroll-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollTop.classList.add("show");
  } else {
    scrollTop.classList.remove("show");
  }
});
scrollTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* Year */
document.getElementById("year").textContent = new Date().getFullYear();
