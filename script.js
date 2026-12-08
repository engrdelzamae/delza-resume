document.addEventListener("DOMContentLoaded", () => {
  // 1. Typewriter rotating subtitle
  const roles = [
    "Aspiring Software & Web Developer",
    "C++ & Algorithmic Problem Solver",
    "Responsive Front-End Designer",
  ];
  const typedEl = document.getElementById("typed-role");

  if (typedEl) {
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    const tick = () => {
      const current = roles[roleIdx];
      typedEl.textContent = isDeleting
        ? current.slice(0, charIdx - 1)
        : current.slice(0, charIdx + 1);

      charIdx += isDeleting ? -1 : 1;

      let delay = isDeleting ? 35 : 65;

      if (!isDeleting && charIdx === current.length) {
        isDeleting = true;
        delay = 1800;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 400;
      }

      setTimeout(tick, delay);
    };

    tick();
  }

  // 2. Scroll reveal animations with stagger
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
    observer.observe(item);
  });

  // 3. Top scroll progress bar & active navigation highlight
  const progressBar = document.querySelector(".scroll-progress");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("section[id]");

  const updateOnScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${(scrollTop / docHeight) * 100}%`;
    }

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 130) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", target === currentId);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  // 4. Copy-to-clipboard toast on email & phone chips
  const toast = document.getElementById("toast");
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  document.querySelectorAll("[data-copy]").forEach((chip) => {
    chip.addEventListener("click", async (e) => {
      e.preventDefault();
      const value = chip.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });
});
