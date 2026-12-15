---
sidebar_position: 6
---

# Overriding Layouts

You can change the HTML of TZ Portfolio without editing core files, so your changes survive updates. There are three kinds of templates, each with its own override locations.

## 1. Component views

The front-end views (`portfolio`, `article`, `categories`, `date`, `search`, `myarticles`, `form`) are standard Joomla views, so the normal **Joomla template override** mechanism applies:

```text
templates/<your-template>/html/com_tz_portfolio/<view>/<file>.php
```

The originals are in `components/com_tz_portfolio/tmpl/<view>/`. Examples:

| Original | Override |
| --- | --- |
| `tmpl/portfolio/default_item.php` (one grid item) | `templates/cassiopeia/html/com_tz_portfolio/portfolio/default_item.php` |
| `tmpl/article/default_title.php` (*Title* block) | `templates/cassiopeia/html/com_tz_portfolio/article/default_title.php` |
| `tmpl/article/default_media.php` (*Media* block) | `templates/cassiopeia/html/com_tz_portfolio/article/default_media.php` |

You can create them from **System → Site Templates → (your template) → Create Overrides → Components → com_tz_portfolio**.

Each Layout Builder block of the article page is one `default_<block>.php` file: `title`, `media`, `introtext`, `fulltext`, `extrafields`, `tags`, `category`, `parent_category`, `author`, `author_about`, `created_date`, `modified_date`, `published_date`, `hits`, `icons`, `project_link`, `related`.

## 2. Add-on views

Add-on templates (for example the Vote block or the Image media) live in `components/com_tz_portfolio/add-ons/<group>/<name>/tmpl/<view>/default.php`. They can be overridden in the **style** or in the **Joomla template**. Locations, from lowest to highest priority:

```text
# in the default Layout's style, then in the current Layout's style
components/com_tz_portfolio/styles/<style>/html/com_tz_portfolio/<layout>/<view>/ado_<group>_<name>/default.php

# in the Joomla template, for every style
templates/<template>/html/com_tz_portfolio/<view>/ado_<group>_<name>/default.php

# in the Joomla template, for one style and sub-layout only
templates/<template>/html/com_tz_portfolio/styles/<style>/<layout>/<view>/ado_<group>_<name>/default.php
```

- `<layout>` is the value of the Layout's **Layout** option (usually `default`).
- `<view>` is the TZ Portfolio view: `article`, `portfolio`, `date`…
- The legacy prefix `plg_` (e.g. `plg_content_vote`) is still recognised for old overrides.

Example — change the Vote widget on article pages for every style:

```text
templates/cassiopeia/html/com_tz_portfolio/article/ado_content_vote/default.php
```

Copy the original from `components/com_tz_portfolio/add-ons/content/vote/tmpl/article/default.php` and edit the copy.

## 3. Field types

Field type templates (`input.php`, `output.php`, `searchinput.php`) are overridden in the style:

```text
components/com_tz_portfolio/styles/<style>/html/com_tz_portfolio/<layout>/ado_extrafields_<type>/output.php
```

or, when the Layout has the option `override_html_template_site` enabled, in the Joomla template:

```text
templates/<template>/html/com_tz_portfolio/ado_extrafields_<type>/output.php
```

## From UIkit to tp classes

TZ Portfolio 5 no longer loads UIkit. Its layouts use a small layout layer of its own, `media/com_tz_portfolio/css/grid.css` (Web Asset `com_tz_portfolio.grid`), with the same breakpoints as UIkit: `@s` from 640 px, `@m` from 960 px, `@l` from 1200 px and `@xl` from 1600 px. The component stylesheet `site.css` (Web Asset `com_tz_portfolio.site`) styles the views and can be turned off with **Options → Advanced Options → Load Component CSS**. The Portfolio grid script is `tp-portfolio.js` (Web Asset `com_tz_portfolio.portfolio`).

If your overrides or your own style use UIkit classes, replace them:

| UIkit (TZ Portfolio+ / 4) | TZ Portfolio 5 | Use |
| --- | --- | --- |
| `uk-grid` (row of columns) | `tp-row` | A row of columns with a gap. Add `tp-gap-small`, `tp-gap-medium`, `tp-gap-large` or `tp-gap-collapse`. |
| `uk-grid` + `uk-child-width-1-3@m` | `tp-grid tp-cols-1 tp-cols-3@m` | A grid of equal items, 1 to 6 per row (`tp-cols-<n>` and `tp-cols-<n>@s/@m/@l/@xl`). |
| `uk-width-1-2@m`, `uk-width-auto`, `uk-width-expand` | `tp-w-1-2@m`, `tp-w-auto`, `tp-w-expand` | Column widths: fractions `1-1`, `1-2`, `1-3`, `2-3`, `1-4`, `3-4`, `1-5`…`4-5`, `1-6`, `5-6`, and fixed `small`, `medium`, `large`, `xlarge`, `2xlarge`. |
| `uk-flex-middle`, `uk-grid-match` | `tp-row--middle`, `tp-row--bottom`, `tp-row--match` | Vertical alignment and equal height of the columns of a row. |
| `uk-container`, `uk-container-small`… | `tp-container`, `tp-container-small`, `tp-container-large`, `tp-container-xlarge`, `tp-container-expand` | Containers. |
| `uk-visible@m`, `uk-hidden@m` | `tp-visible@m`, `tp-hidden@m` | Show from / hide from a screen size. |
| `uk-card`, `uk-card-body`, `uk-card-media-top` | `tp-card`, `tp-card__body`, `tp-card__media` | Item cards in listings. |

The Layout Builder hides rows, columns and elements on a single screen size with `tpp-hidden-xs`, `tpp-hidden-s`, `tpp-hidden-m`, `tpp-hidden-l` and `tpp-hidden-xl`.

Masonry is still available for the Portfolio grid. Compare your overrides with the new originals in `components/com_tz_portfolio/tmpl/` and in the System style before you change them: the article, portfolio and module layouts were restyled in TZ Portfolio 5.

## Good practice

- Override only the files you need, and keep a note of the TZ Portfolio version you copied them from. After an update, compare your overrides with the new originals.
- Prefer CSS in your style's SCSS or your template's `user.css` for purely visual changes.
- Escape output with `$this->escape()` / `htmlspecialchars()`.
