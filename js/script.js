(() => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".primary-nav");
  const navLinks = navigation.querySelectorAll("a");

  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.querySelectorAll(".gallery-card img").forEach((image) => {
    const card = image.closest(".gallery-card");
    const markMissing = () => {
      card.classList.remove("image-loaded");
      card.disabled = true;
      card.setAttribute("aria-disabled", "true");
    };
    image.addEventListener("load", () => {
      card.classList.add("image-loaded");
      card.disabled = false;
      card.removeAttribute("aria-disabled");
    });
    image.addEventListener("error", markMissing);
    if (image.complete) {
      if (image.naturalWidth > 0) {
        card.classList.add("image-loaded");
      } else {
        markMissing();
      }
    }
  });

  const workshopImage = document.querySelector(".intro-image img");
  workshopImage.addEventListener("error", () => {
    workshopImage.closest(".image-frame").classList.add("image-missing");
  });
  if (workshopImage.complete && workshopImage.naturalWidth === 0) {
    workshopImage.closest(".image-frame").classList.add("image-missing");
  }
  document.querySelectorAll(".service-image img").forEach((image) => {
    const frame = image.closest(".service-image");
    image.addEventListener("load", () => frame.classList.add("image-loaded"));
    image.addEventListener("error", () => frame.classList.add("image-missing"));
    if (image.complete) {
      frame.classList.toggle("image-loaded", image.naturalWidth > 0);
      frame.classList.toggle("image-missing", image.naturalWidth === 0);
    }
  });

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");
  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (!card.classList.contains("image-loaded")) return;
      lightboxImage.src = card.dataset.image;
      lightboxImage.alt = card.dataset.alt;
      lightboxCaption.textContent = card.dataset.alt;
      lightbox.showModal();
    });
  });

  const closeLightbox = () => {
    lightbox.close();
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
    lightboxCaption.textContent = "";
  };
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  lightbox.addEventListener("close", () => {
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";
  });

  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
})();
