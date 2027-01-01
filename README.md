# Steadyday Landing

A scroll-led, 3D interactive landing page for the Steadyday Android app.

## Stack
- Vanilla HTML, CSS and JavaScript
- Three.js for the procedural 3D phone scene
- GSAP + ScrollTrigger for scroll-linked movement and section reveals
- No framework or build step; deploy the repository root as a static site

## Screenshots
The ten original app screenshots are loaded directly from the repository root. Keep their existing filenames unless you also update the image paths in `index.html`.

## Deployment
Enable GitHub Pages from the `main` branch, root folder, or connect this repository to Cloudflare Pages with no build command and `/` as the output directory.

## Download
The Android download button points to the signed `latest-apk` release asset in the Steadyday app repository.

## Accessibility and performance
The page includes a reduced-motion mode, responsive layout, capped renderer pixel ratio, lazy-loaded screenshots, and a CSS-first fallback if WebGL is unavailable.
