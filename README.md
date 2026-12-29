<p align="center">
  <img src="assets/zx-icon.png" alt="ZX Launcher Logo" width="112" height="112" />
</p>

<h1 align="center">ZX Launcher Website</h1>

<p align="center">
  <strong>Material 3 Expressive showcase website for <a href="https://github.com/zzxxzzxxzx/ZX-Launcher">ZX Launcher v16.7.3</a>.</strong><br />
  <em>เว็บไซต์ทางการแนะนำแอป ZX Launcher สไตล์ Material 3 (รองรับภาษาไทยและอังกฤษ)</em>
</p>

<p align="center">
  <a href="https://zzxxzzxxzx.github.io/ZX-Launcher-Web/">Live Website</a> •
  <a href="https://github.com/zzxxzzxxzx/ZX-Launcher">Main App Repository</a> •
  <a href="https://github.com/zzxxzzxxzx/ZX-Launcher/releases">Pre-release APK</a> •
  <a href="https://github.com/zzxxzzxxzx/ZX-Launcher/releases/latest">Latest Stable</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Design-Material%203%20Expressive-1E90FF?style=flat-square" alt="Material 3 Expressive" />
  <img src="https://img.shields.io/badge/Dependencies-Zero%20(Vanilla%20HTML%2FCSS%2FESM)-00897B?style=flat-square" alt="Zero Dependencies" />
  <img src="https://img.shields.io/badge/Languages-TH%20%2F%20EN-6750A4?style=flat-square" alt="Bilingual TH/EN" />
  <img src="https://img.shields.io/badge/License-Apache%202.0-525866?style=flat-square" alt="Apache 2.0 License" />
</p>

---

## Highlights / จุดเด่นของเว็บไซต์

- **Material 3 Expressive Tonal Design**: Borderless tonal elevation, authentic M3 press Shape Morph & State Layer Ripple, **8 Dynamic Color seeds** (**Sky Blue**, **Emerald**, **Amber**, **Sakura**, **Lavender**, **Crimson**, **Teal**, **Mono**), and **System / Light / Dark** modes with full cross-browser fallback.
- **Interactive Phone Preview & Command Palette 2.0**: Auto-cycling **ZX Smart Stack** phone mockup with live **Dynamic Color / Edge Glow / Tonal Surface** toggles, plus a working **`⌘K` / `Ctrl+K` Command Palette 2.0** featuring live math evaluation and instant section/theme commands.
- **Dual-Channel Release Switcher & GitHub Sync**: One-tap segmented switcher between **Pre-release** and **Stable** builds synced live from GitHub Releases (`10-min sessionStorage` cache) with curated bilingual release notes.
- **13 Native Widgets Gallery**: Filterable catalog spotlighting **ZX Smart Stack 8-in-1** with live local-time analog & digital clocks, animated equalizer, and tactile Quick Toggles.
- **Preset Studio & Offline QR (`qr.js`)**: 1:1 Android-compatible `ZXP1_` / `.zxpreset` generator with **Quick Presets**, **Import (`ZXP1_` / `.zxpreset`)**, `?preset=` URL hydration, live QR byte capacity meter, and 5 Material 3 widget surface styles.
- **Accessible, SEO-Ready & Zero Dependencies**: Pure semantic HTML5, Vanilla CSS, and Vanilla ES Modules (`155` bilingual TH/EN keys), staggered scroll-reveal with full `prefers-reduced-motion` support, and `SoftwareApplication` JSON-LD metadata ready for GitHub Pages.

## Project Structure / โครงสร้างไฟล์

| File | Description |
| :--- | :--- |
| `index.html` | Semantic HTML5 layout, SEO/JSON-LD metadata, Material 3 components, and Command Palette dialog |
| `styles.css` | Material 3 tonal tokens (8 Dynamic Color seeds × Light/Dark), responsive layout, and M3 Expressive motion |
| `app.js` | Bilingual TH/EN engine, dual-channel GitHub Releases sync, Preset Studio encoder/decoder, and Command Palette 2.0 |
| `qr.js` | Zero-dependency offline SVG QR code generator (UTF-8 up to 458 bytes) |
| `assets/` | App icons (`zx-icon.svg`, `zx-icon.png`) |

## Local Preview / รันทดสอบในเครื่อง

Because `app.js` uses native ES Modules (`type="module"`), serve the folder over a local HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Credits & License / เครดิตและสัญญาอนุญาต

- Built for **[ZX Launcher](https://github.com/zzxxzzxxzx/ZX-Launcher)**, based on **[Lawnchair 16 (`16-dev`)](https://github.com/LawnchairLauncher/lawnchair)** and **AOSP Launcher3**.
- Maintained by **[zzxxzzxxzx](https://github.com/zzxxzzxxzx)**.
- Licensed under the **Apache License, Version 2.0**. See [LICENSE](LICENSE) for full details.
