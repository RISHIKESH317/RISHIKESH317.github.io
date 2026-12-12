# Rishikesh S — Embedded Systems & Firmware Portfolio

A static, responsive personal portfolio built with plain HTML, CSS, and JavaScript. No backend or build tools are required.

## File Structure

```text
.
├── index.html                   # Page structure and sections (Hero, About, Skills, Projects, Experience, Education, Contact)
├── css/
│   └── styles.css               # Dark graphite engineering theme, mobile-first layout, reduced-motion & focus styles
├── js/
│   ├── projects.js              # Single data file for contact config (SITE_CONFIG), ongoing project (ONGOING_PROJECT), and completed projects (PROJECTS)
│   ├── main.js                  # Renders completed projects, ongoing project, category filters, contact links, and mobile navigation
│   └── effects.js               # Lightweight 3D hero microcontroller, PCB trace background, cursor spotlight, and scroll reveal
├── assets/
│   ├── favicon.svg              # IC-package SVG favicon
│   └── Rishikesh_S_Resume.pdf   # Resume PDF linked from the Hero Download Resume button
└── README.md
```

## How to Edit Content

### 1. Update the Ongoing Project
Open `js/projects.js` and edit `window.ONGOING_PROJECT` (`title`, `status`, `collaboration`, `summary`, and `contributions`).

### 2. Add or Edit Completed Projects
Open `js/projects.js` and edit the `window.PROJECTS` array. Each project object uses this structure:

```js
{
  id: "unique-id",
  title: "Project Title",
  target: "Target Microcontroller / Platform",
  category: "firmware", // "firmware" | "hardware-iot" | "robotics"
  categoryLabel: "Bare-Metal Drivers",
  problem: "What problem the project solves.",
  built: "Short summary of what you built.",
  hardware: "Boards, sensors, drivers, and test tools used.",
  software: "Languages, protocols, registers, and IDEs used.",
  contribution: "Your specific firmware and hardware contributions.",
  githubUrl: "https://github.com/RISHIKESH317/repo-name"
  // Optional: liveUrl: "https://..."
}
```

### 3. Update Contact Information
Open `js/projects.js` and update `window.SITE_CONFIG` (`phone`, `phoneHref`, `email`, `githubUrl`, `linkedinUrl`, `resumePdfPath`).
*(Also update the static fallback inside `#contact-links` in `index.html` if you change contact details.)*

### 4. Update Resume PDF
Replace `assets/Rishikesh_S_Resume.pdf` with a new copy (keeping the same filename, or updating `resumePdfPath` in `js/projects.js`).

### 5. Edit About, Skills, Experience, or Education
Edit the corresponding `<section>` directly in `index.html`:
- `#about` — Bio and summary sidebar
- `#skills` — Microcontrollers, Languages, Protocols, and Tools
- `#activities` — Lab experience, awards, certifications, and workshops
- `#education` — Degree, school details, and scores

## Preview Locally

Run any static HTTP server from the project folder:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/` in your browser.

## Deploy Free on GitHub Pages

1. Create a public repository on GitHub named **`RISHIKESH317.github.io`** (for `https://rishikesh317.github.io/`) or another name such as `portfolio`.
2. Initialize Git in this folder and push your files:

   ```bash
   git init
   git add .
   git commit -m "Update embedded systems portfolio"
   git branch -M main
   git remote add origin https://github.com/RISHIKESH317/RISHIKESH317.github.io.git
   git push -u origin main
   ```

3. On GitHub, open **Settings -> Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **`main`** and **`/ (root)`**, and click **Save**.
5. Wait 1–2 minutes and open the published URL shown on the Pages settings page.
