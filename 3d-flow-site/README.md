# Flow — 3D scroll website

React + Three.js (via @react-three/fiber) se bana scroll-driven 3D website.
Scroll karte hi 4 image panels 3D space mein depth, rotation aur position ke saath move karte hain.

## Setup / chalane ka tarika

```bash
npm install
npm run dev
```

Browser mein `http://localhost:5173` khol lein.

Production build banane ke liye:

```bash
npm run build
```
Output `dist/` folder mein milega — yeh kisi bhi static host (Vercel, Netlify, GitHub Pages) par deploy ho sakta hai.

## Apni images lagana

Abhi 4 placeholder images hain yahan:
```
public/placeholders/panel-1.jpg
public/placeholders/panel-2.jpg
public/placeholders/panel-3.jpg
public/placeholders/panel-4.jpg
```

Bas apni images ko isi naam se isi folder mein daal dein (replace kar dein) — code mein kuch change nahi karna padega.

**Recommended image size**: 800×1000px ya us jaisa portrait ratio (4:5), taaki panels mein crop/stretch na ho.

Agar aapko 4 se zyada ya kam panels chahiye, ya alag image names use karne hain, toh yeh 2 files edit karein:
- `src/components/Scene3D.jsx` — `PANEL_TEXTURES` array aur `PANEL_COUNT`
- `src/components/ContentSections.jsx` — `sections` array (text content)

## Customize karna

| Kya change karna hai | Kahan |
|---|---|
| Colors (accent, background) | `src/index.css` — `:root` variables |
| Fonts | `src/index.css` — top `@import` line, aur `--font-display` / `--font-body` |
| Section text/copy | `src/components/ContentSections.jsx` |
| Header text | `src/components/Header.jsx` |
| 3D panel size, rotation amount, depth spacing | `src/components/Scene3D.jsx` |

## Structure

```
src/
  components/
    Scene3D.jsx        3D canvas — panels, camera movement
    ContentSections.jsx  Text overlays for each section
    Header.jsx          Fixed top navbar
    ScrollProgress.jsx   Right-side coral progress line
  App.jsx               Wires everything + tracks scroll %
  index.css             Design tokens, fonts, resets
public/
  placeholders/         Replace these 4 images with your own
```
