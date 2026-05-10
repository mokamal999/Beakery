# Engage Bakery (Family Bakery)

A responsive, static bakery landing page built with **HTML**, **CSS**, and a small amount of **JavaScript** for UI interactions (e.g., mobile navigation).

## Features

- Responsive layout (mobile/tablet/desktop)
- Multi-section single-page design:
  - Home (hero + navigation)
  - About
  - Our Offer (Our Baking)
  - Our Location (Gallery section)
  - Contact (with embedded Google Map)
  - Footer
- Uses:
  - **Google Fonts** (Alegreya Sans + Alegreya)
  - **Font Awesome** (via local assets)

## Project structure

```text
.
├─ index.html
├─ css/
│  ├─ all.min.css
│  ├─ main.css
│  └─ media.css
├─ js/
│  ├─ all.min.js
│  └─ index.js
├─ images/
└─ webfonts/
```

## How to run locally

Since this is a static site, you can run it in either of these ways:

### Option 1: Open in your browser

1. Open `index.html` directly in your browser.

### Option 2: Use a static server (recommended)

Some features (especially assets and relative paths) work more reliably with a server.

- With Python:
  ```bash
  python -m http.server 5500
  ```
- Then open: `http://localhost:5500`

## GitHub Pages

To deploy:

1. Push the repo to GitHub.
2. In **Settings → Pages**:
   - Set **Source** to the root of the repository (your `index.html` must be at the repo root).
3. Save and open the generated Pages URL.

## Customization

- Edit content and navigation targets inside `index.html`.
- Update styles in `css/main.css` and `css/media.css`.
- Edit any interaction logic in `js/index.js`.
