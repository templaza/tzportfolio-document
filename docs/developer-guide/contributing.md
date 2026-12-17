---
sidebar_position: 7
---

# Contributing & Building

The source of TZ Portfolio is at [github.com/templaza/tz_portfolio](https://github.com/templaza/tz_portfolio). This page describes how the package is tested and how to rebuild the Layout Builder.

## Continuous integration

Every push is checked by the **CI** workflow (GitHub Actions):

1. **Lint** – PHP syntax check of all PHP files on PHP 8.1, 8.2, 8.3 and 8.4.
2. **Install test** – the package is built, installed with the setup wizard on Joomla 5 and on Joomla 6, and the main administrator and site pages are opened to check that they load.
3. **Download** – each green run offers the installable zip as a download (a build artifact of the run).

A version tag such as `v5.0.0` also attaches the package to a draft GitHub Release. Documentation-only changes (`*.md`) do not start the workflow.

## Rebuild the Layout Builder

The [Layout Builder](../styles-and-layouts/layout-builder.md) is a web component, `<tzp-layout-builder>`, written in plain JavaScript without a framework. Its source is in `dev/layout-builder` and is not part of the install package.

```bash
cd dev/layout-builder
npm install
npm run build   # writes media/com_tz_portfolio/js/layout-builder(.min).js
```

`npm run watch` rebuilds on every change. The main files are:

| File | What it holds |
| --- | --- |
| `src/schema.js` | The layout schema (v2), widths per screen size and the conversion of old (v1) layouts. Keep it in step with `LayoutBuilderHelper.php`. |
| `src/store.js` | The layout tree, the selection and the undo/redo history. |
| `src/builder.js` | The custom element: library, canvas, settings panel, drag and drop, resizing. |
| `src/catalog.js` | Element groups and row presets. |

Texts come from language keys that start with `COM_TZ_PORTFOLIO_LB_`. Add new keys to `languages/admin/en-GB/com_tz_portfolio.ini`.
