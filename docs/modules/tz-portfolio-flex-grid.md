---
sidebar_position: 8
---

# TZ Portfolio - Flex Grid

**mod_tz_portfolio_flex_grid** shows the images of TZ Portfolio articles as a gallery: a grid, a vertical masonry or a horizontal masonry. It can add filter buttons and open the images in a lightbox.

Create it in **Content → Site Modules → New → TZ Portfolio - Flex Grid**.

## Module options

| Option | Default | Description |
| --- | --- | --- |
| **Category** | all | Categories to take articles from. |
| **Media Types** | all | Only articles with these media types. |
| **Layout** | Use Default | The [Layout](../styles-and-layouts/layouts.md) whose add-on settings the module uses. |
| **Article Limit** | 5 | Number of articles. |
| **Article Order** | Most recent first | Order of the articles. |
| **Show Filter** / **Filter By** | Show / Categories | Filter buttons above the gallery, by *Categories* or *Tags*. |
| **Gallery Type** | Vertical Masonry | *Grid*, *Vertical Masonry* or *Horizontal Masonry*. |
| **Hover Effect** | Default | *Default* or *Arum*. |

Options for each gallery type:

| Gallery Type | Options |
| --- | --- |
| **Grid** | **Grid Style**: *Style 1 (same size)*, *Style 2 (one big item)*, *Style 3 (tall columns)*, *Style 4 (mosaic)* or *Style 5 (mosaic, first item big)*. Styles 2 to 5 make some items bigger to fill the grid, and can hide the last items so the grid has no hole. **Minimum Item Width (px)** (400) and **Item Height (px)** (250). |
| **Vertical Masonry** | **Columns** (3) and **Gallery Height (px)** (1000), the maximum height of the gallery on large screens. Items go down the columns in turn. On screens narrower than 992 px the items are shown in one column. |
| **Horizontal Masonry** | **Row Height (px)** (250). Items of random widths fill the rows. |

## Display

| Option | Default | Description |
| --- | --- | --- |
| **Show Lightbox** / **Lightbox Buttons** | Show | A zoom button on each item opens the images in a lightbox (fancyBox). Choose its buttons: *Zoom*, *Share*, *Slideshow*, *Full Screen*, *Download*, *Thumbnails*, *Close*. |
| **Show Title** | Show | |
| **Show Introtext** / **Introtext Limit** | Hide | |
| **Show Created Date** / **Show Category** | Show | |
| **Show Modified Date / Published Date / Hits / Author / Tags / Read More** | Hide | |
| **Show Unauthorised Articles** | No | Also show articles that the visitor is not allowed to view. |
| **Show View All Button** / **View All Link** / **View All Text** / **Target Window** | Hide | A button below the gallery that links to your portfolio page. |
| **Menu Item for Author Links** / **for Tag Links** | Auto | Menu items used for author and tag links. |

## Advanced

Standard module options: **Layout**, **Module Class**, **Caching**, **Cache Time**.
