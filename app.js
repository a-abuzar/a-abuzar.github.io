const PROJECTS = {
  "vaidya-setu": {
    kicker: "Healthcare · Smart India Hackathon 2026",
    title: "VaidyaSetu",
    summary:
      "A voice-first patient intake kiosk built for Indian AYUSH outpatient clinics.",
    problem:
      "Many government clinics rely on handwritten paper intake and struggle with language and literacy barriers, slowing down consultations and leaving doctors with incomplete history.",
    highlights: [
      "Greets patients in Hindi, Tamil, or English and walks through structured symptom questions by voice or large touch options.",
      "Flags urgent emergency patterns right away so high-risk patients are escalated immediately.",
      "Produces an organized clinical summary for the physician dashboard while keeping full decision authority with the doctor."
    ],
    stack: "Next.js · TypeScript · Hono · Drizzle ORM · PostgreSQL · Sarvam AI · Gemini · Clerk · Cloudflare Workers",
    repo: "https://github.com/a-abuzar/vaidya-setu"
  },
  "jetbrains-mono": {
    kicker: "Browser Extension · Chrome Manifest V3",
    title: "JetBrains Mono for Chrome",
    summary:
      "Upgrades inconsistent fallback code fonts across the web to JetBrains Mono cleanly and offline.",
    problem:
      "Documentation portals, issue trackers, and web editors often fall back to mismatched system monospace fonts, making code harder to scan.",
    highlights: [
      "Bundles all 16 official JetBrains Mono font weights locally so it works offline and on strict-CSP pages without external requests.",
      "Lets you toggle coding ligatures, slashed zeros, and per-site pause rules in one click.",
      "Leaves icon fonts and math renderers untouched, with zero analytics or tracking."
    ],
    stack: "JavaScript · CSS · Chrome Manifest V3 · CDP End-to-End Tests",
    repo: "https://github.com/a-abuzar/JetBrains-Mono-For-Chrome"
  },
  whims: {
    kicker: "Windows Desktop Utility",
    title: "Whims (What It Means)",
    summary:
      "A lightweight background dictionary that defines any highlighted word with one shortcut.",
    problem:
      "Looking up an unfamiliar word while reading usually pulls you out of flow into a browser tab full of ads.",
    highlights: [
      "Runs quietly from the Windows system tray and listens for Ctrl+Shift+D anywhere on your desktop.",
      "Reads the highlighted word and opens a compact borderless popup right beside your cursor.",
      "Packages cleanly into a standalone Windows executable using PyInstaller."
    ],
    stack: "Python · CustomTkinter · NLTK WordNet · PyInstaller",
    repo: "https://github.com/a-abuzar/whims"
  },
  occusearch: {
    kicker: "Semantic & Voice Search",
    title: "OccuSearch",
    summary:
      "Natural-language and voice search over India's National Classification of Occupations (NCO-2015).",
    problem:
      "Traditional keyword search fails when someone describes what a job involves instead of typing the exact official occupation title.",
    highlights: [
      "Reads official occupation descriptions from MOSPI records and indexes them by meaning rather than exact keywords.",
      "Retrieves matching occupation codes quickly through FAISS similarity search.",
      "Includes browser voice input so users can speak queries directly."
    ],
    stack: "Python · Flask · FAISS · Sentence Transformers (E5) · Tailwind CSS",
    repo: "https://github.com/a-abuzar/occusearch"
  },
  "covscan-ai": {
    kicker: "Medical Imaging Web App",
    title: "CovScan AI",
    summary:
      "Automated COVID-19 chest CT scan screening with an upload validation step.",
    problem:
      "Image classifiers normally produce confident wrong predictions if someone uploads an unrelated photo instead of a CT scan.",
    highlights: [
      "Runs a first-stage check to verify whether an uploaded image is actually a chest CT scan before passing it to the classifier.",
      "Classifies valid CT scans using a ResNet18 model served through FastAPI.",
      "Includes a React web interface for running checks and inspecting training metrics."
    ],
    stack: "PyTorch · FastAPI · React · TypeScript · Recharts",
    repo: "https://github.com/a-abuzar/covscan-ai"
  },
  "kmrl-uio": {
    kicker: "Operations Scheduling Prototype",
    title: "KMRL Induction Planner",
    summary:
      "Decision-support tool for Kochi Metro Rail daily train induction planning.",
    problem:
      "Assigning trains to service, standby, or maintenance requires balancing fitness certificates, mileage, and depot constraints manually.",
    highlights: [
      "Combines fleet readiness inputs into an automated ranked daily induction plan.",
      "Surfaces scheduling conflicts such as expired fitness checks before deployment.",
      "Supports what-if scenario testing inside a React operations dashboard."
    ],
    stack: "Python · FastAPI · OR-Tools · React",
    repo: "https://github.com/a-abuzar/kmrl-uio"
  },
  paulizero: {
    kicker: "Visual Logic Compiler",
    title: "PauliZero",
    summary:
      "Converts Boolean logic expressions into step-by-step quantum gate circuit diagrams.",
    problem:
      "Understanding how standard Boolean expressions break down into low-level quantum gates is hard from equations alone.",
    highlights: [
      "Parses Boolean expressions and decomposes them step by step using CNOT and Rz(0°) gates.",
      "Renders crisp vector SVG circuit diagrams directly in the browser.",
      "Built with a typed TypeScript API server and clean React web frontend."
    ],
    stack: "TypeScript · React · Vite · Express · Tailwind CSS",
    repo: "https://github.com/a-abuzar/paulizero"
  }
};

