const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const revealSections = document.querySelectorAll(".reveal");
const progressBar = document.querySelector(".scroll-progress span");
const hero = document.querySelector(".hero");
const magneticItems = document.querySelectorAll(".magnetic");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const closeMenu = () => {
  navToggle.classList.remove("active");
  navMenu.classList.remove("open");
  document.body.classList.remove("menu-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation menu");
};

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");

  navToggle.classList.toggle("active", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu.classList.contains("open")) {
    closeMenu();
  }
});

const updateScrollProgress = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

  progressBar.style.width = `${Math.min(progress, 100)}%`;
};

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", () => {
  updateScrollProgress();

  if (window.innerWidth >= 768) {
    closeMenu();
  }
});
updateScrollProgress();

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const revealItems = entry.target.querySelectorAll(".reveal-item");

      revealItems.forEach((item, index) => {
        item.style.setProperty("--stagger-delay", `${index * 90}ms`);
        item.classList.add("is-visible");
      });

      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
  }
);

revealSections.forEach((section) => revealObserver.observe(section));

const activeSectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);

      navLinks.forEach((link) => link.classList.remove("active"));
      activeLink?.classList.add("active");
    });
  },
  {
    rootMargin: "-45% 0px -50% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => activeSectionObserver.observe(section));

if (!prefersReducedMotion.matches && hero) {
  hero.addEventListener(
    "pointermove",
    (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      hero.style.setProperty("--parallax-x", `${x * 18}px`);
      hero.style.setProperty("--parallax-y", `${y * 18}px`);
    },
    { passive: true }
  );

  hero.addEventListener("pointerleave", () => {
    hero.style.setProperty("--parallax-x", "0px");
    hero.style.setProperty("--parallax-y", "0px");
  });

  magneticItems.forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const bounds = item.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;

      item.style.setProperty("--mx", `${x * 0.12}px`);
      item.style.setProperty("--my", `${y * 0.12}px`);
    });

    item.addEventListener("pointerleave", () => {
      item.style.setProperty("--mx", "0px");
      item.style.setProperty("--my", "0px");
    });
  });
}
