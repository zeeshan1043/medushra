# Medushra: standalone version

A static web app. No server, no accounts, no AI service, no running cost beyond hosting.

## Put it online
1. Create an account with any static host (Netlify, Cloudflare Pages or GitHub Pages).
2. Upload this whole folder. `index.html` must be at the top level.
3. Open the web address on a phone and choose "Add to Home Screen". It then opens like an app and works offline.

Opening `index.html` directly from a folder also works, without the offline and install features.

## Good to know
- Each student's progress stays in their own browser. Profile > Back up or move my progress copies it to another device.
- Reviews and error reports are kept on the reviewer's device. They send them with "Copy my review".
- Shared accounts need a backend. `js/store.js` is the only file that reads or saves data, so that is the file to replace.
- After changing any file, change `V` in `sw.js` so phones pick up the new version. Pictures sit in their own cache (`medushra-pics`); list changed pictures in `D`.

## Files
- `js/content-a.js`, `content-b.js`, `content-c.js`: topics, facts and questions; `js/content-deep.js`: in-depth notes and case questions; `js/content-pharm.js`, `js/content-path.js`, `js/content-med.js`, `js/content-surg.js`, `js/content-obg.js` and the other `js/content-<subject>.js` files: one file per subject; `js/content-extra.js`: extra clinical questions and longer wrong options (load it last); `js/algos.js`: decision flowcharts; `js/zoom.js`: picture viewer
- `js/plates.js`, `img/`: atlas plates and hidden-label positions
- `js/memory.js`: revision schedule (FSRS) and exam formats
- `js/practice.js`: rule-based questions and answer marking
- `js/path.js`: order of units and topics, progress, milestones
- `js/models.js`, `models/`, `vendor/three3d.js`: 3D models and their facts
- `js/labs.js`: simulations
- `js/charts.js`: charts
- `img/ink/`: sketch plates; `img/*.webp`: the same plates in colour
- `js/app.js`, `style.css`: screens and design

## Status and licences
Medical content is a draft and has not been signed off by a doctor.
Plates: OpenStax Anatomy and Physiology 2e and Microbiology, from releases offered under CC BY 4.0
(before 19 March 2026; newer releases are non-commercial). Keep the credits screen in the app.
Fonts: Cormorant and Hanken Grotesk (SIL Open Font Licence). The heart emblem and the 3D subject covers and 3D models are original.
3D viewer: three.js (MIT licence).
Confirm this position with OpenStax or a lawyer before charging for the app.
