# Japamala – Hugo Multilingual PWA

A responsive Progressive Web App for the Holy Rosary / Angelus prayers in **Malayalam** and **English**, built with Hugo.

## Features

- Full multilingual support (ml + en)
- Language switcher (top-right)
- Responsive design (mobile-first)
- Offline support via Service Worker
- Installable PWA (Add to Home Screen)
- Auto-update when new version is deployed
- Clean, warm golden theme

## Project Structure

```
japamala-hugo/
├── hugo.toml                 # Site + multilingual config
├── content/
│   ├── ml/_index.md          # Malayalam homepage
│   └── en/_index.md          # English homepage
├── layouts/
│   ├── index.html            # Main prayer content (ml + en)
│   ├── _default/
│   │   ├── baseof.html
│   │   └── single.html
│   └── partials/
│       ├── head.html
│       ├── language-switcher.html
│       └── modals.html
├── i18n/
│   ├── ml.toml
│   └── en.toml
├── static/
│   ├── assets/
│   │   ├── style.css
│   │   └── script.js
│   ├── icons/
│   │   ├── icon-192.png
│   │   ├── icon-512.png
│   │   └── icon.png
│   ├── manifest.json
│   └── service-worker.js
└── README.md
```

## Quick Start

### 1. Install Hugo (if needed)

```bash
# macOS
brew install hugo

# or download from https://gohugo.io/installation/
```

### 2. Run locally

```bash
cd japamala-hugo
hugo server -D
```

Open http://localhost:1313

- Malayalam: http://localhost:1313/
- English:   http://localhost:1313/en/

### 3. Build for production

```bash
hugo --minify
```

The site will be generated in the `public/` folder.

### 4. Deploy

Upload the contents of the `public/` folder to any static host:

- GitHub Pages
- Netlify
- Cloudflare Pages
- Vercel
- Any regular web server

**Important:** Make sure `service-worker.js` and `manifest.json` are served from the root.

## Updating Content / Cache

Whenever you change content, CSS, or JS:

1. Open `static/service-worker.js`
2. Bump the version:

```js
const CACHE_NAME = 'japamala-v1.0.002';   // ← change this
```

3. Rebuild and redeploy.

Users will automatically get the new version (the page reloads when a new service worker is detected).

## Adding a New Language

1. Add the language in `hugo.toml`
2. Create `content/xx/_index.md`
3. Add content blocks in `layouts/index.html` and `layouts/partials/modals.html`
4. Create `i18n/xx.toml`

## Customization Tips

- Colors & styling → `static/assets/style.css`
- Modals & prayer text → `layouts/index.html` + `layouts/partials/modals.html`
- Icons → replace files in `static/icons/`
- Cache strategy → `static/service-worker.js`

## License

Feel free to use and modify for personal or parish use.
