---
sidebar_position: 4
---

# Besley

Image tiles of the same shape with a colored hover layer, the title and zoom and link buttons. **Besley** suits galleries, photo pages and showcases with images of one shape.

![The Besley style](/img/styles-and-layouts/library/besley.png)

## What the style changes

Besley styles the **Portfolio** view: the grid of items, their hover effect and the filter and sort controls. All its CSS is scoped to the Portfolio view of the style (`#portfolio.tp-style-besley`), so it does not change the rest of your site.

The other views (article, categories, date, search, my articles, form and user profile) use the default layouts of TZ Portfolio. The article page is arranged with the [Layout Builder](../layout-builder.md).

## Options

Open **TZ Portfolio → Layouts**, edit the Layout of the Besley style and set its options in the **Options** panel.

| Option | Default | Description |
| --- | --- | --- |
| **Use Single Layout Builder** | Yes | Arrange the article page with the [Layout Builder](../layout-builder.md). |
| **Image Ratio** | 5:3 | Width:height of the images in the portfolio view, for example 5:3 or 1:1. Leave empty to keep the original shape of each image. |
| **Hover Background** | rgba(0, 0, 0, 0.5) | Color of the layer shown over an image on hover. |
| **Hover Text Color** | rgba(255, 255, 255, 1) | Color of the title and buttons shown over an image on hover. |

## The article page

The Layout created when you install Besley arranges the article page, from top to bottom, with: **Title**, **Icons**, **Created Date**, **Author**, **Category**, **Hits**, **Published Date**, **Modified Date**, **Comment Count**, **Media**, **Introtext**, **Fulltext**, **Password**, **Fields**, **Project Link**, **Vote**, **Social**, **Tags**, **About Author**, **Related Article**.

Change it in the [Layout Builder](../layout-builder.md) like any other Layout. An element whose add-on is not installed or not enabled shows nothing.

This arrangement uses the [Comment](../../add-ons/library/comment.md), [Password](../../add-ons/library/password.md) and [Social](../../add-ons/library/social.md) add-ons. Install them from the [Add-on Library](../../add-ons/addon-library.md) to use these elements, or remove them from the Layout.
