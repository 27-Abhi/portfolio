(function () {
  if (typeof PORTFOLIO_DATA === "undefined") return;
  const d = PORTFOLIO_DATA;

  const esc = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Profile
  document.title = `${d.profile.name} — ${d.profile.role}`;
  document.getElementById("nav-brand").textContent = d.profile.name;
  document.getElementById("profile-name").textContent = d.profile.name;
  document.getElementById("profile-meta").textContent = `${d.profile.role} · ${d.profile.location}`;
  document.getElementById("profile-bio").textContent = d.profile.bio;

  ["nav-resume-btn", "hero-resume-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = d.profile.resumePath;
    el.setAttribute("download", d.profile.resumeFilename);
  });

  document.getElementById("profile-links").innerHTML = d.profile.links
    .map((l) => {
      const external = l.url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${esc(l.url)}"${external}>${esc(l.label)}</a>`;
    })
    .join("");

  // Experience
  document.getElementById("experience-list").innerHTML = d.experience
    .map(
      (job) => `
      <article class="exp-row">
        <div class="exp-meta">
          <div>${esc(job.period)}</div>
          <div class="exp-location">${esc(job.location)}</div>
        </div>
        <div>
          <h3 class="exp-title">${esc(job.role)} <span class="exp-company">· ${esc(job.company)}</span></h3>
          <ul class="exp-bullets">
            ${job.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </div>
      </article>`
    )
    .join("");

  // Projects
  const arrowSvg = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;

  document.getElementById("projects-list").innerHTML = d.projects
    .map((p) => {
      const links = [];
      if (p.github) {
        links.push(
          `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub ${arrowSvg}</a>`
        );
      }
      if (p.demo) {
        links.push(
          `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Live Demo ${arrowSvg}</a>`
        );
      }

      return `
      <article class="project-card">
        <div>
          <div class="project-top">
            <div>
              <h3 class="project-name">${esc(p.name)}</h3>
              <p class="project-subtitle">${esc(p.subtitle)}</p>
            </div>
            <span class="project-year">${esc(p.year)}</span>
          </div>
          <p class="project-desc">${esc(p.description)}</p>
        </div>

        <div class="project-footer">
          <div class="tag-list">
            ${p.stack.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>
          ${links.length ? `<div class="project-links">${links.join("")}</div>` : ""}
        </div>
      </article>`;
    })
    .join("");

  // Skills
  document.getElementById("skills-list").innerHTML = d.skills
    .map(
      (s) => `
      <div class="skill-group">
        <h3 class="skill-group-title">${esc(s.category)}</h3>
        <div class="tag-list">
          ${s.items.map((item) => `<span class="tag">${esc(item)}</span>`).join("")}
        </div>
      </div>`
    )
    .join("");

  // Education
  const ed = d.education;
  document.getElementById("education-block").innerHTML = `
    <div class="exp-row">
      <div class="exp-meta">
        <div>${esc(ed.period)}</div>
        <div class="exp-location">${esc(ed.location)}</div>
      </div>
      <div>
        <h3 class="exp-title">${esc(ed.degree)} <span class="exp-company">· ${esc(ed.school)}</span></h3>
        <div class="exp-location" style="margin-top: 4px;">${esc(ed.grade)}</div>
      </div>
    </div>`;

  // Footer & Copy Email
  document.getElementById("footer-copy").textContent = `${d.profile.name} · ${d.profile.email}`;
  const copyBtn = document.getElementById("copy-email");
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(d.profile.email).then(() => {
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy email";
      }, 1800);
    });
  });

  // Theme Toggle (Sun / Moon icons)
  const toggleBtn = document.getElementById("theme-toggle");
  const sunIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  const moonIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  const saved = localStorage.getItem("theme");
  const initial =
    saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.innerHTML = theme === "dark" ? sunIcon : moonIcon;
  }

  applyTheme(initial);

  toggleBtn.addEventListener("click", () => {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });
})();
