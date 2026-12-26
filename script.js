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
    themeToggle.classList.remove("spin");
    void themeToggle.offsetWidth;
    themeToggle.classList.add("spin");
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

// Smooth Ripple Micro-Interaction on Buttons & Filter Tabs
document.querySelectorAll(".btn, .filter-btn").forEach((el) => {
  el.addEventListener("click", function (e) {
    const rect = this.getBoundingClientRect();
    const span = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    span.className = "ripple";
    span.style.width = span.style.height = `${size}px`;
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    this.appendChild(span);
    setTimeout(() => span.remove(), 600);
  });
});

// Top Scroll Progress Bar
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  if (!scrollProgress) return;
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}, { passive: true });

// Interactive Subtle Neural-Network Graphic Canvas behind Hero
const heroCanvas = document.getElementById("heroCanvas");
if (heroCanvas) {
  const ctx = heroCanvas.getContext("2d");
  let w, h, nodes = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    const rect = heroCanvas.parentElement.getBoundingClientRect();
    w = heroCanvas.width = rect.width;
    h = heroCanvas.height = rect.height;
    const count = Math.min(48, Math.max(22, Math.floor((w * h) / 22000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: 1.6 + Math.random() * 1.4,
    }));
  }

  heroCanvas.parentElement.addEventListener("mousemove", (e) => {
    const rect = heroCanvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  heroCanvas.parentElement.addEventListener("mouseleave", () => {
    mouse.x = mouse.y = -9999;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const isDark = root.getAttribute("data-theme") === "dark";
    const nodeColor = isDark ? "rgba(56, 189, 248, 0.42)" : "rgba(29, 78, 216, 0.28)";
    const lineRGB = isDark ? "56, 189, 248" : "29, 78, 216";

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      const mdx = mouse.x - a.x;
      const mdy = mouse.y - a.y;
      const md = Math.hypot(mdx, mdy);
      if (md < 140 && md > 1) {
        a.x -= (mdx / md) * 0.6;
        a.y -= (mdy / md) * 0.6;
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 135) {
          const alpha = (1 - d / 135) * (isDark ? 0.22 : 0.14);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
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
        card.classList.remove("hidden", "filter-enter");
        void card.offsetWidth;
        card.classList.add("filter-enter");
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
