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

Since TZ Portfolio 5.0.1 a **style** can also override the component views, and you can override a view for one style only. TZ Portfolio looks for a view file in these folders, from highest to lowest priority:

```text
1. templates/<template>/html/com_tz_portfolio/styles/<style>/<layout>/<view>/<file>.php
2. templates/<template>/html/com_tz_portfolio/<view>/<file>.php
3. components/com_tz_portfolio/styles/<style>/html/com_tz_portfolio/<layout>/<view>/<file>.php
4. components/com_tz_portfolio/tmpl/<view>/<file>.php
```

`<style>` is the style of the Layout used by the page (for example `system`) and `<layout>` is the sub-layout chosen in that Layout (usually `default`). Use folder 1 to change a view only for pages that use one style, and folder 3 when you build a style (see [Create a Style](./create-a-style.md#templates)).

Each Layout Builder block of the article page is one `default_<block>.php` file: `title`, `media`, `introtext`, `fulltext`, `extrafields`, `tags`, `category`, `parent_category`, `author`, `author_about`, `created_date`, `modified_date`, `published_date`, `hits`, `icons`, `project_link`, `related`.

### Load more and infinite scroll override

:::warning[Check overrides of `default_infinite_scroll.php` (TZ Portfolio 5.1.1)]
In TZ Portfolio 5.1.1 `$this->ajaxLink` of the Portfolio view is an unescaped, plain URL. The keyword and the letter of the visitor are added after the URL is routed. If your override of `portfolio/default_infinite_scroll.php` prints it with `htmlspecialchars_decode()`, change it to encode the value where it is printed into JavaScript, for example:

```php
$ajaxLink = json_encode((string) $this->ajaxLink, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_INVALID_UTF8_SUBSTITUTE);
// ... var __path = '.$ajaxLink.';
```

The `json_encode()` call adds the quotes, so do not wrap the value in quotes again. See [Security update](../miscellaneous/security-update-december-2026.md).
:::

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

## Markup and CSS classes

Since TZ Portfolio 5 the front-end does not use UIkit. The views and modules use a small layout layer with `tp-*` classes from `media/com_tz_portfolio/css/grid.css`, which is loaded on every TZ Portfolio page (see [Front-end assets](./architecture.md#front-end-assets)). Use these classes in your overrides so they keep working with every style:

| Class | Use |
| --- | --- |
| `tp-grid` + `tp-cols-<n>` | Card grid with `n` columns (1–6). Add a breakpoint suffix for larger screens: `tp-cols-2@s tp-cols-3@m tp-cols-4@l`. |
| `tp-row` + `tp-w-<a>-<b>` | Flexible row with fractional widths, for example `tp-w-1-2`, `tp-w-1-3@m`, `tp-w-2-3@l`. Also `tp-w-auto`, `tp-w-expand` and the fixed widths `tp-w-small` … `tp-w-2xlarge`. |
| `tp-gap-small`, `tp-gap-medium`, `tp-gap-large`, `tp-gap-collapse` | Gap between the columns of a `tp-grid` or `tp-row`. |
| `tp-card`, `tp-card__media`, `tp-card__body` | One item of a grid. |
| `tp-hidden@<bp>`, `tp-visible@<bp>` | Hide or show an element from a breakpoint up. |
| `tp-pills` | The filter and sort buttons of the Portfolio view. |

The breakpoints are `s` (640px), `m` (960px), `l` (1200px) and `xl` (1600px). Without a suffix a class applies to every screen size.

The Portfolio grid is a `tp-grid` with `data-tp-masonry="pack"` or `data-tp-masonry="next"` when masonry is enabled. Its filters use `data-tp-filter` and `data-tp-filter-control` attributes, read by `js/tp-portfolio.js`. Keep these attributes and the `js-tp-portfolio` class in overrides of `portfolio/default.php` and `portfolio/default_item.php`, or the masonry and the filters stop working.

## From UIkit to tp classes

The component stylesheet `site.css` (Web Asset `com_tz_portfolio.site`) styles the views and can be turned off with **Options → Advanced Options → Load Component CSS**.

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

## Overrides from TZ Portfolio+

TZ Portfolio+ overrides live in `templates/<your-template>/html/com_tz_portfolio_plus/` and `html/mod_tz_portfolio_plus_*/`. TZ Portfolio does not read these folders. To keep a change:

1. Create a new override of the TZ Portfolio file, as described above.
2. Add your change again to the new file. Don't copy the old file over it: the markup changed, and old overrides use UIkit (`uk-*`) classes, old Bootstrap classes and TZ Portfolio+ classes that no longer exist.
3. Check the page, then delete the old override when you uninstall TZ Portfolio+.

See [Migrating from TZ Portfolio+](../getting-started/migrating-from-tz-portfolio-plus.md).
## Good practice

- Override only the files you need, and keep a note of the TZ Portfolio version you copied them from. After an update, compare your overrides with the new originals.
- Prefer CSS in your style's SCSS or your template's `user.css` for purely visual changes.
- Escape output with `$this->escape()` / `htmlspecialchars()`.
