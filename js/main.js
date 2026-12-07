(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];

  const CONTACT_EMAIL = "abd.alrahman.reda.1463@gmail.com";

  /* ---------- Theme toggle ---------- */
  function initThemeToggle() {
    const button = $("#theme-toggle");
    if (!button) return;
    const root = document.documentElement;

    const sync = () =>
      button.setAttribute(
        "aria-pressed",
        String(root.classList.contains("dark")),
      );
    sync();

    button.addEventListener("click", () => {
      const isDark = root.classList.toggle("dark");
      sync();
      try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
      } catch (_) {
        /* ignore */
      }
    });
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    const toggle = $("#mobile-menu-toggle");
    const menu = $("#mobile-menu");
    const icon = $("#mobile-menu-icon");
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Close mobile menu" : "Open mobile menu",
      );
      if (icon) {
        const use = icon.querySelector("use");
        if (use) use.setAttribute("href", open ? "#i-x" : "#i-menu");
      }
    };

    toggle.addEventListener("click", () =>
      setOpen(toggle.getAttribute("aria-expanded") !== "true"),
    );
    $$(".mobile-menu-link", menu).forEach((link) =>
      link.addEventListener("click", () => setOpen(false)),
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
    document.addEventListener("click", (e) => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (toggle.contains(e.target) || menu.contains(e.target)) return;
      setOpen(false);
    });
    window
      .matchMedia("(min-width: 1024px)")
      .addEventListener("change", (e) => e.matches && setOpen(false));
  }

  /* ---------- Highlight the nav link of the section in view ---------- */
  function initActiveNav() {
    const links = $$(".nav-link");
    const sections = links
      .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
      .filter(Boolean);
    if (!sections.length) return;

    // Fixed header (80px) + a little breathing room
    const OFFSET = 120;
    let ticking = false;

    const update = () => {
      ticking = false;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= OFFSET) current = section;
      }
      // Short last section can never reach the top: activate it at page bottom
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1];

      links.forEach((a) => {
        if (a.getAttribute("href") === `#${current.id}`) {
          a.setAttribute("aria-current", "page");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------- Skills filter ---------- */
  function initSkillFilter() {
    const container = $("#skill-filter-container");
    const cards = $$("#skills-grid .skill-card");
    if (!container) return;

    container.addEventListener("click", (e) => {
      const button = e.target.closest("[data-filter]");
      if (!button) return;
      const filter = button.dataset.filter;

      $$("[data-filter]", container).forEach((b) =>
        b.setAttribute("aria-pressed", String(b === button)),
      );
      cards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  }

  /* ---------- Contact form (opens the visitor's mail app) ---------- */
  function initContactForm() {
    const form = $("#contact-form");
    const feedback = $("#form-feedback");
    if (!form) return;
    let timer;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { name, email, subject, message } = form.elements;
      const subjectText = subject.options[subject.selectedIndex].text.trim();
      const body = `Name: ${name.value.trim()}\nEmail: ${email.value.trim()}\n\n${message.value.trim()}`;

      window.location.href =
        `mailto:${CONTACT_EMAIL}` +
        `?subject=${encodeURIComponent(subjectText)}` +
        `&body=${encodeURIComponent(body)}`;

      form.reset();
      if (feedback) {
        feedback.classList.remove("hidden");
        clearTimeout(timer);
        timer = setTimeout(() => feedback.classList.add("hidden"), 6000);
      }
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- Header avatar: fall back to initials if the photo is missing ---------- */
  function initAvatar() {
    document.querySelectorAll("[data-avatar], [data-portrait]").forEach((img) => {
      const box = img.closest(".avatar, .portrait");
      if (!box) return;
      const fail = () => box.classList.add("is-missing");
      if (img.complete && img.naturalWidth === 0) fail();
      img.addEventListener("error", fail);
    });
  }

  initThemeToggle();
  initMobileMenu();
  initActiveNav();
  initSkillFilter();
  initContactForm();
  initYear();
  initAvatar();
})();
