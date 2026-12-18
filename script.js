const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("is-open");
  }
});

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".project-card").forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

const certificateToggle = document.querySelector(".certificate-toggle");
const extraCertificate = document.querySelector(".extra-certificate");

certificateToggle.addEventListener("click", () => {
  const isExpanded = certificateToggle.getAttribute("aria-expanded") === "true";
  certificateToggle.setAttribute("aria-expanded", String(!isExpanded));
  extraCertificate.hidden = isExpanded;
  certificateToggle.innerHTML = isExpanded
    ? 'Show all certifications (7) <span aria-hidden="true">⌄</span>'
    : 'Show less <span aria-hidden="true">⌃</span>';
});

const contactDialog = document.querySelector("#contact-dialog");
const contactDialogTitle = document.querySelector("#contact-dialog-title");
const contactDialogDescription = document.querySelector("#contact-dialog-description");
const emailDialogActions = document.querySelector("#email-dialog-actions");
const messageDialogActions = document.querySelector("#message-dialog-actions");

document.querySelectorAll("[data-contact-action]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const isEmail = link.dataset.contactAction === "email";
    contactDialogTitle.textContent = isEmail ? "Send an email?" : "Send a message?";
    contactDialogDescription.textContent = isEmail
      ? "Continue to Gmail to write and send your email."
      : "Continue to WhatsApp to send me a message.";
    emailDialogActions.hidden = !isEmail;
    messageDialogActions.hidden = isEmail;
    contactDialog.showModal();
  });
});

contactDialog.querySelector(".contact-dialog-cancel").addEventListener("click", () => {
  contactDialog.close();
});

contactDialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    contactDialog.close();
  }
});
