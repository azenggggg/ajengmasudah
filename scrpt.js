const projects = [
  {
    id: "mathquest",
    title: "MathQuest",
    category: "python",
    tech: ["Python", "Pygame"],
    year: "2025",
    cover: "assets/mathquest.png",
    coverFallback: "MATH",
    repo: "https://github.com/azenggggg/mathquest",
    live: "",
    short: "Game edukasi matematika berbasis Python (Pygame).",
    details: `
      <p><b>MathQuest</b> adalah game edukasi matematika yang dibuat dengan Python & Pygame.</p>
      <ul>
        <li><b>Teknologi:</b> Python, Pygame</li>
        <li><b>Highlight:</b> game loop, input handling, tampilan visual</li>
      </ul>
    `
  },
  {
    id: "word-defender",
    title: "Word Defender",
    category: "python",
    tech: ["Python", "Pygame"],
    year: "2025",
    cover: "assets/worddefender.png",
    coverFallback: "WORD",
    repo: "https://github.com/azenggggg/word-defender",
    live: "",
    short: "Typing game visual untuk latihan kecepatan mengetik (Python/Pygame).",
    details: `
      <p><b>Word Defender</b> adalah game mengetik yang dibuat menggunakan Python & Pygame.</p>
      <ul>
        <li><b>Teknologi:</b> Python, Pygame</li>
        <li><b>Highlight:</b> scoring, input text realtime, UI sederhana</li>
      </ul>
    `
  },
  {
    id: "portofolioajeng",
    title: "Portofolio Ajeng",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    cover: "assets/portfolio.png",
    coverFallback: "PORT",
    repo: "https://github.com/azenggggg/portofolioajeng",
    live: "",
    short: "Versi portofolio sebelumnya sebagai referensi perkembangan desain.",
    details: `
      <p><b>Portofolio Ajeng</b> adalah versi portofolio web yang sudah pernah dibuat.</p>
      <ul>
        <li><b>Teknologi:</b> HTML, CSS, JavaScript</li>
        <li><b>Highlight:</b> layout, navigasi, presentasi profil</li>
      </ul>
    `
  },
  {
    id: "quiz-battle",
    title: "Quiz Battle",
    category: "web",
    tech: ["HTML", "CSS", "JavaScript"],
    year: "2025",
    cover: "assets/quizbattle.png",
    coverFallback: "QUIZ",
    repo: "https://github.com/azenggggg/quiz-battle",
    live: "",
    short: "Game kuis web interaktif: timer, skor, streak, level.",
    details: `
      <p><b>Quiz Battle</b> adalah game kuis berbasis web dengan fitur interaktif.</p>
      <ul>
        <li><b>Teknologi:</b> HTML, CSS, JavaScript</li>
        <li><b>Highlight:</b> timer, skor, streak, level</li>
      </ul>
    `
  }
];

// ---------- Helpers ----------
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, m => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    "\"":"&quot;",
    "'":"&#039;"
  }[m]));
}

function createCard(p){
  const tech = p.tech.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join("");

  const liveBtn = p.live
    ? `<a class="small-btn" href="${p.live}" target="_blank" rel="noreferrer">Live Demo</a>`
    : "";

  const coverImg = `
    <img src="${p.cover}" alt="Preview ${escapeHtml(p.title)}"
         onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';" />
    <div class="cover-fallback" style="display:none">${escapeHtml(p.coverFallback)}</div>
  `;

  return `
    <article class="project" data-category="${p.category}">
      <div class="project-cover">${coverImg}</div>

      <div class="project-body">
        <div>
          <h3 class="project-title">${escapeHtml(p.title)}</h3>
          <div class="project-meta">${escapeHtml(p.year)} • ${escapeHtml(p.category.toUpperCase())}</div>
        </div>

        <p class="project-desc">${escapeHtml(p.short)}</p>

        <div class="tags">${tech}</div>

        <div class="project-actions">
          <button class="small-btn primary" data-open="${p.id}" type="button">Detail</button>
          <a class="small-btn" href="${p.repo}" target="_blank" rel="noreferrer">Repo</a>
          ${liveBtn}
        </div>
      </div>
    </article>
  `;
}

