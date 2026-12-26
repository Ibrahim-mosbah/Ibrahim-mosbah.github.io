// Theme Toggle (Light Mode Default + Persistent Dark Mode)
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const sunIcon = document.getElementById("sunIcon");
const moonIcon = document.getElementById("moonIcon");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("ibrahim-theme", theme);
  if (sunIcon && moonIcon) {
    sunIcon.style.display = theme === "dark" ? "block" : "none";
    moonIcon.style.display = theme === "dark" ? "none" : "block";
  }
}

const savedTheme = localStorage.getItem("ibrahim-theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

// Mobile Navigation Drawer
const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Project Category Filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.dataset.filter;

    projectCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      if (cat === "all" || cats.includes(cat)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Copy Email Helper
const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("ibrahim.mosbah77@gmail.com");
      const orig = copyEmailBtn.textContent;
      copyEmailBtn.textContent = "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = orig;
      }, 1800);
    } catch {
      window.location.href = "mailto:ibrahim.mosbah77@gmail.com";
    }
  });
}

// Direct Contact Form via FormSubmit.co (AJAX)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "";
    const origText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    const formData = new FormData(contactForm);
    try {
      const res = await fetch("https://formsubmit.co/ajax/ibrahim.mosbah77@gmail.com", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      if (res.ok) {
        formStatus.className = "form-status success";
        formStatus.textContent = "Message sent successfully! Thank you for reaching out — I will reply shortly.";
        contactForm.reset();
      } else {
        throw new Error("Request failed");
      }
    } catch {
      formStatus.className = "form-status error";
      formStatus.textContent = "Could not send automatically. Please email me directly at ibrahim.mosbah77@gmail.com.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
  });
}

// Smooth Scroll Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
