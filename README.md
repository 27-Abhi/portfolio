# Abhinav Kuppasad — Portfolio

Minimal, single-column static portfolio. Zero build step, zero frameworks.

## How to Edit

Open [`data.js`](./data.js) and edit the `PORTFOLIO_DATA` object:
- Update `profile` (bio, links, email, resume filename)
- Add/edit entries in `experience`, `projects`, `skills`, or `education`
- Replace `resume.pdf` whenever you update your resume

Save and refresh `index.html` in your browser—no build command required.

## Preview Locally

```powershell
cd "c:\Users\lenovo\Downloads\job search\portfolio"
python -m http.server 8000
```
Open `http://localhost:8000`.

## Free Hosting (Ready to Deploy)

- **GitHub Pages** (`.github/workflows/deploy.yml` included):
  Push this folder to a repo named `27-Abhi.github.io`, then enable **Settings → Pages → GitHub Actions**. Live at `https://27-abhi.github.io`.
- **Cloudflare Pages**: Drag and drop the `portfolio` folder (or connect GitHub with no build command and output directory `.`).
- **Netlify** (`netlify.toml` included): Drag and drop the `portfolio` folder at `https://app.netlify.com/drop`.
- **Vercel** (`vercel.json` included): Run `npx vercel --prod` inside `portfolio/`.
