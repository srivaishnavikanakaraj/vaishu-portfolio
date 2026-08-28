# Sri Vaishnavi K — Portfolio

A React + Tailwind CSS developer portfolio, built as a single-page site with modular,
data-driven components.

## Run it in VS Code

1. Unzip this folder and open it in VS Code.
2. Open a terminal (``Ctrl+` ``) and install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Open the printed local URL (usually `http://localhost:5173`) in your browser.

## Before you deploy

- **Resume:** drop your real resume PDF into `public/` as `resume.pdf` (the Download Resume
  buttons already point to `/resume.pdf`).
- **Project links:** open `src/data/projects.js` and fill in `githubUrl` / `liveUrl` for each
  project once you have real links. Leave as `null` to hide the button.
- **Certificate links:** same pattern in `src/data/certifications.js` (`certUrl`).
- **Contact form:** it currently validates input client-side and opens a `mailto:` draft, since
  no backend/email service is wired up. If you add one later (e.g. Formspree, EmailJS, or your
  own API), swap the `handleSubmit` logic in `src/components/Contact.jsx`.

## Build for production

```bash
npm run build
```

Outputs a deployable static site to `dist/` — ready for Vercel, Netlify, GitHub Pages, etc.

## Project structure

```
src/
  components/       one component per section (Hero, About, Projects, ...)
  components/ui/     reusable Button, Card, SectionHeading
  data/               all real content lives here — edit these files to update the site
  App.jsx             composes the sections
  index.css           global styles, focus states, animations
```
