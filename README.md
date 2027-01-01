# Prism Entertainment website

Source for prismentmt.com: a static, mobile-first site served by GitHub Pages. No build step; edit the HTML files directly.

- `index.html` home, `produce.html`, `develop.html`, `work.html`, `start.html` (inquiry form), `privacy.html`, `404.html`
- `assets/site.css` styles and brand tokens, `assets/site.js` menu, work filters, video player, inquiry form
- `assets/brand/` logo files extracted from the Prism logo pack

Staging notes: text highlighted yellow is placeholder copy. The yellow banner and the `noindex` tag come out at launch.

## Reel page: Spinasana (SPN 1)
- The lead tile on `reel.html` opens a choice of two videos (`<template id="choose-spinasana">`): the Instagram ad, `assets/video/spn-1.mp4` (720x1280, logo ending), and the website hero inside a mockup of spinasanafit.com, looping twice: `spn-hero-site.mp4` (browser window) or `spn-hero-site-phone.mp4` (4:5 phone, used on phones held upright).
- Two mosaic loops and the first vertical open the ad directly.
- Loops: `assets/mosaic/spn-clip-1` and `-2`. Stills: `assets/stills/spn-hair-800/1600.webp`, `promo-spn-clip1.webp`.
- Every mosaic loop on `reel.html` also needs a `-loop.webp` next to its `.mp4`: phones that block video autoplay (iPhone Low Power Mode) show that animated image instead. Make them at the full 24 fps, or they look choppy, and with every frame a keyframe (Pillow: kmin=0, kmax=1), or they turn blocky.
