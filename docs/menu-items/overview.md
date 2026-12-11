---
sidebar_position: 1
---

# Menu Items Overview

Front-end pages of TZ Portfolio are created with Joomla menu items. Go to **Menus → (your menu) → Add New Menu Item**, click **Select** next to **Menu Item Type** and open **TZ Portfolio**.

![TZ Portfolio menu item types](/img/menu-items/menu-item-types.png)

| Menu item type | Shows | Page |
| --- | --- | --- |
| **Portfolio** | Articles from one or more categories as a filterable grid | [Portfolio](./portfolio.md) |
| **Single Article** | One article | [Single Article](./single-article.md) |
| **List All Categories** | A list of categories and subcategories | [Categories](./categories.md) |
| **List All Categories - Grid** | The same, as a grid of category cards | [Categories](./categories.md) |
| **Date Articles** | Articles grouped by date (archive) | [Date Articles](./date-articles.md) |
| **Search** | A search form including custom fields, and results | [Search](./search.md) |
| **My Articles** | The logged-in user's own articles | [My Articles & Create Article](./my-articles-and-create-article.md) |
| **Create Article** | The front-end submission form | [My Articles & Create Article](./my-articles-and-create-article.md) |

## Options common to all menu items

- **TZ Portfolio Layout** – the [Layout](../styles-and-layouts/layouts.md) used for this page and the articles opened from it. *Use Default* uses the default Layout. On article pages, a Layout chosen on the article or on its main category takes priority — see [which Layout is used](../styles-and-layouts/layouts.md#which-layout-is-used).
- **Enable Lazyload** – override the global lazy-load setting.
- Every option has a *Use Global* value that takes the value from the [global configuration](../administration/global-configuration.md).
- The standard Joomla tabs — **Link Type**, **Page Display**, **Metadata**, **Module Assignment** — work as usual.

## Pages without their own menu item

Tag pages, author pages and article pages opened from a listing don't need their own menu items. TZ Portfolio finds a suitable menu item automatically, or you can pin one in **Options → Portfolio → Tag Articles Listings → Choose Menu** and **User Articles Listings → Choose Menu For User**. Pinning a menu item gives these pages cleaner URLs and the right modules.
