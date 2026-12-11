---
sidebar_position: 1
---

# Architecture

This page gives developers an overview of how TZ Portfolio v4 is built. It targets **Joomla 5 and 6** and **PHP 8.1+**, and uses the modern Joomla extension architecture: namespaced classes, service providers, the DI container and the Web Asset Manager.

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
media/com_tz_portfolio/css/style/             # CSS compiled from style SCSS
images/tz_portfolio/                          # uploaded media (Image add-on)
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

Tables keep the historical `tz_portfolio_plus` prefix:

| Table | Content |
| --- | --- |
| `#__tz_portfolio_plus_content` | Articles (including `type` = media type, `groupid`, `template_id`, `priority`, `attribs`, `media`) |
| `#__tz_portfolio_plus_categories` | Categories (nested set, `groupid`, `template_id`) |
| `#__tz_portfolio_plus_content_category_map` | Article ↔ categories (main and secondary) |
| `#__tz_portfolio_plus_content_featured_map` | Featured articles |
| `#__tz_portfolio_plus_content_rating` | Votes |
| `#__tz_portfolio_plus_content_rejected` | Rejection reasons for submitted articles |
| `#__tz_portfolio_plus_fieldgroups`, `#__tz_portfolio_plus_fields` | Field groups and fields |
| `#__tz_portfolio_plus_field_fieldgroup_map`, `#__tz_portfolio_plus_field_content_map` | Field ↔ group, field values per article |
| `#__tz_portfolio_plus_tags`, `#__tz_portfolio_plus_tag_content_map` | Tags |
| `#__tz_portfolio_plus_extensions` | Installed add-ons and styles |
| `#__tz_portfolio_plus_templates` | Layouts (style configurations, Layout Builder JSON, presets) |
| `#__tz_portfolio_plus_addon_data`, `#__tz_portfolio_plus_addon_meta` | Generic storage for add-on data |

## Request flow (front-end)

1. The site `DisplayController` resolves the view (`portfolio`, `article`, `categories`, `date`, `search`, `myarticles`, `form`…).
2. `TZ_PortfolioTemplate::getTemplate()` resolves the [Layout](../styles-and-layouts/layouts.md#which-layout-is-used) and its Style.
3. The view loads items and triggers **add-on events** (see [Add-on Events](./addon-events.md)), storing the returned HTML in `$item->event->…`.
4. For the article view, the **Layout Builder** JSON is rendered row by row: core blocks use the view's sub-templates (`default_title.php`, `default_media.php`…), content add-on blocks call the add-on's `onContentDisplayArticleView()`.
5. The style's SCSS is compiled (if needed) to `media/com_tz_portfolio/css/style/` and registered with the Web Asset Manager, and the style's `template.php` is executed.

## Add-on loading

Add-ons are not Joomla plugins: they live in `components/com_tz_portfolio/add-ons` and are registered in `#__tz_portfolio_plus_extensions`. When an add-on is needed, TZ Portfolio:

1. registers the namespace `TemPlaza\Component\TZ_Portfolio\AddOn\<Group>\<Name>` to the add-on's `src/` folder,
2. requires `services/provider.php` and registers it in a child DI container,
3. gets the add-on object from the container (`AddOnInterFace::class`) and boots it,
4. dispatches its event methods like a Joomla plugin.

Continue with [Create an Add-on](./create-an-addon.md).
