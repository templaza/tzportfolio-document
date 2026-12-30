---
sidebar_position: 22.5
---

# Date, File, Image, Location, Number, Related Project and URL (Extra Fields)

These seven add-ons are new types for [fields](../../custom-fields/fields.md). They install like any other add-on, one by one, so you add only the types you need.

| Add-on | Use it for | Search |
| --- | --- | --- |
| [**Date**](#date) | The day a project was finished. | A period, from – to |
| [**File**](#file) | A brochure, a drawing or a data sheet. | |
| [**Image**](#image) | A logo, a certificate or a floor plan. | |
| [**Location**](#location) | The place of a project, also for the [Project Map](../../modules/tz-portfolio-map.md). | A part of the address |
| [**Number**](#number) | The floor area or the number of rooms. | A range, from – to |
| [**Related Project**](#related-project) | Links to other articles, such as earlier phases. | |
| [**URL**](#url) | The website of a project, an email address or a phone number. | A part of the address or the text |

## Creating a field

1. Install the add-on in **TZ Portfolio → Addons → Install / Update**.
2. Go to **TZ Portfolio → Fields**, click **New** and choose the new **Type**.
3. Choose a **Fields Group** and set the options of the type in the **Parameters** panel.
4. To let visitors search by the field (see the **Search** column above), set **Advanced Search** to *Yes*. The field then appears in the [Search](../../menu-items/search.md) view and in the [Filter module](../../modules/tz-portfolio-filter.md).
5. Save, then fill in the field in the **Fields** tab of an article.

The options in the tables below have two places: open the add-on in **Addons** to set them for all fields of the type, or edit a field to set them for this field only.

## Date

A date picker. The site shows the date in the language of the page.

| Option | Default | Description |
| --- | --- | --- |
| **Date Format** | 14 March 2026 | *14 March 2026*, *Saturday, 14 March 2026*, *2026-03-14*, *March 2026*, *2026* or *Custom*. |
| **Custom Format** | empty | A PHP date format, for example `d/m/Y`. Used when the format is *Custom*. |

## File

A file from the media manager. In the article you choose the **File** and may write a **Text**, which is shown instead of the file name.

| Option | Default | Description |
| --- | --- | --- |
| **Type and Size** | Yes | Shows the type and the size after the name. |
| **Force Download** | No | Saves the file instead of opening it in the browser. |

To attach several files to an article, use the [Attachment](./attachment.md) add-on.

## Image

An image from the media manager with an **Alternative Text**, which describes the image for people who cannot see it.

| Option | Default | Description |
| --- | --- | --- |
| **Width** | 160 | The largest width in pixels. 0 shows the image in its own size. |
| **Link to the Full Image** | Yes | A click opens the full image. |

## Location

An **Address** with **Latitude** and **Longitude**. Type the address and click **Find coordinates**: the address is sent to OpenStreetMap, which fills in the coordinates. You need no API key. If the address is not found, try a shorter one or type the coordinates.

| Option | Default | Description |
| --- | --- | --- |
| **Link to a Map** | OpenStreetMap | Link the address to *OpenStreetMap* or *Google Maps*, or choose *None*. |

The [Project Map module](../../modules/tz-portfolio-map.md) shows all projects with coordinates on one map.

## Number

A number with an optional text before and after it. The number is shown in the format of the language of the site.

| Option | Default | Description |
| --- | --- | --- |
| **Text Before** | empty | For example a currency sign. |
| **Text After** | empty | For example the unit: *m²*, *hours*. Start with a space if you want one. |
| **Decimals** | empty | Empty shows the number as it was typed. |
| **Thousands Separator** | Yes | Shows 1,250 instead of 1250. Turn it off for years. |

For prices with a currency, use the [Pricing](./pricing-field.md) field.

## Related Project

Links the article to any number of other articles. Visitors see only the published articles they may read.

| Option | Default | Description |
| --- | --- | --- |
| **Display** | One per line | Or *Separated by commas*. |

## URL

A web, email or phone link. In the article you enter the **Address** and may write a **Text**, which is shown instead of the address.

| Option | Default | Description |
| --- | --- | --- |
| **Open in a New Window** | Yes | |
| **Add nofollow** | No | Tells search engines not to follow the link. |
