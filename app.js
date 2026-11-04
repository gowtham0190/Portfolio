const toast = document.querySelector(".toast");
let toastTimer;

function announce(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  nav.classList.toggle("open", open);
}

menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

// Mark the nav link for the section currently in view.
const spyLinks = [...nav.querySelectorAll('a[href^="#"]')];
const spyIds = ["experience", "projects", "education", "about", "toolkit", "contact"];
const spySections = spyIds.map((id) => document.getElementById(id)).filter(Boolean);
if ("IntersectionObserver" in window && spySections.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      spyLinks.forEach((link) => link.removeAttribute("aria-current"));
      const match = spyLinks.find((link) => link.hash === `#${entry.target.id}` && !link.classList.contains("nav-contact"));
      if (match) match.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  spySections.forEach((section) => spy.observe(section));
}

document.querySelector("#copy-email").addEventListener("click", async (event) => {
  const email = "dvsgowtham@gmail.com";
  try {
    await navigator.clipboard.writeText(email);
    event.currentTarget.innerHTML = "Copied! <span>✓</span>";
    announce("Email address copied");
  } catch {
    const field = document.createElement("textarea");
    field.value = email;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    announce(copied ? "Email address copied" : email);
  }
  setTimeout(() => { event.currentTarget.innerHTML = "Copy email <span>⧉</span>"; }, 2200);
});

// Reveal portfolio cards as they enter view, while keeping the page usable without JS.
document.documentElement.classList.add("js");
const revealItems = document.querySelectorAll(".experience-card, .project-card, .education-card, .about-block, .tool-group");
revealItems.forEach((item) => item.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${(index % 3) * 75}ms`);
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("in-view"));
}
