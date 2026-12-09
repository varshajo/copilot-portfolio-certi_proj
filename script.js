// Toggle mobile navigation menu
function toggleMenu() {
  const navMenu = document.getElementById("primary-nav");
  const menuBtn = document.getElementById("menu-toggle");
  const isOpen = navMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
}

// Filter project cards by category
function filterProjects(category) {
  const cards = document.querySelectorAll(".project-card");
  cards.forEach((card) => {
    const matches = category === "all" || card.dataset.category === category;
    card.style.display = matches ? "block" : "none";
  });
}

// Open lightbox modal for project image
function openLightbox(src, altText) {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  lightboxImg.src = src;
  lightboxImg.alt = altText;
  lightboxCaption.textContent = altText;
  lightbox.hidden = false;
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.hidden = true;
}

// Validate individual form field
function validateField(input, errorEl, message) {
  const value = input.value.trim();
  if (!value) {
    errorEl.textContent = message;
    return false;
  }
  if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    errorEl.textContent = "Please enter a valid email address.";
    return false;
  }
  errorEl.textContent = "";
  return true;
}

document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu button
  const menuBtn = document.getElementById("menu-toggle");
  menuBtn.addEventListener("click", toggleMenu);

  // Smooth scrolling for navigation links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth" });
        document.getElementById("primary-nav").classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  });

  // Project category filter buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filterProjects(btn.dataset.category);
    });
  });

  // Lightbox image click and close handlers
  document.querySelectorAll(".project-img").forEach((img) => {
    img.addEventListener("click", () => openLightbox(img.src, img.alt));
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Real-time contact form validation
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const messageError = document.getElementById("message-error");
  const formStatus = document.getElementById("form-status");

  nameInput.addEventListener("input", () =>
    validateField(nameInput, nameError, "Name is required.")
  );
  emailInput.addEventListener("input", () =>
    validateField(emailInput, emailError, "Email is required.")
  );
  messageInput.addEventListener("input", () =>
    validateField(messageInput, messageError, "Message cannot be empty.")
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const isNameValid = validateField(nameInput, nameError, "Name is required.");
    const isEmailValid = validateField(emailInput, emailError, "Email is required.");
    const isMessageValid = validateField(messageInput, messageError, "Message cannot be empty.");

    if (isNameValid && isEmailValid && isMessageValid) {
      formStatus.textContent = "Thank you! Your message has been validated and sent.";
      form.reset();
    } else {
      formStatus.textContent = "";
    }
  });
});