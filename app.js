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
  document.getElementById("profile-name").textContent = d.profile.name;
  document.getElementById("profile-meta").textContent = `${d.profile.role} · ${d.profile.location}`;
  document.getElementById("profile-bio").textContent = d.profile.bio;

  const resumeBtn = document.getElementById("resume-btn");
  resumeBtn.href = d.profile.resumePath;
  resumeBtn.setAttribute("download", d.profile.resumeFilename);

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
      <article class="entry">
        <div class="entry-header">
          <div>
            <span class="entry-title">${esc(job.role)}</span>
            <span class="entry-company"> · ${esc(job.company)}</span>
          </div>
          <span class="entry-period">${esc(job.period)}</span>
        </div>
        <div class="entry-location">${esc(job.location)}</div>
        <ul class="entry-bullets">
          ${job.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");

  // Projects
  document.getElementById("projects-list").innerHTML = d.projects
    .map((p) => {
      const links = [];
      if (p.demo) {
        links.push(`<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer">Demo</a>`);
      }
      if (p.github) {
        links.push(`<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
      }
      return `
      <article class="project">
        <div class="project-header">
          <div>
            <span class="project-title">${esc(p.name)}</span>
            <span class="project-subtitle"> — ${esc(p.subtitle)}</span>
          </div>
          <div class="project-links">${links.join("")}</div>
        </div>
        <p class="project-desc">${esc(p.description)}</p>
        <div class="project-stack">${p.stack.map(esc).join(" · ")}</div>
      </article>`;
    })
    .join("");

  // Skills
  document.getElementById("skills-list").innerHTML = d.skills
    .map(
      (s) => `
      <div class="skills-row">
        <div class="skills-cat">${esc(s.category)}</div>
        <div class="skills-items">${s.items.map(esc).join(", ")}</div>
      </div>`
    )
    .join("");

  // Education
  const ed = d.education;
  document.getElementById("education-block").innerHTML = `
    <div class="entry">
      <div class="entry-header">
        <div>
          <span class="entry-title">${esc(ed.degree)}</span>
          <span class="entry-company"> · ${esc(ed.school)}</span>
        </div>
        <span class="entry-period">${esc(ed.period)}</span>
      </div>
      <div class="entry-location">${esc(ed.location)} · ${esc(ed.grade)}</div>
    </div>`;

  // Footer & Copy Email
  document.getElementById("footer-copy").textContent = `${d.profile.name} · ${d.profile.email}`;
  const copyBtn = document.getElementById("copy-email");
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(d.profile.email).then(() => {
      copyBtn.textContent = "Copied";
      setTimeout(() => {
        copyBtn.textContent = "Copy email";
      }, 1800);
    });
  });

  // Theme Toggle
  const toggleBtn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem("theme");
  const initial =
    saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    toggleBtn.textContent = theme === "dark" ? "Light" : "Dark";
  }

  applyTheme(initial);

  toggleBtn.addEventListener("click", () => {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });
})();
