---
sidebar_position: 1
---

# Architecture

This page gives developers an overview of how TZ Portfolio 5 is built. It targets **Joomla 5 and 6** and **PHP 8.1+**, and uses the modern Joomla extension architecture: namespaced classes, service providers, the DI container and the Web Asset Manager.

## Packages

| Part | Type | Namespace / name |
| --- | --- | --- |
| Component | `com_tz_portfolio` | `TemPlaza\Component\TZ_Portfolio\Administrator` and `…\Site` |
| System plugin | `plg_system_tz_portfolio` | Boots add-ons and integrates with menus, modules and forms. |
| Modules | `mod_tz_portfolio`, `mod_tz_portfolio_categories`, `mod_tz_portfolio_tags`, `mod_tz_portfolio_filter`, `mod_tz_portfolio_articles_archive` | Site modules. |
| Add-ons | `tz_portfolio-addon` | `TemPlaza\Component\TZ_Portfolio\AddOn\<Group>\<Name>` |
| Styles | `tz_portfolio-style` | Folder-based, no PHP namespace required. |

## Folder structure on a site

```text
administrator/components/com_tz_portfolio/   # admin MVC (src/, tmpl/, forms/, config.xml, access.xml)
components/com_tz_portfolio/                  # site MVC (src/, tmpl/, forms/)
├── add-ons/<group>/<name>/                   # installed add-ons
└── styles/<name>/                            # installed styles
media/com_tz_portfolio/                       # CSS, JS, fonts, joomla.asset.json
media/com_tz_portfolio/css/grid.css           # tp-* layout layer (rows, grids, widths, visibility)
media/com_tz_portfolio/css/site.css           # component stylesheet (Options → Load Component CSS)
media/com_tz_portfolio/js/tp-portfolio.js     # Portfolio grid: filters, masonry, load more
media/com_tz_portfolio/css/style/             # CSS compiled from style SCSS
images/tz_portfolio/                          # uploaded media (Image add-on), also images copied from TZ Portfolio+ by the Migrate screen
```

Useful constants (defined in `administrator/components/com_tz_portfolio/includes/defines.php`):

| Constant | Value |
| --- | --- |
| `COM_TZ_PORTFOLIO_PATH_SITE` | `JPATH_SITE/components/com_tz_portfolio` |
| `COM_TZ_PORTFOLIO_ADDON_PATH` | `…/com_tz_portfolio/add-ons` |
| `COM_TZ_PORTFOLIO_STYLE_PATH` | `…/com_tz_portfolio/styles` |
| `COM_TZ_PORTFOLIO_MEDIA_BASE` | `media/com_tz_portfolio` |
| `COM_TZ_PORTFOLIO_IMAGES_BASE` | `images/tz_portfolio` |

## Database

TZ Portfolio has its own tables with the `tz_portfolio` prefix:

| Table | Content |
| --- | --- |
| `#__tz_portfolio_content` | Articles (including `type` = media type, `groupid`, `template_id`, `priority`, `attribs`, `media`) |
| `#__tz_portfolio_categories` | Categories (nested set, `groupid`, `template_id`) |
| `#__tz_portfolio_content_category_map` | Article ↔ categories (main and secondary) |
| `#__tz_portfolio_content_featured_map` | Featured articles |
| `#__tz_portfolio_content_rating` | Votes |
| `#__tz_portfolio_content_rejected` | Rejection reasons for submitted articles |
| `#__tz_portfolio_fieldgroups`, `#__tz_portfolio_fields` | Field groups and fields |
| `#__tz_portfolio_field_fieldgroup_map`, `#__tz_portfolio_field_content_map` | Field ↔ group, field values per article |
| `#__tz_portfolio_tags`, `#__tz_portfolio_tag_content_map` | Tags |
| `#__tz_portfolio_extensions` | Installed add-ons and styles |
| `#__tz_portfolio_templates` | Layouts (style configurations, Layout Builder JSON, presets) |
| `#__tz_portfolio_addon_data`, `#__tz_portfolio_addon_meta` | Generic storage for add-on data |

Up to version 4, TZ Portfolio used the `#__tz_portfolio_plus_*` tables of TZ Portfolio+. Since version 5 those tables belong to TZ Portfolio+ alone: TZ Portfolio only reads them in the Migrate screen (`MigrateModel`), which copies them to its own tables. See [Migrating from TZ Portfolio+](../getting-started/migrating-from-tz-portfolio-plus.md).

## Request flow (front-end)

1. The site `DisplayController` resolves the view (`portfolio`, `article`, `categories`, `date`, `search`, `myarticles`, `form`…).
2. `TZ_PortfolioTemplate::getTemplate()` resolves the [Layout](../styles-and-layouts/layouts.md#which-layout-is-used) and its Style.
3. The view loads items and triggers **add-on events** (see [Add-on Events](./addon-events.md)), storing the returned HTML in `$item->event->…`.
4. For the article view, the **Layout Builder** JSON is rendered row by row: core elements use the view's sub-templates (`default_title.php`, `default_media.php`…), content add-on elements call the add-on's `onContentDisplayArticleView()`. Rows, columns and widths are output with the `tp-*` classes of `grid.css` (see [Overriding Layouts](./overriding-layouts.md#from-uikit-to-tp-classes)).
5. The style's SCSS is compiled with scssphp 2 (if needed) to `media/com_tz_portfolio/css/style/` and registered with the Web Asset Manager, and the style's `template.php` is executed.

## Front-end assets

TZ Portfolio does not load UIkit. The site `DisplayController` and every TZ Portfolio module use the Web Asset Manager preset **`com_tz_portfolio.layout`**, which loads:

| Asset | File | What it does |
| --- | --- | --- |
| `com_tz_portfolio.grid` (style) | `media/com_tz_portfolio/css/grid.min.css` | Rows, columns, card grids, masonry, visibility helpers and small components, all with `tp-*` classes. |
| `com_tz_portfolio.portfolio` (script) | `media/com_tz_portfolio/js/tp-portfolio.min.js` | Masonry, filter and sort for card grids, without dependencies. |
| `fontawesome` (style) | Joomla's Font Awesome | Icons. |

The breakpoints are `s` (640px), `m` (960px), `l` (1200px) and `xl` (1600px). See [Overriding Layouts](./overriding-layouts.md#markup-and-css-classes) for the classes.

## Add-on loading

Add-ons are not Joomla plugins: they live in `components/com_tz_portfolio/add-ons` and are registered in `#__tz_portfolio_extensions`. When an add-on is needed, TZ Portfolio:

1. registers the namespace `TemPlaza\Component\TZ_Portfolio\AddOn\<Group>\<Name>` to the add-on's `src/` folder,
2. requires `services/provider.php` and registers it in a child DI container,
3. gets the add-on object from the container (`AddOnInterFace::class`) and boots it,
4. dispatches its event methods like a Joomla plugin.

Continue with [Create an Add-on](./create-an-addon.md).
