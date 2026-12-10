# Sharewise — SparkX '26 Submission 2 (UI & UX Prototyping)

This folder contains the **Submission 2** deliverables for **Team TechX** (`Sharewise — Share more. Waste less.`).

## Folder contents
- `prototype-export/` — Built, responsive static HTML/CSS/JS export of the interactive prototype (all 19 wireframe screens `WF 01`–`WF 17`).
- `walkthrough/` — Place backup walkthrough recording or annotated screenshots here.
- `SparkX26_S2_TeamID.pdf` — Add the final 5-page Submission 2 PDF here before tagging `submission-2`.

## Running the interactive prototype
### Option 1: Run locally with Vite (recommended for development & live preview)
```bash
cd prototype
npm install
npm run dev
```

### Option 2: Preview the static export (`docs/submission-2/prototype-export/`)
Because the export uses ES modules, serve it with any static server (e.g. `npx serve docs/submission-2/prototype-export`) or deploy `prototype/` to Vercel / Netlify / GitHub Pages for the public clickable prototype link.

## Competition UX Features
- **Instant Role Switching (No Credentials Required):** Use the top utility bar (`Donor`, `Recipient`, `Volunteer`, `Household`, `Admin`) or `WF 01` Role Selection cards to switch roles immediately.
- **All-Device Responsive:** Mobile-first bottom navigation (`< 960px`), tablet 2-column grids, and desktop sidebar navigation (`>= 960px`).
- **Accessibility & Localization:** `44px+` touch targets, `EN / SI / TA` language selector, `Low-Data` mode toggle, and status badges that pair color with icons and text (`ACCEPT`, `RESTRICT`, `REJECT`, `REVIEW`).
- **All 19 Screens Connected:** Click **All Screens** in the top bar to jump to any screen (`WF 01`–`WF 17`) or walk the complete end-to-end journey.
