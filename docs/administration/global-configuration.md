---
sidebar_position: 7
---

# Global Configuration

Click **Options** in the toolbar of any TZ Portfolio screen to open the global configuration. Most of these values can be overridden in each menu item; leave a menu item option on *Use Global* to inherit the value set here.

The configuration has the tabs **General**, **Portfolio**, **Date Articles Listings**, **Search**, **Categories**, **Advanced Options** and **Permissions**.

## General

![Options – General](/img/administration/options-general.png)

**General**

| Option | Default | Description |
| --- | --- | --- |
| **Token Key** | — | The license key of your TZ Portfolio Pro license, used to activate Pro. See [Activate Your Pro License](../getting-started/activate-pro-license.md). |
| **Article Limit** | 10 | Number of articles per page/load in listings. |
| **Introtext Limit** | — | Limits the length of the intro text shown in listings. Empty = no limit. |
| **Use Filter First Letter** | No | Show an A–Z filter above the listing. A second click on the active letter clears the filter. |
| **First Letter Text** | a,b,…,z | The letters shown in the first-letter filter, comma separated. Change it for other alphabets. |
| **Article Listing Columns** | — | Split articles into this many columns in the Search, Date, Tag and User article lists. |
| **Enable Lazyload** | No | Load images only when they scroll into view. |

**Pagination** – **Show Limit Box**, **Pagination** (*Hide / Show / Auto*), **Pagination Results**.

**Ordering** – **Category Order**, **Article Order** (most recent, oldest, title, author, hits, ordering, **Priority Order**, **Priority Reverse Order**…), **Date for Ordering** (created, modified, published) and **Field Group Order**.

**Feed** – **Show Feed Link** and **For each feed item show** (intro text or full text).

## Portfolio

Options for the Portfolio (listing) view.

![Options – Portfolio](/img/administration/options-portfolio.png)

{/* TODO: replace this screenshot with TZ Portfolio 5 (Columns and Column Gap instead of Column Width) */}

| Option | Default | Description |
| --- | --- | --- |
| **Choose Layout Pagination** | Ajax Button | *Default* (classic pagination), **Ajax Button** ("load more") or **Ajax Infinite Scroll**. |
| **Show Filter** | Show | Show filter buttons above the grid. |
| **Show All Filters** | No | Show both the tag and the category filters at the top of the page. |
| **Filter Type** | Categories | Filter by *Categories* or *Tags*. |
| **Filter Secondary Category** | Yes | Include secondary categories in the category filter. |
| **Filter Order** | — | *Auto*, *Ascending* or *Descending* order of filter buttons. |
| **Show Sort** | Hide | Show a sort selector. |
| **Sort Fields Filter** | — | Which fields visitors can sort by: *Date*, *Hits*, *Title*. |
| **Enable masonry** | Yes | Arrange items of different heights as a masonry grid. |
| **Masonry Layout** | Pack | *Pack* or *Next* placement algorithm. |
| **Show "No more items loaded"** / **Edit text** | Hide | Message shown when there is nothing more to load. |
| **Remember Recent Article** | Yes | Reserved for styles that remember the last article a visitor opened. The System style does not use it. |
| **Show Category Title / Image / Description In Portfolio View** | No | Show category information above the grid. |

**Columns** – the number of items per row for each screen size. *Inherit* keeps the value of the next smaller screen.

| Option | Default | Description |
| --- | --- | --- |
| **Columns: phone** | 1 | Items per row on phones (below 640 px). 1–6. |
| **Columns: small (640px and up)** | 2 | Items per row from 640 px. |
| **Columns: medium (960px and up)** | 3 | Items per row from 960 px. |
| **Columns: large (1200px and up)** | Inherit | Items per row from 1200 px. |
| **Columns: x-large (1600px and up)** | Inherit | Items per row from 1600 px. |
| **Column Gap** | Default | Space between the items: *Small*, *Default*, *Medium*, *Large* or *None*. |

With the defaults, the grid shows 1 item per row on phones, 2 on small screens and 3 from 960 px up. The same options are available in the [Portfolio menu item](../menu-items/portfolio.md) and the [TZ Portfolio module](../modules/tz-portfolio.md).

**Tag Articles Listings** – **Show Tag Title** and **Choose Menu** (the menu item used to build tag links; *Auto* finds one).

**User Articles Listings** – **Choose Menu For User**, the menu item used for author pages.

## Date Articles Listings

Show/hide and link switches for the [Date Articles](../menu-items/date-articles.md) view: title, intro, category, parent category, author, create/modify/publish dates, read more, hits, tags, print, email and the field's image.

## Search

Options for the [Search](../menu-items/search.md) view and for the keyword search of the Portfolio view (the [TZ Portfolio Filter module](../modules/tz-portfolio-filter.md)). Since TZ Portfolio 5.1.0 a keyword is looked for in more places:

| Option | Default | Description |
| --- | --- | --- |
| **Search keywords in** | Everywhere | Where a keyword is looked for: **Title**, **Article text**, **Extra fields**, **Category** and **Tags**. The title is always searched. Leave the field empty to search everywhere. Extra fields are searched only when the visitor may see them. |
| **Match keywords** | All words | How a keyword of several words is matched: **All words**, **Any word** or **Exact phrase**. Words in double quotes are always searched as one phrase. |

:::note[Removed option]
The option **Search word from introtext** was removed in TZ Portfolio 5.1.0 and replaced by **Search keywords in**. Review these two options after you update.
:::

The Search tab also has: show intro, **Show Category** filter, **Parent Cat. ID** and **Show Parent Root**, **Include Subcategories**, **Show Group Field Title**, and the information shown in results (author, dates, read more, hits, tags, **Show Media Box**, icons, print, email).

## Categories

Options for the [Categories](../menu-items/categories.md) view: **Top Level Category Description**, **Category Image**, **Subcategory Levels**, **Empty Categories**, **Subcategories Descriptions** and **# Articles in Category**.

## Advanced Options

| Option | Default | Description |
| --- | --- | --- |
| **Load Component CSS** | Yes | Load the component stylesheet that styles the single article, date, categories, my articles, article form and search views for every style. Set to *No* if your template styles these views itself. |

{/* TODO: screenshot of Options → Advanced Options in TZ Portfolio 5 (the old one showed the removed UIkit options) */}

TZ Portfolio 5 no longer loads UIkit, so the **Enable UIKit** and **UIKit Loading** options of earlier versions were removed. The grid and its filters always use the TZ Portfolio layout layer.

**Router** – controls the SEF URLs. See [SEF URLs](../miscellaneous/sef-urls.md) for every option.

## Permissions

Global permissions for every user group. See [ACL](./acl.md).
