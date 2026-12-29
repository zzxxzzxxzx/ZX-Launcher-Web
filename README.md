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

- **Material 3 Expressive Tonal Design & Spring Physics**: Borderless tonal elevation, analytical damped-spring `linear()` curves matching `ZXMotionSpecs.kt`, hold-aware M3 ink ripples, Shape Morph press feedback, sliding active indicators for top navigation and segmented controls, **8 Dynamic Color seeds** (**Sky Blue**, **Emerald**, **Amber**, **Sakura**, **Lavender**, **Crimson**, **Teal**, **Mono**), and **System / Light / Dark** modes with circular reveal view transitions.
- **Interactive 8-in-1 Phone Preview & Command Palette 2.0**: Live-clock **ZX Smart Stack 8-in-1** phone mockup with Pause/Play control, interactive app icons, rAF-lerped 3D tilt, **12-lobe scalloped aura**, live **Dynamic Color / Edge Glow / Wallpaper** toggles, plus a **CSP-safe `⌘K` / `Ctrl+K` Command Palette 2.0** supporting arithmetic, percentage shortcuts (`15% of 200`, `1200 - 15%`), and instant section/theme actions.
- **Dual-Channel Release Switcher & GitHub Sync**: One-tap segmented switcher between **Pre-release** and **Stable** builds synced live from GitHub Releases (`10-min sessionStorage` cache) with curated bilingual release notes.
- **13 Native Widgets Gallery**: Filterable catalog spotlighting **ZX Smart Stack 8-in-1** with a **12-lobe scalloped M3 Expressive Analog Clock**, live local-time digital clocks & calendar, animated equalizer, and tactile Quick Toggles.
- **Preset Studio & Offline QR (`qr.js`)**: 1:1 Android-compatible `ZXP1_` / `.zxpreset` generator with multi-stop Edge Glow presets, M3 active-track sliders & checkmark switches, smooth collapsible **Import (`ZXP1_` / `.zxpreset`)** panel, `?preset=` URL hydration, live QR byte capacity meter, and 5 Material 3 widget surface styles.
- **Accessible, SEO-Ready & Zero Dependencies**: Pure semantic HTML5, Vanilla CSS, and Vanilla ES Modules (`159` bilingual TH/EN keys), leak-free staggered scroll reveals with rolling highlight metrics, full `prefers-reduced-motion` and `forced-colors` support, and `SoftwareApplication` JSON-LD metadata ready for GitHub Pages.

## Project Structure / โครงสร้างไฟล์

| File | Description |
| :--- | :--- |
| `index.html` | Semantic HTML5 layout, SEO/JSON-LD metadata, Material 3 components, and Command Palette dialog |
| `styles.css` | Consolidated Material 3 Expressive design tokens (8 Dynamic Color seeds × Light/Dark, error tokens), damped-spring motion system, and responsive layout |
| `app.js` | Bilingual TH/EN engine, sliding M3 indicators, 8-in-1 Smart Stack & live clocks, dual-channel GitHub Releases sync, Preset Studio encoder/decoder, and CSP-safe Command Palette 2.0 |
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
