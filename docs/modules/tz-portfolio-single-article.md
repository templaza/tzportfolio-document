---
sidebar_position: 10
---

# TZ Portfolio - Single Article

**mod_tz_portfolio_single_article** shows the whole content of one TZ Portfolio article on any page, for example a featured project on the home page. The article looks the same as on its own article page, because the module uses the Layout Builder of a layout.

Create it in **Content → Site Modules → New → TZ Portfolio - Single Article**.

## Module options

| Option | Default | Description |
| --- | --- | --- |
| **Article** | — | The article to show. Required. |
| **Layout** | Use Default | The [Layout](../styles-and-layouts/layouts.md) used to show the article. *Use Default* takes the layout of the page, or the default layout. |

The module has no **Show …** options. What it shows (title, media, author, extra fields, related articles…) comes from the rows and columns of the layout in the [Layout Builder](../styles-and-layouts/layout-builder.md), and from the options of the article and its category, as on the article page. To show the article differently in the module, create a layout for it and choose that layout here.

The module does not change the page title or count a hit for the article. If the article can't be loaded, for example because it is unpublished, the module is hidden.

## Advanced

Standard module options: **Layout**, **Module Class**, **Caching**, **Cache Time**.
