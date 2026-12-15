---
sidebar_position: 1
---

# TZ Portfolio (Articles Module)

**mod_tz_portfolio** shows portfolio articles anywhere on your site — latest projects on the home page, featured work in a sidebar, or a filterable mini-portfolio.

Create it in **Content → Site Modules → New → TZ Portfolio**.

## Basic options

| Option | Default | Description |
| --- | --- | --- |
| **Category** | all | Categories to take articles from. |
| **Media Types** | all | Only articles with these media types. |
| **Style** | Use Default | The [Layout](../styles-and-layouts/layouts.md) used to render the module. |
| **Show Title / Introtext / Created Date / Hit / Author / Category / Tag / Read More** | Show | What to show for each item. |
| **Introtext Limit** | — | Shorten the intro text. |
| **Read More Text** | Read more | Label of the read more link. |
| **Show View All Portfolios** / **Link** / **Text** / **Target window** | Hide | A "View All Portfolios" button linking to your portfolio page. |
| **Article Limit** | 5 | Number of articles. |
| **Featured Articles** | Show | *Hide*, *Show* or **Only show Featured Articles**. |
| **Random Article** | Hide | Show articles in random order. |
| **Category Order**, **Article Order**, **Date for Ordering** | | Ordering. |
| **Choose Menu Itemid For User** / **For Tag** | Auto | Menu items used for author and tag links. |
| **Load Style** | No | Load the style's stylesheet for the module. |

## Portfolio options

| Option | Default | Description |
| --- | --- | --- |
| **Enable masonry** | Yes | Masonry grid. |
| **Masonry Layout** | Pack | *Pack* or *Next*. |
| **Columns: phone** / **small** / **medium** / **large** / **x-large** | 1 / 2 / 3 / Inherit / Inherit | Items per row for each screen size (below 640 px, then from 640, 960, 1200 and 1600 px). *Inherit* keeps the value of the next smaller screen. |
| **Column Gap** | Default | Space between the items: *Small*, *Default*, *Medium*, *Large* or *None*. |
| **Show filter** | Show | Filter buttons above the items. |
| **Filter Type** | Categories | *Tags* or *Categories*. |
| **Enable Resize Image** | No | Resize images for the module. |

## Advanced

Standard module options (**Layout**, **Module Class**, **Caching**, **Cache Time**) plus **Enable Lazyload**.

Add-ons can add their own options to this module. For example, the Image add-on adds image size settings, the Vote add-on adds rating display, and the Image Gallery, Video and Audio media types add a **Switcher** that shows either a thumbnail or the gallery, video or audio player in the module.
