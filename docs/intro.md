---
sidebar_position: 1
slug: /intro
---

# What is TZ Portfolio?

**TZ Portfolio** is an open source, advanced portfolio extension for Joomla, developed by [TemPlaza](https://www.templaza.com) since 2014. It gives you everything you need to present work — projects, products, galleries, case studies, team members, music, real estate and much more — and lets you shape both the data and the design of every item.

TZ Portfolio is built around a small, stable **core** that you extend with two systems:

- **Add-ons** add features. An add-on can bring a new media type (an image, a gallery, a video), a new content block (an accordion, a form, a pricing table, a button), a new type of custom field, or extra information about authors. You install only the add-ons you need.
- **Styles** control the presentation. A Style is a design package; a **Layout** is a configuration of that Style. With the drag & drop **Layout Builder** you decide which parts of an item appear, in which order and in how many columns — and you can assign different Layouts to different menus, categories or articles.

:::info[TZ Portfolio 5]
This documentation covers **TZ Portfolio 5**, which runs on **Joomla 5 and Joomla 6** (PHP 8.1 or newer). TZ Portfolio 5 is a component of its own, separate from TZ Portfolio+: it keeps its data in its own tables and can [copy your TZ Portfolio+ content](./getting-started/migrating-from-tz-portfolio-plus.md) when you choose to. Documentation for older versions (TZ Portfolio+, v2, v3) is kept on [tzportfolio.com](https://tzportfolio.com/help/document.html).
:::

## Key Features

- Built for Joomla 5 & Joomla 6, PHP 8.1+, using the modern Joomla MVC, namespaces and dependency injection
- A stable core with two portfolio views: **Portfolio** (listing) and **Single Article**
- **Add-on system** to extend functionality — media types, content blocks, extra fields, user information — installable by upload or online, in one click
- **Style system** with a visual drag & drop **Layout Builder** (widths per screen size, undo/redo, JSON import/export), presets and assignment to menus, categories and articles
- **Custom fields** organised in Field Groups, assignable per category, with field types such as text, textarea, dropdown list, multiple select, radio and checkboxes
- **Multiple categories** per item (one main category and any number of secondary categories) with multi-level category filtering
- Ajax filtering by categories or tags, sorting, first-letter filter, masonry grid with **columns per screen size**, **Ajax "load more" button** or **infinite scroll**
- **Advanced search** including custom fields
- Five media types in the core package: **Image** (automatic image sizes, lightbox and **watermarks**), **Image Gallery**, **Video**, **Audio** and **Quote**
- Featured articles, tags, date archives, author pages and **front-end submission** ("My Articles" and "Create Article")
- Fine-grained **ACL** for articles, categories, field groups, fields, tags, add-ons, styles, layouts and extensions
- **SEO-friendly** advanced SEF router with configurable URL prefixes
- A light, dependency-free layout layer (`tp-*` classes) instead of UIkit, so your pages load less CSS and JavaScript
- **Migrate from TZ Portfolio+** in a few clicks
- **Multilingual**: content language and associations, with language files per part that you can translate and override
- Ten bundled modules: Portfolio, Categories, Tags, Filter, Articles Archive, Articles, Carousel, Flex Grid, Infinite Carousel and Single Article
- Free and open source under the GNU GPL

## How the pieces fit together

| Concept | What it is | Where you manage it |
| --- | --- | --- |
| Article | One portfolio item: title, text, media, custom fields, tags | **TZ Portfolio → Articles** |
| Category | Groups articles; an article has one main and optional secondary categories | **TZ Portfolio → Categories** |
| Field Group / Field | Your own structured data (e.g. *Client*, *Year*, *Price*) | **TZ Portfolio → Field Groups / Fields** |
| Add-on | A package that adds features | **TZ Portfolio → Addons** |
| Style | A design package | **TZ Portfolio → Styles** |
| Layout | A configuration of a Style built with the Layout Builder | **TZ Portfolio → Layouts** |
| Menu item | Shows a TZ Portfolio view on the front-end | **Menus → (your menu) → New** |

## Why choose TZ Portfolio?

TZ Portfolio has been developed and maintained by TemPlaza for more than a decade. It is designed for both site builders and developers: site builders get a complete portfolio without writing code, and developers get a clean, documented add-on and style API to build exactly what a project needs.

Ready? Continue with [Getting Started](./getting-started/introduction.md).
