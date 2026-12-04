# BAGVERSE — React version

A React + TypeScript rebuild of the BAGVERSE luxury handbag concept site.
It lives on the `main` branch of
[`cuunon9x/bagverse`](https://github.com/cuunon9x/bagverse) — the only
branch — and is the live site at <https://cuunon9x.github.io/bagverse/>.
The original vanilla single-file demo is archived at
`archive/index.html` on the same branch.

## Stack

- Vite 8 + React 19 + TypeScript
- [Motion](https://motion.dev) (`motion` package) for the collection slide
  and the bag FLIP flight; CSS for the Ken Burns breathing
- No data URIs: the 31 images live as files under `public/assets/`
- `base: '/bagverse/'` in `vite.config.ts` (GitHub Pages project path)

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # TypeScript + Vite production build -> dist/
npm run preview  # serve the production build locally
```

## Structure

```
public/assets/*.webp   31 images (banners, heroes, floats, blends, fulls)
src/data/catalog.ts    COLLECTIONS / PRODUCTS / SOON + types (all copy, prices,
                       specs, hotspot coordinates — ported verbatim from vanilla)
src/index.css          vanilla CSS verbatim + responsive fixes (see below)
src/lib/               asset() + preloadImage(), fmt() VND, geometry helpers
src/state/store.tsx    useReducer + Context: collection, view, cart, panel, toast
src/hooks/useAutoplay.ts  5s autoplay timer
src/components/        Header, CollectionScene, DetailScene (hotspots),
                       CartDrawer, InfoPanels
src/App.tsx            the engine: slide, FLIP, Ken Burns, drag, keyboard,
                       scene show/hide, bag-zone positioning
.github/workflows/deploy.yml  deploys `main` to Pages on every push
archive/index.html            the original vanilla single-file demo
                              (archived 2026-12-04, 13.6 MB)
```

## Behaviour preserved from the vanilla demo

- 3 open collections (Crimson Muse, Emerald Envy, Ivory Grace), 9 products;
  Midnight Icon, Rosé Affair, Golden Heritage "Coming soon"
- Full-screen banner scenes; autoplay 5s; gentle slide 1.15s; Ken Burns
  breathing 1.00 → 1.06 on a 9s loop (resting scale 1.03, 500 ms ramp);
  bag click FLIP 1.4s into the detail scene (preload + decode before the
  flight, `contain` + uniform scale, ambient/Ken Burns frozen during flight,
  300 ms landing fade); 4 hotspot annotations (LEATHER / STITCH / ATELIER /
  SIZE) with leader lines pointing at the exact part of the bag; cart with
  `mailto:atelier@bagverse.example` order request; Collections / Atelier /
  Journal / Boutiques panels; arrows, dots, swipe/drag, keyboard
- Breakpoints 900 / 760 / 420 px; all English copy, names, prices, specs,
  hotspot coordinates and timings unchanged

## Responsive fixes (vs the vanilla audit, 2026-12-04)

The vanilla mobile audit found at 390 px: a 61 px horizontal scroll in
`section#sceneCol` (giant word at 44vw), a clipped 3rd thumbnail and a
wrapping `01 / 03` counter. Fixed here in `src/index.css`:

- `.scene-col` gets `overflow-x: clip`, `touch-action: pan-y` and
  `overscroll-behavior: contain` at ≤ 900 px (a horizontal swipe can
  never pan the scene sideways)
- giant word reduced to 28vw with `max-width: 100vw`
- pager counter `white-space: nowrap`, bottom bar may wrap, thumbnails
  shrunk (2.8rem, 2.5rem ≤ 360 px), smaller arrows (2.7rem)
- on mobile the whole text block sits lower: `.col-left` top padding
  9rem, so the words clear the model's face and the pager lands closer
  to the bottom edge (2026-12-04)
- the mobile bag tap zone is now positioned over the painted bag
  (measured per banner) instead of the generic CSS box
  (`positionBagUI` in `src/App.tsx`)

## Deploying (single branch: `main`)

Every push to `main` builds and deploys via
`.github/workflows/deploy.yml` (GitHub Actions). In GitHub repo
**Settings → Pages → Build and deployment**, Source =
**GitHub Actions**. The workflow is pinned to `branches: [main]`.

> Do not push this with the GitHub MCP: it rejects binary files and large
> requests. Push from a terminal (or the browser) instead.

## Verification done locally (2026-12-04)

- `npm run build` passes (tsc + Vite); `dist/` is 7.4 MB, 31 webp assets,
  `.nojekyll` present, asset URLs under `/bagverse/`, zero data URIs
- 39 functional checks in jsdom against the production build — all pass:
  mount, collection slide (Next/prev/arrows/panel/keyboard), bag-zone and
  thumbnail FLIP into detail (4 hotspots, correct blend image, name/price),
  add to cart, qty +/−, totals (54.000.000₫ → 108.000.000₫), back to
  collection, panels (3 live + 3 coming-soon), autoplay advancing
  Crimson → Emerald in ~5 s, mailto checkout href verified by direct call
  to `checkoutHref` (items, quantities, total 144.000.000₫ for a
  1× Muse Tote + 2× Envy Chain test cart)
- Still needs a real phone/browser check: pixel layout at 390 px (the
  61 px scroll fix is CSS-verified, not pixel-measured), a real tap on
  the mobile bag zone, and the FLIP smoothness by eye — the headless
  Chromium in this VM cannot render (it exits without drawing), so no
  screenshot check was possible here.

<!-- Deploy retry 2026-12-05 -->
