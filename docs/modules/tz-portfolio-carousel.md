---
sidebar_position: 7
---

# TZ Portfolio - Carousel

**mod_tz_portfolio_carousel** shows TZ Portfolio articles in a carousel that visitors can move with buttons, dots, the mouse, touch or the keyboard. The number of visible items changes with the screen width.

Create it in **Content → Site Modules → New → TZ Portfolio - Carousel**.

## Module options

| Option | Default | Description |
| --- | --- | --- |
| **Category** | all | Categories to take articles from. |
| **Media Types** | all | Only articles with these media types. |
| **Layout** | Use Default | The [Layout](../styles-and-layouts/layouts.md) whose add-on settings the module uses. |
| **Article Limit** | 5 | Number of articles. |
| **Article Order** | Most recent first | Order of the articles. |
| **Show Title / Introtext / Created Date / Modified Date / Published Date / Hits / Author / Tags / Read More** | Show | What to show for each item. |
| **Show Main Category** / **Show Secondary Categories** | Show | Categories of each item. |
| **Introtext Limit** | — | Maximum number of characters of the intro text. Leave it empty to show the whole intro text. |
| **Show Unauthorised Articles** | No | Also show articles that the visitor is not allowed to view. |
| **Show View All Button** / **View All Link** / **View All Text** / **Target Window** | Hide | A button below the carousel that links to your portfolio page. |
| **Menu Item for Author Links** / **for Tag Links** | Auto | Menu items used for author and tag links. |

## Carousel Options

| Option | Default | Description |
| --- | --- | --- |
| **Loop** | No | Go back to the first item after the last one with the buttons. |
| **Autoplay** / **Autoplay Interval** / **Pause on Hover** | No / 5000 / No | Move to the next slide automatically. The interval is in milliseconds. Autoplay also stops while the carousel has the keyboard focus. |
| **Mouse Drag** / **Touch Drag** | Yes | Move the carousel by dragging. |
| **Show Navigation** / **Previous Text** / **Next Text** | Show / ‹ / › | Previous and next buttons. |
| **Slide By** | 1 | Number of items to move with the buttons and dots. |
| **Show Dots** | Show | One dot per page of items. |
| **Center** | No | Center the current item. |
| **Auto Width** | No | Each item keeps the width of its content. |
| **Auto Height** | No | The height of the carousel follows the visible items. |
| **Right to Left** | No | For right-to-left languages. |
| **Items** | 1 | Visible items when no row of **Responsive** matches the screen width. |
| **Item Margin** | 0 | Space between two items, in pixels. |
| **Stage Padding** | 0 | Space on the left and right, in pixels, to show a part of the next items. |
| **Speed** | 250 | Duration of a slide, in milliseconds. |
| **Responsive** | 992 → 3, 768 → 2, 0 → 1 | Rows of **Screen Width** (in pixels) and **Items**: from that width, the carousel shows that many items. |

The carousel does not use jQuery or Owl Carousel. When the visitor's system asks for reduced motion, slides change without animation.

## Advanced

Standard module options: **Layout**, **Module Class**, **Caching**, **Cache Time**.