const KIOSK_SAMPLES = {
  en: {
    spoken: '"Mild fever and body ache for three days, worse in the evening."',
    complaint: "Fever & body ache",
    duration: "3 days",
    alert: "Routine OPD"
  },
  hi: {
    spoken: '"तीन दिन से हल्का बुखार और बदन दर्द है, शाम को ज़्यादा लगता है।"',
    complaint: "बुखार और शरीर दर्द",
    duration: "3 दिन",
    alert: "सामान्य ओपीडी"
  },
  ta: {
    spoken: '"மூன்று நாட்களாக லேசான காய்ச்சல் மற்றும் உடல் வலி உள்ளது."',
    complaint: "காய்ச்சல், உடல் வலி",
    duration: "3 நாட்கள்",
    alert: "வழக்கமான OPD"
  }
};

const OCCU_SAMPLES = {
  disaster: {
    query: 'Query: "coordinates emergency transport and flood relief"',
    code: "NCO 11140300",
    title: "Director, Disaster Management Services",
    note: "Matched by intent across NCO-2015 records"
  },
  water: {
    query: 'Query: "runs filtration and distribution of city drinking water"',
    code: "NCO 11200300",
    title: "Working Proprietor, Water Supply",
    note: "Matched by intent across NCO-2015 records"
  }
};

function initThemeToggle() {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const label = btn?.querySelector(".theme-label");

  const saved = localStorage.getItem("theme");
  const initial = saved === "dark" || saved === "light" ? saved : "light";
  root.setAttribute("data-theme", initial);
  if (label) label.textContent = initial === "dark" ? "Light" : "Dark";

  btn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    if (label) label.textContent = next === "dark" ? "Light" : "Dark";
  });
}

function setActiveTab(group, activeBtn) {
  group.querySelectorAll(".seg-btn").forEach((b) => {
    const isCurrent = b === activeBtn;
    b.classList.toggle("is-active", isCurrent);
    b.setAttribute("aria-selected", String(isCurrent));
  });
}

function initKioskDemo() {
  const buttons = document.querySelectorAll("[data-lang]");
  const spoken = document.getElementById("kiosk-spoken");
  const complaint = document.getElementById("kiosk-complaint");
  const duration = document.getElementById("kiosk-duration");
  const alertEl = document.getElementById("kiosk-alert");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sample = KIOSK_SAMPLES[btn.dataset.lang];
      if (!sample) return;
      setActiveTab(btn.parentElement, btn);
      if (spoken) spoken.textContent = sample.spoken;
      if (complaint) complaint.textContent = sample.complaint;
      if (duration) duration.textContent = sample.duration;
      if (alertEl) alertEl.textContent = sample.alert;
    });
  });
}

