# Abhinav Kuppasad — AI/ML Engineer Portfolio

A modern, high-performance developer portfolio built specifically for **Abhinav Kuppasad** (AI/ML Engineer specializing in Low-Latency Voice AI, Agentic LangGraph Workflows, and Production RAG).

---

## ⚡ Instant Preview Locally

You can preview the site immediately by simply double-clicking `index.html` in your file explorer, or running:

```powershell
# Using Python's built-in server
cd "c:\Users\lenovo\Downloads\job search\portfolio"
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

---

## 🚀 How to Host Online (Free & Instant)

Here are the 3 simplest, free methods to host your portfolio online right now:

### Method 1: GitHub Pages (Recommended — Permanent `github.io` URL)

Since your GitHub username is **`27-Abhi`**, you can host it directly on GitHub Pages for free with a clean domain like `https://27-abhi.github.io`:

1. Open your terminal in the `portfolio` directory:
   ```bash
   cd "portfolio"
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   ```
2. Go to [GitHub.com/new](https://github.com/new) and create a repository named:
   - **`27-Abhi.github.io`** (will host at `https://27-abhi.github.io`)
   - Or **`portfolio`** (will host at `https://27-abhi.github.io/portfolio`)
3. Link and push your code:
   ```bash
   git remote add origin https://github.com/27-Abhi/27-Abhi.github.io.git
   git push -u origin main
   ```
4. On GitHub, go to **Settings** > **Pages** > Under "Build and deployment", select **GitHub Actions** (the included `.github/workflows/deploy.yml` will deploy it automatically).

---

### Method 2: Netlify Drop (30 Seconds — No Git Required)

1. Open [https://app.netlify.com/drop](https://app.netlify.com/drop) in your browser.
2. Drag and drop the `portfolio` folder onto the page.
3. Netlify will instantly generate a live URL with free SSL (e.g., `https://abhinav-kuppasad.netlify.app`).

---

### Method 3: Vercel (1-Command CLI Deployment)

Run the following in PowerShell:
```powershell
cd "c:\Users\lenovo\Downloads\job search\portfolio"
npx vercel
```
Log in via GitHub/email, accept the default settings, and Vercel will give you a live production URL in under 60 seconds.

---

## 🛠️ Features Included

- **Interactive Architecture Inspector**: Clickable visualizer for Voice Telephony Pipeline, Hybrid RAG Engine, and LangGraph HITL Agent Flow.
- **Interactive Developer Terminal**: Command emulator supporting `metrics`, `voice`, `projects`, `skills`, `contact`, and `clear`.
- **Production Metrics Counter**: Highlights verified -94% speech infrastructure cost reduction, <0.5ms intent routing, and turn-taking concurrency.
- **Projects Deep-Dive**: PolicyDesk and ApexGuard platforms with architecture highlights and tech tags.
- **Experience Timeline**: ClaySys Technologies & Onstro milestones.
- **Resume Download & Viewer**: Bundled directly with `resume.pdf`.
- **Dark / Light Mode**: Automatically persists theme in `localStorage`.
- **One-Click Contact Actions**: Email mailto link, "Copy Email" with animated toast notification, LinkedIn, and GitHub links.
- **100/100 Lighthouse Performance**: Pure semantic HTML5 + modern CSS + vanilla JS with zero bulky frameworks or bundle delays.
