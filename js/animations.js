// Animasi menggunakan Motion untuk JavaScript (motion.dev).
// File ini memakai CDN ESM, jadi perlu koneksi internet saat halaman dibuka.
import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  // Animasi masuk saat halaman pertama kali dibuka
  const pageContent = document.querySelector("main");
  if (pageContent) {
    animate(pageContent,
      { opacity: [0, 1], y: [18, 0] },
      { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
    );
  }

  // Elemen muncul ketika masuk area layar
  inView(".project-card, .skill-item, .fact, .contact-detail, .about-copy", (element) => {
    animate(element,
      { opacity: [0, 1], y: [22, 0] },
      { duration: 0.55, delay: 0.04, ease: "ease-out" }
    );
  });

  // Hero tampil berurutan
  const heroItems = document.querySelectorAll(".hero-copy > *");
  if (heroItems.length) {
    animate(heroItems,
      { opacity: [0, 1], y: [15, 0] },
      { delay: stagger(0.09), duration: 0.55, ease: "ease-out" }
    );
  }

  // Floating card bergerak perlahan
  const profileCard = document.querySelector(".profile-card");
  if (profileCard) {
    animate(profileCard,
      { y: [0, -9, 0], rotate: [3, 1, 3] },
      { duration: 4, repeat: Infinity, ease: "ease-in-out" }
    );
  }
}

// Transisi antar dokumen menggunakan View Transition API bila didukung browser.
// CSS fallback tetap memberikan efek fade untuk browser yang belum mendukungnya.
document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !link.href || link.target === "_blank") return;
  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin) return;
  if (!destination.pathname.endsWith(".html")) return;
  if (destination.pathname === window.location.pathname && !destination.hash) return;
  if (document.startViewTransition) {
    // Browser menjalankan transisi lintas dokumen melalui @view-transition di CSS.
    // Navigasi normal tetap dipakai agar setiap halaman punya URL sendiri.
  }
});
