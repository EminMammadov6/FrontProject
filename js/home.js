function setupSlides(selector, showSlide) {
  const buttons = document.querySelectorAll(`${selector} .dots button`);
  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      buttons.forEach(dot => dot.setAttribute("aria-pressed", dot === button));
      showSlide(index);
    });
  });
}

const hero = document.querySelector(".hero");
const heroSlides = hero.querySelectorAll(".hero-slide");
// Keep both captions visible during the fade so one can move out as the other moves in.
heroSlides[1].append(hero.querySelector(".hero-copy").cloneNode(true));

setupSlides(".hero", index => {
  heroSlides.forEach((slide, position) => {
    slide.classList.toggle("active", position === index);
    slide.inert = position !== index;
  });
});

// Let vertical gestures scroll the page and horizontal swipes change the slide.
let swipeStart;
hero.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.target.closest("button, a")) return;
  swipeStart = { x: event.clientX, y: event.clientY };
});
hero.addEventListener("pointercancel", () => { swipeStart = null; });
hero.addEventListener("pointerup", event => {
  if (!swipeStart || !event.isPrimary) return;
  const dx = event.clientX - swipeStart.x;
  const dy = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    hero.querySelector('.dots button[aria-pressed="false"]').click();
  }
});

const reviews = [
  [document.querySelector("blockquote").textContent, "Betty Moore"],
  ["We put the little Santa on our mantel. My son now moves him to a different spot every morning.", "James Miles"],
  ["The striped candle pair arrived in time for our family dinner. The red bows matched our napkins perfectly.", "Helen Foster"]
];

setupSlides(".reviews", index => {
  document.querySelector("blockquote").textContent = reviews[index][0];
  document.querySelector("figcaption").textContent = reviews[index][1];
});

document.querySelector(".newsletter form").addEventListener("submit", event => {
  event.preventDefault();
  const email = event.currentTarget.elements.email.value;
  const message = encodeURIComponent(`Please subscribe ${email} to the Christmas newsletter.`);
  document.querySelector(".newsletter .note").textContent = "Send the request in your email app to finish signing up.";
  location.href = `mailto:christ@email.com?subject=Newsletter&body=${message}`;
});
