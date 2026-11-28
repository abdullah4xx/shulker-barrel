---
version: 1
slug: "docs-index-html"
primary_target: "docs/index.html"
related_targets: []
---

# Shulker Barrel — mod landing page (docs/index.html)

## Scope
Single Persuade-mode landing/install page for the Fabric mod, served from `docs/` on GitHub
Pages. Arabic-default RTL with an explicit en toggle; dark/light toggle beside it.

## Audience & job
Players arriving from the repository (modders secondary) who must grasp the mechanism in
seconds — 27 slots stored on the item, contents survive breaking, right-click opens it —
and take the download before they leave.

## Action & proof
Primary action: the elongated barrel-shaped CTA that downloads the latest published release.
Proof: the live 3D barrel model (shown unmodified) under scroll inspection, the interactive
27-slot contents inspector, and the break-and-keep demo.

## Constraints
No CDN or external libraries; every color derived from `icon.png` / the GLB texture; content
visible without JavaScript; `prefers-reduced-motion` honored; model geometry/material/
orientation untouched; scroll rotates the model first, then descends; chrome pinned
top-right (GitHub mark, theme toggle, ar/en toggle); full page — hero, demo, features,
install, compatibility, footer.

## Chosen direction
**The model-viewer** (assigned, 7th of the ordered grounded list): the page is a precision
inspection window for one object. Memorable moment: scrolling turns the barrel under a live
angle readout, then it descends while the contents inspector rises to meet it.

## Unresolved
Nothing product-side. Visual tokens are documented in DESIGN.md at finish.

## Direction contract

**THESIS:** The mod's proof is the object itself — one barrel the page inspects like a
specimen; it refuses the category-default dark marketing hero with screenshot cards, and
refuses the inventory-grid reskin: the model, not a layout trick, carries the mechanism.

**OWN-WORLD:** A precision model-inspection window. Ground taken from `icon.png`: light
`#CED6EB` (its own background) as default, dark `#403A38` (its own shadow) via the toggle;
panels and hairlines in the icon's irons `#B6B5BE`/`#5F5757`; the wood ramp
`#A67943 → #89633C` (GLB texture) owns the elongated barrel CTA. IBM Plex Sans Arabic for
display and IBM Plex Mono for readouts, both vendored locally — the only ar+en pairing that
keeps the zero-external-requests rule. Components: framed inspection panels with mono title
bars, hairline grids, numeric angle/coordinate readouts. Four named raises, one per
declined challenger: **measured registration** — everything snaps to a visible measurement
grid with numeric readouts (labanotation); **single focal plane** — one element at full
brightness while surroundings step down (glyph-rain); **threshold break** — the break moment
is the page's dramatized peak and its contents persist across it (accretion); **ballistic
settle** — reveals ease with mass and one overshoot, never linear (VU-meter).

**STORY:** The visitor meets the barrel turning under inspection, reads what it stores and
what survives breaking, and takes the barrel-shaped CTA carrying the latest release.

**FIRST VIEWPORT:** Full-height inspection window — chrome pinned top-right (GitHub · theme
· ar/en), brand top-left; the barrel model centered on a hairline grid, idle-rotating, with
a live mono angle readout; H1, one-line mechanism sub, and the elongated barrel download
button on the lower start side; a mono scroll cue beneath.

**FORM:** the model-viewer direction, 7th position on the ordered grounded list;
seed:3f0ca304c08f2f19

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish
review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