function initFontDemo() {
  const buttons = document.querySelectorAll("[data-font]");
  const specimen = document.getElementById("font-specimen");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!specimen) return;
      setActiveTab(btn.parentElement, btn);
      const useJbm = btn.dataset.font === "jbm";
      specimen.classList.toggle("is-jbm", useJbm);
      specimen.classList.toggle("is-fallback", !useJbm);
    });
  });
}

function initWhimsDemo() {
  const word = document.getElementById("whims-word");
  const trigger = document.getElementById("whims-trigger");
  const popup = document.getElementById("whims-popup");

  const togglePopup = () => {
    if (!popup) return;
    const isOpen = popup.classList.toggle("is-open");
    trigger?.setAttribute("aria-expanded", String(isOpen));
  };

  word?.addEventListener("click", togglePopup);
  trigger?.addEventListener("click", togglePopup);
}

function initOccuSearchDemo() {
  const buttons = document.querySelectorAll("[data-query]");
  const queryEl = document.getElementById("occu-query");
  const codeEl = document.getElementById("occu-code");
  const titleEl = document.getElementById("occu-title");
  const noteEl = document.getElementById("occu-note");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sample = OCCU_SAMPLES[btn.dataset.query];
      if (!sample) return;
      setActiveTab(btn.parentElement, btn);
      if (queryEl) queryEl.textContent = sample.query;
      if (codeEl) codeEl.textContent = sample.code;
      if (titleEl) titleEl.textContent = sample.title;
      if (noteEl) noteEl.textContent = sample.note;
    });
  });
}

function initCovScanDemo() {
  const buttons = document.querySelectorAll("[data-scan]");
  const step1 = document.getElementById("pipe-step-1");
  const step2 = document.getElementById("pipe-step-2");
  const status1 = document.getElementById("pipe-status-1");
  const status2 = document.getElementById("pipe-status-2");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isCt = btn.dataset.scan === "ct";
      setActiveTab(btn.parentElement, btn);
      if (!step1 || !step2 || !status1 || !status2) return;

      step1.className = isCt ? "pipe-step is-pass" : "pipe-step is-warn";
      step2.className = isCt ? "pipe-step is-pass" : "pipe-step is-muted";
      status1.textContent = isCt ? "Valid chest CT image" : "Rejected (not a CT scan)";
      status2.textContent = isCt ? "Classified & metrics logged" : "Skipped safely";
    });
  });
}

function initProjectDialog() {
  const dialog = document.getElementById("project-dialog");
  if (!dialog) return;

  const kicker = document.getElementById("dialog-kicker");
  const title = document.getElementById("dialog-title");
  const summary = document.getElementById("dialog-summary");
  const problem = document.getElementById("dialog-problem");
  const highlights = document.getElementById("dialog-highlights");
  const stack = document.getElementById("dialog-stack");
  const repo = document.getElementById("dialog-repo");
  const closeBtn = document.getElementById("dialog-close");
  const dismissBtn = document.getElementById("dialog-dismiss");

  const openProject = (id) => {
    const item = PROJECTS[id];
    if (!item) return;

    if (kicker) kicker.textContent = item.kicker;
    if (title) title.textContent = item.title;
    if (summary) summary.textContent = item.summary;
    if (problem) problem.textContent = item.problem;
    if (stack) stack.textContent = item.stack;
    if (repo) repo.href = item.repo;

    if (highlights) {
      highlights.innerHTML = "";
      item.highlights.forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        highlights.appendChild(li);
      });
    }

    dialog.showModal();
  };

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProject(btn.dataset.openProject));
  });

  closeBtn?.addEventListener("click", () => dialog.close());
  dismissBtn?.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email");
  const label = document.getElementById("copy-email-label");
  if (!btn || !label) return;

  const email = btn.dataset.email || "abuzarwh@gmail.com";
  let timer;

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = "Copied to clipboard";
    } catch {
      label.textContent = email;
    }

    clearTimeout(timer);
    timer = setTimeout(() => {
      label.textContent = `Copy ${email}`;
    }, 2000);
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initKioskDemo();
  initFontDemo();
  initWhimsDemo();
  initOccuSearchDemo();
  initCovScanDemo();
  initProjectDialog();
  initCopyEmail();
  initReveal();
});
