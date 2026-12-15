---
sidebar_position: 11
---

# Zalta

The title on a dark gradient at the bottom of each image, zoom and link buttons sliding in on hover. **Zalta** suits portfolios that mix images, galleries and videos.

![The Zalta style](/img/styles-and-layouts/library/zalta.png)

## What the style changes

Zalta styles the **Portfolio** view: the grid of items, their hover effect and the filter and sort controls. All its CSS is scoped to the Portfolio view of the style (`#portfolio.tp-style-zalta`), so it does not change the rest of your site.

The other views (article, categories, date, search, my articles, form and user profile) use the default layouts of TZ Portfolio. The article page is arranged with the [Layout Builder](../layout-builder.md).

## Options

Open **TZ Portfolio → Layouts**, edit the Layout of the Zalta style and set its options in the **Options** panel.

| Option | Default | Description |
| --- | --- | --- |
| **Use Single Layout Builder** | Yes | Arrange the article page with the [Layout Builder](../layout-builder.md). |
| **Image Ratio** | 5:3 | Width:height of the images in the portfolio view, for example 5:3 or 1:1. Leave empty to keep the original shape of each image. |
| **Lightbox Buttons** | empty | Buttons of the lightbox toolbar. Choices: *Zoom*, *Slideshow*, *Full screen*, *Thumbnails*, *Download*, *Close*. Leave it empty to use the default buttons of the lightbox. |
| **Filter Style** | Default | How the filter and sort controls of the portfolio view are shown. *Default* shows a row of buttons, *Drop-down selection* shows drop-down buttons. |

## The article page

The Layout created when you install Zalta arranges the article page, from top to bottom, with: **Media**, **Title**, **Icons**, **Created Date**, **Vote**, **Author**, **Category**, **Hits**, **Published Date**, **Modified Date**, **Fields**, **Introtext**, **Fulltext**, **Tags**, **About Author**, **Related Article**, **Comment**.

Change it in the [Layout Builder](../layout-builder.md) like any other Layout. An element whose add-on is not installed or not enabled shows nothing.

This arrangement uses the [Comment](../../add-ons/library/comment.md) add-on. Install it from the [Add-on Library](../../add-ons/addon-library.md) to use this element, or remove it from the Layout.