function renderProjects(list){
  const grid = $("#projectsGrid");
  grid.innerHTML = list.map(createCard).join("");

  // wire detail buttons
  $$("[data-open]").forEach(btn => {
    btn.addEventListener("click", () => openModal(btn.dataset.open));
  });
}

// ---------- Filtering / Searching ----------
let activeFilter = "all";
let query = "";

function applyFilters(){
  const filtered = projects.filter(p => {
    const matchesFilter = activeFilter === "all" ? true : p.category === activeFilter;

    const q = query.trim().toLowerCase();
    const hay = `${p.title} ${p.tech.join(" ")} ${p.short}`.toLowerCase();
    const matchesQuery = q ? hay.includes(q) : true;

    return matchesFilter && matchesQuery;
  });

  renderProjects(filtered);

  const stat = $("#statProjects");
  if (stat) stat.textContent = String(filtered.length);
}

// ---------- Modal ----------
const modal = $("#modal");
const modalTitle = $("#modalTitle");
const modalBody = $("#modalBody");
const modalActions = $("#modalActions");

function openModal(id){
  const p = projects.find(x => x.id === id);
  if(!p) return;

  modalTitle.textContent = p.title;
  modalBody.innerHTML = p.details;

  const live = p.live
    ? `<a class="small-btn" href="${p.live}" target="_blank" rel="noreferrer">Live Demo</a>`
    : "";

  modalActions.innerHTML = `
    <a class="small-btn primary" href="${p.repo}" target="_blank" rel="noreferrer">Buka Repo</a>
    ${live}
  `;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

$("#modalClose")?.addEventListener("click", closeModal);

modal?.addEventListener("click", (e) => {
  if (e.target && e.target.dataset && e.target.dataset.close) closeModal();
});

window.addEventListener("keydown", (e) => {
  if(e.key === "Escape" && modal?.classList.contains("open")) closeModal();
});

// ---------- Theme Toggle ----------
const themeBtn = $("#themeBtn");
const themeIcon = $("#themeIcon");

function setTheme(mode){
  if(mode === "light"){
    document.documentElement.setAttribute("data-theme", "light");
    if(themeIcon) themeIcon.textContent = "☀️";
  } else {
    document.documentElement.removeAttribute("data-theme");
    if(themeIcon) themeIcon.textContent = "🌙";
  }
  localStorage.setItem("theme", mode);
}

(function initTheme(){
  const saved = localStorage.getItem("theme");
  if(saved === "light" || saved === "dark"){
    setTheme(saved);
  } else {
    setTheme("dark");
  }
})();

themeBtn?.addEventListener("click", () => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  setTheme(isLight ? "dark" : "light");
});

// ---------- Mobile menu ----------
const burgerBtn = $("#burgerBtn");
const mobileNav = $("#mobileNav");

burgerBtn?.addEventListener("click", () => {
  const isOpen = mobileNav.style.display === "block";
  mobileNav.style.display = isOpen ? "none" : "block";
  mobileNav.setAttribute("aria-hidden", isOpen ? "true" : "false");
});

$$(".mobile-nav a").forEach(a => {
  a.addEventListener("click", () => {
    mobileNav.style.display = "none";
    mobileNav.setAttribute("aria-hidden", "true");
  });
});

// ---------- Filter buttons ----------
$$(".pill").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".pill").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

// ---------- Search ----------
$("#searchInput")?.addEventListener("input", (e) => {
  query = e.target.value;
  applyFilters();
});

// ---------- Footer year ----------
const yearEl = $("#year");
if(yearEl) yearEl.textContent = String(new Date().getFullYear());

// ---------- Init ----------
renderProjects(projects);
applyFilters();
