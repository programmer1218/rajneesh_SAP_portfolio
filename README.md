# Rajneesh Pandey — Portfolio

A multi-page personal portfolio website built with plain **HTML, CSS &amp; JavaScript** — no framework, no build step. Dark, glassmorphism, violet/teal aesthetic.

## 📁 Structure

```
portfolio/
├── index.html          # Home / dashboard hero
├── about.html          # About + education + skills
├── experience.html     # Work experience + internships
├── projects.html       # Projects + patent + coding profiles
├── achievements.html   # Hackathon wins + certifications
├── contact.html        # Contact details + form
├── css/style.css       # All styles (shared)
├── js/script.js        # Nav toggle, scroll reveal, counters, form
└── README.md
```

## 🚀 Run locally

Just open `index.html` in a browser. For a proper local server (recommended, so relative paths work everywhere):

```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000

# or Node
npx serve
```

## 🌐 Hosting (free options)

**GitHub Pages**
1. Create a repo (e.g. `portfolio`) and push these files.
2. Repo → Settings → Pages → Source: `main` branch, `/root`.
3. Live at `https://<username>.github.io/portfolio/`.

**Netlify** — drag &amp; drop the `portfolio` folder at [app.netlify.com/drop](https://app.netlify.com/drop).

**Vercel** — `vercel` CLI in this folder, or import the GitHub repo.

## ✏️ Customising

- **Content**: edit the text directly in each `.html` file.
- **Colors / fonts**: change the CSS variables at the top of `css/style.css` (`:root`).
- **Social links**: update the `href`s in the footer and contact page (LinkedIn / GitHub / LeetCode).
- **Contact form**: currently opens the visitor's email client (mailto). To receive submissions without that, plug in a free service like [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) — set the `<form>` `action` and `method="POST"` and remove the JS handler.

## 🔤 Fonts &amp; icons

Loaded via CDN (needs internet): Google Fonts (Inter, Poppins) and Devicon (tech icons on the home page). Everything else is self-contained.

---
Built by Rajneesh Pandey.
