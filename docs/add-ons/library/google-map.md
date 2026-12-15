---
sidebar_position: 11
---

# Google Map (Content)

The **Google Map** add-on shows a Google map and an address line on the article page, for example the location of a project, a venue or an office.

## Setting it up

1. Optionally create an API key for the **Maps JavaScript API** in the [Google Cloud console](https://developers.google.com/maps/documentation/javascript/get-api-key) and enter it in **Addons → Google Map → Google Maps API Key**. Without a key, Google's simple embedded map is shown: it has the position and the zoom, but not the color, the marker image or the scroll and drag options.
2. In the [Layout Builder](../../styles-and-layouts/layout-builder.md), add the **Google Map** element for the map and the **Google Map Title** element for the address line.
3. Edit an article and open the **Google Map** tab:
   - **Address Title** – the address shown by the *Google Map Title* element and as the title of the marker.
   - **Map Center** – the position as `latitude,longitude`, for example `40.693996,-73.9854848`.
   - **Zoom**, **Height**, **Style Color**, **Scroll Wheel**, **Draggable** and **Marker Image** – override the global options for this article.
4. Save.

## Options

Open **Addons → Google Map**.

| Option | Default | Description |
| --- | --- | --- |
| **Show Google Map** | Yes | Show the map. |
| **Google Maps API Key** | empty | Key of the Maps JavaScript API. |
| **Map Center** | 40.693996,-73.9854848 | Default position as latitude,longitude. |
| **Zoom** | 10 | Zoom level. |
| **Height** | 450px | Height with a CSS unit (px, vh, em, rem or %). A number alone is taken as pixels. |
| **Style Color** | empty | Tints the map with this color. Needs an API key. |
| **Scroll Wheel** | No | Zoom the map with the mouse wheel. Needs an API key. |
| **Draggable** | Yes | Let visitors drag the map. Needs an API key. |

**Marker Image** (an image of your site used as the marker, needs an API key) is set per article.
