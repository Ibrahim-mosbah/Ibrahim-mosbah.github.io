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

// Active Navbar Link Scroll Spy + Floating Back-to-Top
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  if (backToTop) {
    backToTop.classList.toggle("show", scrollY > 420);
  }
  let current = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 130;
    if (scrollY >= top) current = sec.getAttribute("id");
  });
  navAnchors.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
}, { passive: true });

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Engineering Case Study Modal (100% Verified Project Facts)
const CASE_STUDIES = {
  resumatch: {
    eyebrow: "DEPI Graduation Project • Engineering Case Study",
    title: "ResuMatch AI — Privacy-First Resume Matching & Fit Engine",
    problem: "Job seekers struggle to know whether their resume truly matches a role beyond naive keyword counting, while cloud resume tools often store sensitive personal PDFs on remote servers and hit OOM limits when running PyTorch Transformers on free-tier containers.",
    architecture: "Built collaboratively in a 5-member team (DEPI × eyouth). Multi-page PDFs are parsed directly in browser RAM via Mozilla PDF.js (zero server PDF storage). Three selectable AI engines power matching: TF-IDF lexical retrieval, quantized uint8 ONNX SBERT (all-MiniLM-L6-v2), and a custom 3-class LinearSVC V3 trained on 51,600 pairs using 1,537-D interaction features [u, v, |u-v|, u*v, cos(u,v)].",
    tradeoffs: "Running full fp32 PyTorch caused 671 MB peak memory (OOM on Render's 512 MB tier), while training on fp32 and serving on uint8 ONNX initially caused 5.0% prediction flips (V2). Aligning both training and inference on clean_text() + uint8 ONNX embeddings in V3 eliminated drift completely (0.0% runtime drift) and cut peak container RAM to ~258 MB.",
    metrics: ["74.74% Accuracy (3,100 holdout)", "74.32% Weighted F1", "0.0% ONNX Drift", "671 MB → ~258 MB RAM", "Zero Server PDF Storage"],
    links: [
      { label: "Open Live Demo ↗", url: "https://resumatch-ai-experimental.onrender.com", primary: true },
      { label: "Team GitHub Repo", url: "https://github.com/mazen-wagih-selim/ResuMatch-AI", primary: false }
    ]
  },
  arabic_nlp: {
    eyebrow: "ITI Level 02 • Engineering Case Study",
    title: "End-to-End Arabic News NLP Pipeline (8,378 Articles)",
    problem: "Arabic news text presents rich morphology, inconsistent diacritics (tashkeel), letter variations (Alef/Ya/Ta-Marbuta), and zero native spaCy models — making end-to-end classification, entity extraction, and topic discovery challenging.",
    architecture: "Engineered a custom Arabic normalization pipeline paired with RTL visualization (arabic-reshaper + python-bidi). Used CAMeLBERT-MSA for Arabic POS tagging and NER, compared 3 pretrained sentiment models (CAMeLBERT-DA, CAMeLBERT-Mix, XLM-RoBERTa) via majority voting, benchmarked LDA vs. LSA vs. NMF for topic modeling, and fine-tuned aubmindlab/bert-base-arabertv02 on GPU.",
    tradeoffs: "Fine-tuning AraBERTv02 with PyTorch Automatic Mixed Precision (float16) cut GPU training time to ~103s/epoch and reached 82.3% test accuracy (peak 82.6% at epoch 2), outperforming tuned Linear SVM with 1-2 gram TF-IDF (80.8%). For topic modeling, NMF (k=5) delivered 0.77 Cv coherence and mapped cleanly onto real news categories.",
    metrics: ["82.3% AraBERTv02 Accuracy", "80.8% Tuned Linear SVM", "0.77 Cv NMF Coherence", "8,378 Arabic Articles"],
    links: [
      { label: "View Notebooks on GitHub ↗", url: "https://github.com/Ibrahim-mosbah/ITI-Applied-AI-Development-Level02/tree/main/Task-06-ML-Classification-and-Arabic-NLP", primary: true }
    ]
  },
  learnhub_rag: {
    eyebrow: "LLMs & RAG • Engineering Case Study",
    title: "LearnHub AI Assistant — BERT-SQuAD2 QA vs. Local Ollama RAG",
    problem: "Standard LLMs frequently hallucinate plausible-sounding policies when asked questions outside a company's documentation, while extractive QA models can struggle to phrase natural full-sentence answers.",
    architecture: "Built three components for the LearnHub knowledge base: (1) XLNet (SST-2) sentiment classifier with a 0.85 confidence gate routing low-confidence predictions to 'Uncertain', (2) BERT-base-cased-SQuAD2 extractive QA with impossible-answer detection (min_score=0.30), and (3) a local RAG pipeline pairing a top-k=3 sentence retriever with Ollama (llama3.2:3b, temperature=0).",
    tradeoffs: "Evaluated both QA systems head-to-head on 8 test queries (6 in-scope + 2 out-of-scope refusal traps). Strict prompt grounding with temperature=0 prevented hallucinations on unanswerable queries while delivering clean, natural answers locally with zero cloud API cost.",
    metrics: ["Ollama llama3.2:3b (Local)", "Zero-Hallucination Refusal", "BERT-SQuAD2 Benchmark", "0.85 Confidence Gating"],
    links: [
      { label: "View Notebook on GitHub ↗", url: "https://github.com/Ibrahim-mosbah/ITI-Applied-AI-Development-Level02/tree/main/Task-07-LLMs-and-RAG-Pipeline", primary: true }
    ]
  }
};

const caseModal = document.getElementById("caseModal");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalFoot = document.getElementById("modalFoot");
const modalClose = document.getElementById("modalClose");

function openCaseModal(key) {
  const data = CASE_STUDIES[key];
  if (!data || !caseModal) return;
  modalEyebrow.textContent = data.eyebrow;
  modalTitle.textContent = data.title;
  modalBody.innerHTML = `
    <div class="cs-block"><h4>1. Problem</h4><p>${data.problem}</p></div>
    <div class="cs-block"><h4>2. Architecture &amp; Implementation</h4><p>${data.architecture}</p></div>
    <div class="cs-block"><h4>3. Engineering Tradeoffs &amp; Optimization</h4><p>${data.tradeoffs}</p></div>
    <div class="cs-block"><h4>4. Verified Results</h4><div class="cs-metrics">${data.metrics.map(m => `<span class="metric-pill">${m}</span>`).join("")}</div></div>
  `;
  modalFoot.innerHTML = data.links.map(l =>
    `<a href="${l.url}" target="_blank" rel="noopener" class="btn ${l.primary ? "btn-primary" : "btn-secondary"} btn-sm">${l.label}</a>`
  ).join("");
  caseModal.classList.add("open");
  caseModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCaseModal() {
  if (!caseModal) return;
  caseModal.classList.remove("open");
  caseModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".case-btn").forEach((btn) => {
  btn.addEventListener("click", () => openCaseModal(btn.dataset.case));
});
if (modalClose) modalClose.addEventListener("click", closeCaseModal);
if (caseModal) {
  caseModal.addEventListener("click", (e) => {
    if (e.target === caseModal) closeCaseModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCaseModal();
});
