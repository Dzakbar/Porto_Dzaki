# DESIGN.md: Porto Dzaki (Tactile Analog Notebook x Figma-Craft)

> Reading this as: Personal software & front-end AI portfolio for recruiters and freelance clients, in a tactile ruled-notebook and Figma-craft style inspired by `1113937289125285354.jpeg`, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

Dial: ENERGY 3 / RHYTHM 3 / MOTION 3

## 1. Identity & Brand Direction
- **Owner:** Dzaki Ikbaar Fadhilah Rizky (Software Engineering student at IPB University; Software Engineer & Front-End AI Engineer).
- **Personality:** Direct, hands-on, human, anti-corporate. Contrasts crisp digital craft motifs (vector selection boxes, pixel-stepped display type, monospace file tabs) with physical desk artifacts (ruled notebook paper, taped Polaroids, die-cut manila file folders, torn highlighter swatches, and a yellow Post-it contact note).
- **Identity Motifs:**
  1. Horizontal ruled notebook sheet spanning the full canvas.
  2. Figma vector selection bounding box (`1.5px` stroke + 4 square corner handles) around `DZAKI IKBAAR` and `CONTACT`.
  3. Die-cut manila file folders with chamfered `45deg` top tabs (`PROJECT 01` through `PROJECT 05`).
  4. Taped tilted Polaroid photos with translucent masking tape strips and handwritten captions.

## 2. Color System (Verified WCAG 2.2 AA >= 4.5:1)
- **Light Mode (Warm Notebook Paper, default):**
  - Ground: `#F5F5F3` with `#E5E3DD` horizontal ruled lines every `24px`
  - Paper Card / Polaroid Frame: `#FFFFFF` / Cream folder `#EAE6DC`
  - Primary Ink: `#191512` (16.62:1 on paper)
  - Secondary / Muted Ink: `#3B3632` (10.93:1) / `#5C5650` (6.63:1)
  - Interactive Highlighter Swatches (user-selectable via top-right navbar dots):
    - Marigold (default): `#F1CD8B` (11.96:1 with `#191512`)
    - Mint: `#B6E5D1` (13.06:1 with `#191512`)
    - Cobalt: `#C7D7FE` (12.60:1 with `#191512`)
  - Folder Surfaces: Cobalt `#2346B2` (`#FFFFFF` ink, 8.11:1), Charcoal `#191512` (`#F6F5F2` ink, 16.64:1), Marigold `#EBC155` (`#191512` ink), Cream `#EAE6DC` (`#191512` ink), Mint `#BCE3D1` (`#191512` ink).
  - Post-it Note: `#EFE0A8` (13.74:1 with `#191512`).
- **Dark Mode (Night Desk):**
  - Ground: `#141311` with `#262420` horizontal ruled lines every `24px`
  - Elevated Surface: `#1D1B18` / `#262420`
  - Primary Ink: `#F5F4F0` (16.87:1)
  - Secondary / Muted Ink: `#D6D3CD` (12.43:1) / `#A39E95` (6.97:1)
  - Interactive Highlighter Swatches: Marigold `#F1CD8B` (12.24:1), Mint `#7CE0B3` (11.64:1), Cobalt `#93B4FD` (9.01:1) paired with `#141311` dark ink.

## 3. 4-Voice Variable Typography (R-06)
- **Display (`Pixelify Sans`):** Condensed blocky pixel-stepped display for primary section headings (`DZAKI IKBAAR`, `FEATURED WORKS`, `BEYOND THE CODE`, `CONTACT`, `LET'S TALK`).
- **UI & Prose (`Plus Jakarta Sans`):** Clean neo-grotesk for value statements, career records, and case study reading.
- **Handwritten (`Caveat`):** Human felt-tip script for personal annotations (`my name is`, `about me!`, `explore my work!`, Polaroid captions).
- **Archival Metadata (`JetBrains Mono`):** Compact monospace for utility navbar cells, folder tabs (`PROJECT 01`), dates, and stack labels.

## 4. Radii, Elevation & Glassmorphism (R-10, R-11, R-12)
- **Radii:** Sharp `0px` to `2px` on structural utility chrome (nav cells, buttons, vector boxes, Post-it note), `6px` on folder tab corners & skill stickers, `12px` on Case Study sheet overlay. Zero generic pill-everywhere styling.
- **Elevation:** Flat paper plane for text and utility bars; subtle realistic paper shadows reserved strictly for physical taped desk artifacts (Polaroids, Post-it note) and the Case Study sheet / Lightbox overlays.
- **Glassmorphism:** `0` blurred elements (`backdrop-filter: none` everywhere; solid opaque paper chrome and crisp translucent dark scrims on modals).

## 5. Motion System (R-19, MOTION 3)
- Powered by GSAP (`SplitText`, `Timeline`, `ScrollTrigger`, `ScrollToPlugin`, `Flip`, `Draggable`, `quickTo`) via `src/lib/gsap.js`.
- Every animation runs inside `useGSAP(..., { scope })`, animates GPU properties (`transform`, `autoAlpha`), and stops under `prefers-reduced-motion: reduce`.

## 6. One-Line Decision Reasons (R-31)
- **Color:** Warm ruled paper and charcoal ink recreate a physical engineering notebook while interactive highlighter swatches let the visitor switch the active desk marker without losing WCAG AA contrast.
- **Layout:** Each section uses a distinct physical-desk composition (vector-box hero, Polaroid about spread + career ledger, overlapping die-cut folders, draggable Polaroid board, Post-it note form) matching RHYTHM 3.
- **Typography:** Four distinct font voices separate display landmarks, readable prose, handwritten personal notes, and archival file metadata.
- **Spacing:** Generous open ruled-paper margins separate dense artifact clusters so every screen has one clear focal point.
- **Cards:** Projects live inside physical die-cut folders rather than generic rectangle cards, and career entries sit on a clean ruled ledger.
- **Icons:** Bespoke inline SVGs handle stationery accents (pencil arrows, smiley, folder icons) while real `react-icons/si` brand glyphs identify technologies.
- **Motion:** GSAP choreography brings physical desk interactions to life (folder pull-out, `Flip` drawer-to-grid switch, `Draggable` Polaroids, `SplitText` hero entrance).

## 7. Owner Overrides (R-37)
- **Ruled Notebook Lines (`R-07`):** Approved by owner as the core physical-notebook identity motif.
- **Multi-Color Stationery Swatches (`R-29`):** Approved by owner as interactive highlighter swatches and folder color-coding, anchored on the 3 core system colors (paper, ink, active highlighter).
