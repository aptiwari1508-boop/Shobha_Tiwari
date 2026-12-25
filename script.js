document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });


  // Smooth in-page movement with a consistent offset below the sticky header.
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", event => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      });
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  document.getElementById("printProfile").addEventListener("click", () => {
    window.print();
  });

  // The first uploaded image is also used as the hero portrait.
  const uploadInput = document.getElementById("galleryUpload");
  const slots = [
    document.getElementById("galleryMain"),
    document.getElementById("gallerySideOne"),
    document.getElementById("gallerySideTwo")
  ];

  uploadInput.addEventListener("change", event => {
    const files = Array.from(event.target.files || []).filter(file => file.type.startsWith("image/")).slice(0, 3);
    files.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = loadEvent => {
        const slot = slots[index];
        if (!slot) return;
        const image = slot.querySelector(".gallery-image");
        const placeholder = slot.querySelector(".gallery-placeholder");
        image.src = loadEvent.target.result;
        image.classList.remove("hidden");
        placeholder.classList.add("hidden");

        if (index === 0) {
          const heroImage = document.getElementById("heroPortrait");
          heroImage.src = loadEvent.target.result;
          heroImage.classList.remove("hidden");
          document.getElementById("heroImagePlaceholder").classList.add("hidden");
        }
      };
      reader.readAsDataURL(file);
    });
  });

  // Subtle reveal on scroll, with a safe fallback for reduced-motion users.
  const revealTargets = document.querySelectorAll(
    ".section-heading, .about-aside, .about-content, .timeline-item, .education-card, .skill-row, .gallery-slot, .contact-detail"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach(element => element.classList.add("reveal-pending"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(element => observer.observe(element));
  }
});
