# TZ Portfolio Document

Welcome to the official documentation repository for **TZ Portfolio** — the advanced, open source portfolio extension for Joomla, developed by [TemPlaza](https://www.templaza.com).

This site is built with [Docusaurus](https://docusaurus.io/) and helps site builders, designers and developers install TZ Portfolio, manage portfolio content, extend it with Add-ons, design it with Styles & Layouts, and build their own extensions.

🌐 **Live Documentation**: [https://templaza.github.io/tzportfolio-document](https://templaza.github.io/tzportfolio-document)

## ✨ Features

- 📘 Step-by-step guides from installation to your first portfolio
- 🧩 Administration, custom fields, menu items, add-ons, styles & layouts and modules
- 🛠️ Developer guide: architecture, add-on events, creating add-ons, field types and styles, overriding layouts
- 🔎 Built-in offline search
- 🚀 Built with Docusaurus and deployed to GitHub Pages on every push to `main`

## 🛠️ Local Development

```bash
git clone https://github.com/templaza/tzportfolio-document.git
cd tzportfolio-document
npm install
npm start
```

Then open your browser at http://localhost:3000/tzportfolio-document/

To check a production build (this also catches broken links):

```bash
npm run build
npm run serve
```

## 📁 Structure

| Path | What it is |
| --- | --- |
| `docs/` | All documentation pages, one folder per section. |
| `docs/**/_category_.json` | Sidebar label, position and description of a section. |
| `static/img/` | Images. Put screenshots in `static/img/<section>/` and reference them as `/img/<section>/<file>.png`. |
| `src/` | Homepage, components and CSS. |
| `plugins/lightbox` | Click-to-zoom for images in docs. |

## 🚀 Deployment

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`.
In the repository settings, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** once.

To use a custom domain (e.g. `docs.tzportfolio.com`): add a `static/CNAME` file with the domain, set `url` to `https://docs.tzportfolio.com` and `baseUrl` to `/` in `docusaurus.config.js`, and update `static/robots.txt`.

## 📚 Contributing

Feel free to contribute by opening issues or submitting pull requests! Every page has an **Edit this page** link.
