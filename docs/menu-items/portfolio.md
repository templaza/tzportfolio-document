---
sidebar_position: 2
---

# Portfolio

The **Portfolio** menu item is the heart of TZ Portfolio: it displays articles from one or more categories as a responsive grid with Ajax filters, sorting and loading.

![A Portfolio page filtered by the Branding category](/img/menu-items/fe-portfolio-filtered.png)

## Settings

### Details tab

- **Choose a Category** – one or more categories. Leave empty to show articles from all categories.
- **TZ Portfolio Layout** – the [Layout](../styles-and-layouts/layouts.md) for this page.

![The Details tab of a Portfolio menu item](/img/menu-items/menu-portfolio.png)

### Basic Options

![The Basic Options tab of a Portfolio menu item](/img/menu-items/menu-portfolio-basic.png)

{/* TODO: replace this screenshot with TZ Portfolio 5 (Columns and Column Gap) */}

| Option | Description |
| --- | --- |
| **Media Types** | Show only articles with these media types (e.g. only *Image*). |
| **Article Limit** | Articles loaded per page / per "load more". |
| **Introtext Limit** | Shorten the intro text in the grid. |
| **Use Filter First Letter** / **First Letter Text** | A–Z filter above the grid. Click a letter to show only the articles whose title starts with it, and click the active letter again to show all articles. |
| **Show Filter** | Show filter buttons. |
| **Show All Filters** | Show both tag and category filters. |
| **Filter Type** | *Tags* or *Categories*. |
| **Filter Secondary Category** | Include secondary categories in the category filter. |
| **Filter Order** | *Auto*, *Ascending* or *Descending*. |
| **Show Sort** | Let visitors sort the grid. |
| **Enable masonry** / **Masonry Layout** | Masonry grid and its algorithm (*Pack* or *Next*). |
| **Columns: phone / small / medium / large / x-large** | Items per row for each screen size (below 640 px, then from 640, 960, 1200 and 1600 px). *Inherit* keeps the value of the next smaller screen. |
| **Column Gap** | Space between the items: *Small*, *Default*, *Medium*, *Large* or *None*. |
| **Enable Lazyload** | Lazy-load images. |

**Ordering** – **Category Order**, **Article Order**, **Date for Ordering**.

**Pagination** – **Choose Layout Pagination** (*Default*, **Ajax Button**, **Ajax Infinite Scroll**), **Show Limit Box**, **Pagination**, **Pagination Results**.

**Feed** – **Show Feed Link** and **For each feed item show**.

Everything left on *Use Global* takes its value from **Options → Portfolio** and **Options → General**.

## What each item shows

The fields displayed for each item (title, intro, date, author, category, tags, read more, fields with **List View**…) are controlled by the **Article View Options In Category Listings** of each category — see [Categories](../administration/categories.md#options). The media (e.g. the image) comes from the article's media type add-on, and content add-ons such as *Vote* can add information to each item.

## Tips

- **Show a single category with its subcategories as filters**: choose only the parent category's children in **Choose a Category** and set **Filter Type** to *Categories*.
- **A tag-based portfolio**: set **Filter Type** to *Tags* to let visitors filter by skills, materials or technologies across categories.
- **Endless scrolling**: set **Choose Layout Pagination** to *Ajax Infinite Scroll* and **Article Limit** to 12–24.
