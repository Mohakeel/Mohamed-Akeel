# Premium Developer Portfolio

A modern, dark-themed, animated developer portfolio built with **React**, **React Router**, **Tailwind CSS**, and **Framer Motion**. Glassmorphism cards, a neon blue → purple gradient accent, animated page transitions, and a typing-terminal hero card give it a premium, Vercel/Apple-style feel.

---

## ✨ Features

- Dark theme with animated gradient-mesh backgrounds and a cursor-following glow
- Glassmorphism navbar, cards and panels
- Animated route transitions (fade / slide / scale) via Framer Motion + `AnimatePresence`
- Scroll-reveal animations on every section
- 4 pages: **Home**, **About**, **Portfolio** (with category filters), **Contact** (with working form UI)
- Animated skill bars, vertical timeline for education/experience
- Project cards with 3D tilt, image zoom and glow-on-hover
- Sticky navbar with active-link highlight (animated pill)
- Fully responsive (mobile → desktop), keyboard-focus visible, respects `prefers-reduced-motion`
- All content centralized in one file: `src/data/content.js` — no need to touch components to update your name, bio, skills, projects or links

---

## 📁 Folder Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx              # App entry point, wraps App in BrowserRouter
    ├── App.jsx                # Routes, page-transition wiring, layout shell
    ├── index.css              # Tailwind base + glassmorphism/utility classes
    ├── data/
    │   └── content.js          # ⭐ EDIT THIS — all your text, links & projects
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Footer.jsx
    │   ├── GlowButton.jsx       # Reusable CTA button w/ glow micro-interaction
    │   ├── ScrollReveal.jsx     # Scroll-triggered fade/slide wrapper
    │   ├── PageTransition.jsx   # Route-level enter/exit animation
    │   ├── ScrollIndicator.jsx
    │   ├── ScrollToTop.jsx      # Resets scroll position on route change
    │   ├── CursorGlow.jsx       # Ambient pointer-following glow
    │   ├── GradientMesh.jsx     # Animated background blobs + grid
    │   ├── TerminalCard.jsx     # Signature "typing" hero code-card
    │   ├── SkillBar.jsx
    │   ├── Timeline.jsx
    │   └── ProjectCard.jsx      # 3D-tilt project card
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Portfolio.jsx
        └── Contact.jsx
```

---

## 🚀 Setup Instructions (run locally)

**Requirements:** Node.js 18+ and npm installed.

```bash
# 1. Unzip / move into the project folder
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`) — open it in your browser.

To create a production build:

```bash
npm run build       # outputs static files to /dist
npm run preview     # preview the production build locally
```

You can deploy the `dist` folder to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.).

---

## 🛠 Dependencies

| Package | Purpose |
|---|---|
| `react`, `react-dom` | Core UI library |
| `react-router-dom` | Client-side routing between pages |
| `framer-motion` | Animations & page transitions |
| `lucide-react` | Icon set |
| `tailwindcss`, `postcss`, `autoprefixer` | Styling |
| `vite`, `@vitejs/plugin-react` | Build tool / dev server |

All are listed in `package.json` — a single `npm install` gets everything.

---

## ✏️ How to customize

Almost everything you'd want to change lives in **`src/data/content.js`**:

- `profile` — name, title, rotating roles (shown typing in the hero terminal card), intro, location, email
- `socials` — GitHub / LinkedIn / Twitter / Email links
- `bio` — About page paragraph
- `skills` — grouped skill bars with percentage levels
- `education` / `experience` — timeline entries
- `projects` — each project's image, description, tags, category and link
- `projectFilters` — the category pills shown on the Portfolio page

Colors, fonts and animation tokens live in `tailwind.config.js` under `theme.extend` if you want to adjust the accent gradient, background shades, or animation timing.

### Wiring up the contact form

The contact form in `src/pages/Contact.jsx` currently simulates a submit (for demo purposes, no backend required to preview). To make it send real emails, connect it to a service such as:

- [Formspree](https://formspree.io/) — point the form's `action` at your Formspree endpoint
- [EmailJS](https://www.emailjs.com/) — call their SDK from `handleSubmit`
- Your own API route — `fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })`

A `// Wire this up` comment marks exactly where to add the real request.

---

## 📱 Responsiveness & Accessibility

- Mobile-first layout with a collapsible glass mobile menu
- Visible keyboard focus rings on all interactive elements
- Animations shortened/disabled automatically when the OS "reduce motion" setting is on
- Semantic HTML, descriptive `alt` text and `aria-label`s on icon-only buttons

Enjoy — and make it yours!
