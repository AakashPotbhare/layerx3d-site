# LayerX3_D Website

Minimal, photo-first marketing site for the LayerX3_D 3D-printing studio. Built with vanilla HTML, CSS, and JavaScript so it deploys anywhere (GitHub Pages, Netlify, Vercel, S3, etc.).

## Features

- Hero with CTA buttons and sticky navigation with smooth scroll.
- About, services, testimonials, and Instagram embed sections.
- Masonry-style gallery with lightbox popovers (swap images inside `images/`).
- Static inquiry form that opens a pre-filled email (no backend required).
- Responsive layout, accessible markup, and basic SEO/OpenGraph tags.

## Structure

```
layerx3d-site/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   ├── hero-bg.jpg
│   ├── gallery-1.jpg … gallery-4.jpg
│   └── favicon.svg
└── README.md
```

## Customize

1. **Brand copy** – update text directly in `index.html`.
2. **Gallery images** – replace files inside `images/` with your own (keep filenames or update the `<img>` `src`).
3. **Contact info** – edit the mailto address + WhatsApp link in `index.html` and `js/main.js`.
4. **Instagram embed** – swap `https://www.instagram.com/layerx3_d/embed` with specific post embeds if you prefer.

## Local preview

```bash
cd layerx3d-site
python3 -m http.server 5173
# open http://localhost:5173
```

## Deploy to GitHub Pages

1. Create a new repo and push:
   ```bash
   cd layerx3d-site
   git init
   git branch -M main
   git add .
   git commit -m "feat: add layerx3_d site"
   gh repo create layerx3_d --public --source=. --remote=origin --push
   ```
2. Enable Pages:
   ```bash
   gh api repos/<user>/layerx3_d/pages --method POST \
     -f source[branch]=main -f source[path]=/
   ```
   or toggle in **Settings → Pages → Build and deployment → Deploy from branch (main / root)**.
3. Visit `https://<user>.github.io/layerx3_d` after Pages finishes building (~1 min).

## Netlify / Vercel

Drag the folder into Netlify/Vercel dashboard or use their CLIs pointing to this directory—no build step required.

---
Made with 🩷 and PLA.
