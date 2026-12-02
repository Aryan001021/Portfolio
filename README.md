# Aryan — Game Developer Portfolio

Static portfolio showcasing shipped and upcoming Steam titles, Unity gameplay systems, custom URP/HLSL shaders, and playable WebGL demos.

## Structure
- `index.html` — Main portfolio (Hero, About, Steam & System Projects, Experience Timeline, Technical Skills, Contact, and inline WebGL Demo Modal)
- `demos.html` — Dedicated interactive WebGL Demo Arcade for playable itch.io builds
- `styles.css` — Responsive dark-tech theme and layout system
- `script.js` — Project category filtering, lazy YouTube embeds, demo modal/arcade switcher, and scroll animations
- `Resume 2026.pdf` — Downloadable CV (generated from `resume.tex`)

## Local Preview
Serve the root folder with any static HTTP server (zero build step required; GitHub Pages compatible):

```bash
python -m http.server 8080
```
