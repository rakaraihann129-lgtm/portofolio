/* ==========================================================
   Portofolio Raka Raihan Naylu Abror - JavaScript
   1. Efek mengetik pada hero
   2. Animasi bar kemampuan saat terlihat
   3. Filter proyek
   4. Validasi form kontak
   5. Menutup menu mobile & tahun footer
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Efek mengetik ---------- */
  const roles = ["web developer pemula", "mahasiswa yang suka belajar", "desainer antarmuka"];
  const typedEl = document.getElementById("typed");
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = roles[roleIndex];
    typedEl.textContent = current.slice(0, charIndex);

    if (!deleting && charIndex < current.length) {
      charIndex++;
      setTimeout(type, 80);
    } else if (!deleting) {
      deleting = true;
      setTimeout(type, 1600);
    } else if (charIndex > 0) {
      charIndex--;
      setTimeout(type, 40);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 400);
    }
  }

  // Hormati pengguna yang mematikan animasi
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typedEl.textContent = roles[0];
  } else {
    type();
  }

  /* ---------- 2. Animasi bar kemampuan ---------- */
  const skills = document.querySelectorAll(".skill");
  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const level = entry.target.dataset.level;
        entry.target.querySelector(".skill-bar").style.width = level + "%";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skills.forEach(skill => skillObserver.observe(skill));

  /* ---------- 3. Filter proyek ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;
      projectItems.forEach(item => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hide", !match);
      });
    });
  });

  /* ---------- 4. Validasi form kontak ---------- */
  const form = document.getElementById("contactForm");
  const formAlert = document.getElementById("formAlert");

  form.addEventListener("submit", event => {
    event.preventDefault();
    formAlert.classList.add("d-none");

    let valid = true;
    form.querySelectorAll("input, textarea").forEach(field => {
      const ok = field.checkValidity();
      field.classList.toggle("is-invalid", !ok);
      if (!ok) valid = false;
    });

    if (valid) {
      // Di sini data bisa dikirim ke server atau layanan email.
      formAlert.classList.remove("d-none");
      form.reset();
    }
  });

  // Hapus tanda error saat pengguna mulai memperbaiki isian
  form.querySelectorAll("input, textarea").forEach(field => {
    field.addEventListener("input", () => {
      if (field.checkValidity()) field.classList.remove("is-invalid");
    });
  });

  /* ---------- 5. Menu mobile & tahun footer ---------- */
  const menu = document.getElementById("navMenu");
  document.querySelectorAll("#navMenu .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
