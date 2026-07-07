// Auto-initialize current year in footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// scroll-spy: highlight the nav item for the section in view
const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = "#" + e.target.id;
          navLinks.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === id)
          );
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((s) => spy.observe(s));
} else if (navLinks[0]) {
  navLinks[0].classList.add("active");
}

// subtle reveal on scroll (no-JS safe: defaults to visible)
const revealTargets = document.querySelectorAll(
  ".prose, .entry, .metrics, .proof-grid, .skills__row, .funnel, .quote, .contact__links"
);

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}

// stagger reveal among siblings sharing a parent, so groups cascade in
const groupSelectors = [".entries", ".skills", ".quotes"];
groupSelectors.forEach((sel) => {
  document.querySelectorAll(sel).forEach((group) => {
    Array.from(group.children).forEach((child, i) => {
      if (child.classList.contains("reveal")) {
        child.style.transitionDelay = Math.min(i * 0.06, 0.3) + "s";
      }
    });
  });
});

// Email: open the user's mail app and copy the address with a toast
function showToast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2400);
}

document.querySelectorAll(".email-link").forEach((a) => {
  a.addEventListener("click", () => {
    const email = a.dataset.email || "hello@denisai.online";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast("Copied " + email)).catch(() => {});
    }
  });
});
