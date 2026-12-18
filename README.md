# JeetOS — Jeet Pitale Portfolio (`@sketchingcode`)

An interactive **Desktop OS portfolio** inspired by [PostHog's web OS](https://posthog.com/), built with zero-bundler HTML, CSS, and modular ES6 JavaScript, alongside an experimental **WebGL 3D Puppet Stage** (`marionette3d.html`).

- **Live Site:** https://portofolio-six-delta-14.vercel.app
- **Repository:** https://github.com/JeetPitale/Portofolio

---

## About

**Jeet Pitale** (`He/Him`)  
- **M.Sc. IT @ Dhirubhai Ambani University (DA-IICT)** · **AIR 59** (DA-IICT Entrance Exam)
- **M.Sc. IT Representative** · Synapse Annual Festival Committee, DA-IICT
- **Founder** · SecurArua
- **Location:** Ahmedabad, Gujarat, India (Open to Work: On-site · Hybrid)

---

## Features

### Desktop OS Interface (`index.html`)
- **Window Manager:** Multi-window workspace with titlebar dragging, edge resizing, minimize-to-dock pills, maximize/restore, z-index window stacking, and mobile responsive full-sheet adaptation.
- **Beveled Top Taskbar & `⌘K` Command Palette:** System menu, quick app navigation, global search (`Cmd/Ctrl + K`), wallpaper picker, Light Cream / Dark Graphite mode toggle, live clock, and marquee desktop icon selection.
- **Native Light & Dark Wallpapers:**
  - *Sketching Hedgehog (Minimal)* — separate native light (`assets/bg-workspace.svg`) and dark (`assets/bg-workspace-dark.svg`) SVG artwork
  - *Studio Cream Grid*, *Sage Dot Matrix*, and *Startup Checker*
- **Ask Jeet AI (`home.mdx`):** Client-side portfolio context engine indexing projects, skills, internships, education, honors, freelance pricing, and contact links directly from `src/data.js`.
- **Interactive Apps:**
  - **Home (`home.mdx`)** — Hero overview, CLI copy snippet, 3-tab showcase, flagship builds, and Hall of Fame
  - **About (`about.md`)** — Biography, highlights, and academic stats
  - **Skills (`skills.json`)** — Frontend, Backend & Security bars plus full 19-item toolkit
  - **Projects Explorer (`projects/`)** — Searchable & filterable showcase (*ClassFlow LMS*, *Learniverse*, *Educater's*, *GreenGo Crop Helper*, plus 15 archive builds across 58 GitHub repos)
  - **Experience (`career.log`)** — SecurArua, Synapse Annual Festival Committee, DA-IICT Sports Committee, Keyanna Technology QA Internship, GreenGo, Deloitte Cyber Simulation, and Education (*DAU M.Sc. IT*, *SVGU BCA 8.61 CGPA*)
  - **Achievements (`honors.md`)** — Hackathons, scholarships, and freelance services
  - **Terminal (`bash ~/sketchingcode`)** — Interactive shell supporting `help`, `whoami`, `ls`, `open <app>`, `theme <mode>`, `screensaver`, `3d`, and `clear`
  - **Contact (`dispatch.app`)**, **Display Settings**, **Trash**, and **Retro Bouncing Screensaver**

### Companion Modes
- **3D Puppet Stage ([`marionette3d.html`](./marionette3d.html)):** Interactive Three.js + GSAP 3D hand rig (`hand.glb`) with physics-driven suspended threads and cards.
- **Classic 2D Archive ([`marionette.html`](./marionette.html)):** Static standalone archive view.

---

## Project Structure

```text
.
├── index.html                  # Main JeetOS Desktop OS entrypoint
├── marionette3d.html           # Companion 3D Puppet Hand stage
├── marionette.html             # Legacy 2D archive page
├── hand.glb                    # 3D hand mesh for marionette3d.html
├── assets/
│   ├── bg-workspace.svg        # Minimal Light Mode SVG wallpaper
│   ├── bg-workspace-dark.svg   # Native Dark Mode SVG wallpaper
│   └── bg-portrait.jpg         # Profile avatar portrait
├── styles/
│   ├── posthog-os.css          # JeetOS light/dark themes & window styling
│   └── main.css                # 3D Puppet Stage stylesheet
└── src/
    ├── data.js                 # Single source of truth for portfolio content
    ├── os-app.js               # Window manager, AI engine, terminal & UI logic
    ├── app.js                  # 3D stage bootstrap
    ├── handRig.js              # GLB hand loader & finger shader rig
    ├── physics.js              # Pendulum & thread dynamics
    ├── cardTextures.js         # High-DPI 3D card textures
    ├── scene.js                # WebGL stage, lighting & interactions
    ├── themes.js               # 3D stage theme helpers
    └── ui.js                   # 3D stage overlay controls
```

---

## Local Development

Because the app uses ES modules (and `marionette3d.html` loads `hand.glb` via fetch), serve the folder over HTTP rather than opening `index.html` via `file://`:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000/** in your browser.

---

## Deployment

Pushes to the `main` branch on `JeetPitale/Portofolio` automatically trigger production builds and deployments on Vercel (`portofolio`).

---

## Connect

- **GitHub:** [github.com/JeetPitale](https://github.com/JeetPitale)
- **LinkedIn:** [linkedin.com/in/jeet-pitale](https://www.linkedin.com/in/jeet-pitale)
- **Instagram:** [@sketchingcode](https://www.instagram.com/sketchingcode/)
- **Email:** [jeetdipakpitale1107@gmail.com](mailto:jeetdipakpitale1107@gmail.com)
