# Steadyday cinematic scroll experience

Vanilla HTML, CSS and JavaScript with Three.js, GLTFLoader, GSAP and ScrollTrigger. No React, Next.js, Tailwind or build step.

## Structure
- index.html — content, navigation, loading screen and five story panels.
- css/style.css — Apple × Nothing-inspired responsive design.
- js/scene.js — Three.js renderer, camera, lighting, GLB loader, procedural fallback and disposal.
- js/animation.js — editable camera and product keyframes.
- js/scroll.js — pinned 500vh reversible scroll story.
- js/main.js — loading, startup, mobile menu and cleanup.
- assets/product.glb — optional user-supplied model; see assets/README.md.

## Scroll control
ScrollTrigger pins the 3D stage while the 500vh scroll region passes. Its progress from 0 to 1 is interpolated through KEYFRAMES in js/animation.js. Every update sets object position, rotation, scale and camera position/FOV. Because pose is computed from absolute scroll progress, reverse scrolling reverses the 3D scene. GLB animation clips use AnimationMixer.setTime(progress * clipDuration).

## Customise
1. Replace model: add assets/product.glb.
2. Camera: edit cx, cy, cz, tx, ty, tz and fov in js/animation.js.
3. Timing: edit keyframe at values.
4. Text: edit [data-story] articles in index.html.
5. Colours: edit CSS variables in css/style.css and materials in js/scene.js.
6. Add stages: add keyframes and matching story panels, then adjust stage-index calculation in js/scroll.js.
7. GLB animations: export clips in the GLB; the first setup scrubs mixer time through scroll.

## Preview
Serve the repository root over HTTP (ES modules and GLB loading do not work reliably from file://). Cloudflare Pages uses root output and no build command.

The ten original screenshots stay in the repository root. The Android CTA retains the existing signed release URL. A procedural phone placeholder is used until product.glb is supplied.
