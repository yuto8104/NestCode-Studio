const variantStyles = {
  warm: "design-warm.css",
  minimal: "design-minimal.css",
  dark: "design-dark.css"
};
const variantName = new URLSearchParams(window.location.search).get("theme");
const variantLink = document.querySelector("#design-variant");

if (variantLink && variantName && variantStyles[variantName]) {
  variantLink.setAttribute("href", variantStyles[variantName]);
  document.documentElement.dataset.theme = variantName;
}

const ctaButtons = document.querySelectorAll(".js-cta-button");
const feedback = document.querySelector(".cta-feedback");

ctaButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("is-clicked");

    if (feedback) {
      feedback.textContent = "ありがとうございます。応募・面談用の連絡先を開きます。";
    }

    window.setTimeout(() => {
      button.classList.remove("is-clicked");
    }, 700);
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    const target = targetId ? document.querySelector(targetId) : null;

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) {
      return;
    }

    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.removeAttribute("open");
      }
    });
  });
});

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
