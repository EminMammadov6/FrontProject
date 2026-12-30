document.querySelector(".contact .social").innerHTML = socialLinks();
const contactForm = document.querySelector("#contact-form");
const messageField = contactForm.elements.message;
messageField.addEventListener("input", () => {
  messageField.setCustomValidity(messageField.value.trim() ? "" : "Please enter a message.");
});

contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const subject = encodeURIComponent(`Shop enquiry from ${fields.get("name").trim()}`);
  const body = encodeURIComponent(`${fields.get("message").trim()}\n\n${fields.get("name")}\n${fields.get("email")}`);
  contactForm.querySelector("[role=status]").textContent =
    "Send your draft in your email app. If it did not open, email christ@email.com.";
  location.href = `mailto:christ@email.com?subject=${subject}&body=${body}`;
});
