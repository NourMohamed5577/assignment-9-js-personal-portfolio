// ^ Write your JavaScript code here
document.addEventListener("DOMContentLoaded", () => {

  // 1. Dark Mode / Light Mode
  const themeBtn = document.getElementById("theme-toggle-button");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");

      const isDark = document.documentElement.classList.contains("dark");

      themeBtn.setAttribute("aria-pressed", isDark);
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "تفعيل الوضع النهاري" : "تفعيل الوضع الليلي"
      );

      localStorage.setItem("portfolioTheme", isDark ? "dark" : "light");
    });
  }

  // Restore Theme
  const savedTheme = localStorage.getItem("portfolioTheme");

  if (savedTheme) {
    document.documentElement.classList.toggle(
      "dark",
      savedTheme === "dark"
    );
  }

  // 2. Smooth Navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // 3. Active Navigation
  const sections = document.querySelectorAll("main section");
  const navLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 180) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${current}`
      );
    });
  });

  // 4. Mobile Menu
  const menuBtn = document.getElementById("menuBtn");
  const navLinksContainer = document.getElementById("navLinks");

  if (menuBtn && navLinksContainer) {
    menuBtn.addEventListener("click", () => {
      navLinksContainer.classList.toggle("show");
    });
  }

  // 5. Counter Animation
  const counters = document.querySelectorAll(".counter");

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = Number(counter.dataset.target);

        if (!target) return;

        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 60));

        const timer = setInterval(() => {
          current += increment;

          if (current >= target) {
            current = target;
            clearInterval(timer);
          }

          counter.textContent = current;
        }, 30);

        counterObserver.unobserve(counter);
      }
    });
  });

  counters.forEach(counter => counterObserver.observe(counter));

  // 6. Project Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const show =
          filter === "all" ||
          card.dataset.category === filter;

        card.style.display = show ? "" : "none";
      });
    });
  });

  // 7. Back To Top
  const backToTop = document.querySelector(
    ".scroll-top, #backToTop"
  );

  if (backToTop) {
    backToTop.addEventListener("click", e => {
      e.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // 8. Contact Form
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();

      const name = document.getElementById("clientName")?.value.trim();
      const feedback = document.getElementById("formFeedback");

      if (!name) {
        alert("من فضلك اكتب اسمك");
        return;
      }

      if (feedback) {
        feedback.textContent =
          `شكراً يا ${name}! تم تجهيز رسالتك.`;
      }

      contactForm.reset();
    });
  }

  // 9. Scroll Reveal Animation
  const revealElements = document.querySelectorAll(
    "section, .skill-card, .project-card, .stat-box"
  );

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 10. Console Welcome
  console.log("%c Welcome to My Portfolio! ",
    "background:#8b5cf6;color:white;font-size:18px;padding:10px;"
  );

});