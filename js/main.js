// Interaksi umum website
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const themeButton = document.querySelector(".theme-toggle");

  // Menu mobile
  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Dark mode tersimpan di browser
  const savedTheme = localStorage.getItem("naila-theme");
  if (savedTheme === "dark") document.body.classList.add("dark");
  updateThemeIcon();
  themeButton?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("naila-theme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeIcon();
  });
  function updateThemeIcon() {
    if (themeButton) themeButton.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
  }

  // Tahun footer otomatis
  document.querySelectorAll(".year").forEach(el => el.textContent = new Date().getFullYear());

  // Filter project
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectEntries = document.querySelectorAll(".project-entry");
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      projectEntries.forEach(card => {
        card.hidden = !(filter === "all" || card.dataset.category === filter);
      });
    });
  });

  // Form contact membuka aplikasi email (tanpa backend)
  const contactForm = document.querySelector("#contactForm");
  contactForm?.addEventListener("submit", event => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const recipient = "rfnaila8@gmail.com";
    const subject = encodeURIComponent(`Pesan portofolio dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
});
