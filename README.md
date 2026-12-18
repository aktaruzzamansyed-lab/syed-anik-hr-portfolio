# Syed Aktaruzzaman Anik — HR Portfolio

Personal portfolio of Syed Aktaruzzaman Anik, Senior Executive, Human Resources at Workspace Infotech Limited (Dhaka). Live: https://syed-anik-hr-portfolio.vercel.app

## How it works

- The whole page is one static file: `public/home.html` (HTML, CSS and a small script, no build step needed for edits).
- `next.config.js` rewrites `/` to `/home.html`, so the Vercel project keeps building as a Next.js app.
- The photo is `public/syed-aktaruzzaman-anik.jpeg`; the downloadable CV is `public/Syed_Aktaruzzaman_Anik_CV.pdf`.

## Editing content

Open `public/home.html` and edit the text directly. Repeated items (systems map, core HR cards, career changelog, tools, education) are arrays in the script at the bottom of the file.

## Run locally

```bash
npm install
npm run dev
```
