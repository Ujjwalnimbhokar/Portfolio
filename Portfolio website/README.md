# Futuristic Portfolio Website

A fully animated, modern, single-page portfolio with a futuristic / neon /
glassmorphic design. **No build tools, no frameworks, no dependencies** —
just open `index.html` in your browser.

## Features

- **Animated Hero** — Glitch text, typewriter roles, animated gradient grid, floating shapes, particle network background that reacts to your mouse
- **Custom Cursor** — Glowing dot + lerp ring (auto-disabled on touch devices)
- **Loading Screen** — Animated boot sequence
- **Smooth Scroll Reveal** — Every section fades up as it enters view
- **Animated Counters** — Stats count up when visible
- **Animated Skill Bars** — Fill on scroll
- **Interactive Timeline** — Glowing dots, hover effects
- **Project Showcase Grid** — Hover lift, image zoom, tech pills
- **Education + Certifications + Achievements** in one section
- **Testimonials** with avatar fallbacks
- **Contact Form** that opens your default mail client
- **Mobile responsive** — Works beautifully on phone, tablet, desktop
- **Glitch effect** on the hero name
- **Neon glow / glassmorphism** throughout
- **Accessibility** — Respects `prefers-reduced-motion`

## Sections Included

1. Home / Hero (animated)
2. About (with photo, bio, contact info, stats)
3. Skills (4 categories, animated progress bars)
4. Experience (timeline)
5. Projects (grid with featured tags)
6. Education & Certifications & Achievements
7. Testimonials
8. Contact (info + form + socials)
9. Footer (with back-to-top)

---

## How to Use — 3 Easy Steps

### Step 1 — Add Your Files

| What            | Where to put it                                    |
| --------------- | -------------------------------------------------- |
| Profile photo   | `assets/images/`     (e.g. `profile.jpg`)          |
| Resume PDF      | `assets/resume/`     (e.g. `resume.pdf`)           |
| Project images  | `assets/projects/`   (e.g. `project1.jpg`)         |

### Step 2 — Edit ONE File: `js/config.js`

Open `js/config.js` and change the values. Everything is grouped and
commented. Edit:

- `personal` — your name, titles, tagline, **photo path**, **resume path**, bio, contact, languages, stats
- `socials`  — your GitHub, LinkedIn, Twitter, etc. links
- `skills`   — categories and percentages
- `experience` — your roles
- `projects` — your project titles, descriptions, images, tech stacks, links
- `education`, `certifications`, `achievements`
- `testimonials`
- `settings` — toggle particles / cursor / loading screen

The most common edits:

```js
personal: {
  name: "Your Full Name",
  photo:  "assets/images/profile.jpg",      // <-- your photo path
  resume: "assets/resume/MyResume.pdf",     // <-- your resume path
  ...
}
```

### Step 3 — Open in Browser

Just **double-click `index.html`**. That's it!

> Tip: For the best experience (and so the resume download works smoothly),
> you can also serve it locally with any tiny HTTP server:
>
> - **Python**:  `python -m http.server 8080` then visit `http://localhost:8080`
> - **VS Code**:  Install the "Live Server" extension, right-click `index.html`, "Open with Live Server"

---

## Project Structure

```
Portfolio website/
├── index.html              # Main HTML
├── README.md               # This file
├── css/
│   ├── style.css           # All styles (theme, layout, components)
│   └── animations.css      # Scroll reveals, glitch, etc.
├── js/
│   ├── config.js           # ← THE FILE YOU EDIT
│   ├── animations.js       # Particles, cursor, typewriter, reveal
│   └── main.js             # Builds the page from config
└── assets/
    ├── images/             # ← Drop your profile photo here
    ├── resume/             # ← Drop your resume PDF here
    └── projects/           # ← Drop project screenshots here
```

---

## Customizing Colors

Edit the CSS variables at the top of `css/style.css`:

```css
:root {
  --primary:   #00f0ff;   /* neon cyan      */
  --secondary: #a855f7;   /* electric purple */
  --accent:    #ff00ea;   /* hot magenta    */
}
```

Pick any hex codes you like — the entire site will adapt.

---

## Tech Stack

- HTML5
- CSS3 (custom properties, grid, flex, backdrop-filter)
- Vanilla JavaScript (no frameworks)
- [Boxicons](https://boxicons.com) (loaded via CDN for icons)
- Google Fonts: Space Grotesk, JetBrains Mono, Orbitron

No `npm install`. No build step. Pure web standards.

---

## Browser Support

Works perfectly in modern Chrome, Edge, Firefox, Safari (any version from
the last 3 years).

Enjoy your new portfolio!
