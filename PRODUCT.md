# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS served from `docs/` on GitHub Pages. No CDN, no build step, no framework.
Local vendored `three.module.min.js` + `GLTFLoader.js` for the live 3D model (no external host).
Bilingual (ar/en) with client-side dictionary. *(Offered and accepted through the project's
existing `project-sites/CORE.md` convention; stack round not re-asked because that convention
already fixes it.)*

## Users

Primary: Minecraft Java Edition players on Fabric who want portable storage and are deciding
whether to install this mod — they arrive from GitHub, read little, and want the mechanism,
the requirements, and the download in seconds. *(inferred from the explicit brief)*

Secondary: other modders browsing the repository. *(inferred)*

## Product Purpose

Ship a mod page that makes the mod's mechanism obvious and gets the jar downloaded. Success =
a visitor understands "a barrel that keeps its contents when broken, opens from the hand, and
shows its contents in a tooltip" within one viewport, and the download button delivers the
latest published release. *(inferred from the explicit brief)*

## Positioning

A vanilla Barrel that behaves like a Shulker Box: 27 slots stored on the item itself
(`minecraft:container` copied by the loot table), so breaking it loses nothing; right-click
the item to open it anywhere; a client tooltip previews the first 5 contents. No commands,
no config, no new blocks. *(confirmed from repository source)*

## Operating Context

- Repository `abdullah4xx/shulker-barrel` (Fabric mod, `main`, `/docs` GitHub Pages).
- Releases are the distribution channel; the site's primary CTA must open the latest release
  asset. *(user-confirmed)*
- Minecraft 26.2 · Fabric Loader 0.19.5 · Fabric API 0.161.0+26.2 · Java 25 · CC0-1.0.
- The site itself must exist in both Arabic (default, RTL) and English (LTR), with an explicit
  language toggle; a dark/light toggle sits beside it. *(user-pinned)*

## Capabilities and Constraints

- 27-slot storage on the barrel item; right-click opens a 3-row chest menu.
- Loot table copies `container`, `custom_name`, `lock`, `container_loot` on break.
- Client tooltip lists up to 5 contents plus `... +N more`.
- The supplied `barrel_minecraft.glb` (Sketchfab export, single mesh, palette texture) must be
  shown **as-is**: no geometry, material, texture or orientation edits. *(user-pinned)*
- Scroll behavior pinned by the user: model **rotates first, then descends**.
- Primary CTA pinned: a button **shaped like the barrel but elongated**, downloading the
  latest release. *(user-pinned)*
- Chrome pinned: **top-right** cluster = GitHub mark, dark-mode toggle, ar/en toggle.
- Page scope pinned: full page like the previous version — hero + features + install +
  compatibility + footer. *(user-confirmed)*
- Undecided: nothing product-side; visual direction is owned by DESIGN.md / surface brief.

## Brand Commitments

- Name: **Shulker Barrel** (mod id `shulkerbarrel`).
- License CC0-1.0; tone plain and practical, no hype.
- Arabic default with English available; technical terms stay in English inside Arabic copy.
- Assets that are binding: `icon.png` (mod icon, wood barrel on `#CED6EB` ground),
  `barrel_minecraft.glb` (hero model, shown unmodified).

## Evidence on Hand

- `src/main/java/...` — `ShulkerBarrelMod`, `ShulkerBarrelClient`, `BarrelKeepContentsMixin`.
- `src/main/resources/data/minecraft/loot_table/blocks/barrel.json`, `fabric.mod.json`.
- `src/main/resources/assets/shulkerbarrel/icon.png` (256×256).
- `docs/assets/img/barrel.glb` — the 3D model the user supplied.
- Built artifact `shulkerbarrel-1.0.0.jar` (106 KB), verified `BUILD SUCCESSFUL`.
- Absent: real in-game screenshots, testimonials, benchmarks. Nothing may be invented for them.

## Product Principles

1. The mechanism is shown, not claimed — the model and the tooltip do the explaining.
2. Nothing ships that the mod does not actually do; every claim traces to source.
3. The download is always the latest release, never a stale file.
4. Both languages are first-class; neither is a translation afterthought.
5. Zero external requests: fonts, scripts and model are served from the repo.

## Accessibility & Inclusion

WCAG AA contrast on text; keyboard-reachable controls; `prefers-reduced-motion` disables the
scroll choreography while keeping the model visible; semantic landmarks and Arabic/English
`lang`+`dir` switching. *(inferred from project conventions in `project-sites/CORE.md`)*
