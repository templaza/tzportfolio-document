---
sidebar_position: 11
---

# TZ Portfolio Map

**mod_tz_portfolio_map** shows your projects on a map. Visitors filter them by category, open a marker to see the project, and find the same projects in a list below the map.

![The project map with its list](/img/modules/map.jpg)

## Setting it up

1. Install the [Location](../add-ons/library/field-add-ons.md#location) field add-on, create a field of this type and fill in the address of your projects. Click **Find coordinates**: a project without coordinates is not shown.
2. Download the module from tzportfolio.com and install it in **System → Install → Extensions**.
3. Go to **Content → Site Modules**, create a module of this type, choose a position and publish it.

You need no API key.

## Options

| Option | Default | Description |
| --- | --- | --- |
| **Location Field** | All Location Fields | The field with the place of the project. |
| **Category** | all | Only projects of these categories. |
| **Featured** | All | *All*, *Only Featured* or *Hide Featured*. |
| **Number of Projects** | 0 | The newest projects first. 0 shows all of them. |
| **Category Filter** | Yes | Buttons above the map, shown when the projects are in more than one category. |
| **List Below the Map** | Yes | The same projects as a list that visitors can open. It helps people who cannot use a map, and search engines. |
| **Image**, **Category**, **Address** | Yes | What to show about a project. |

The **Map** tab:

| Option | Default | Description |
| --- | --- | --- |
| **Height (px)** | 480 | On small screens the map is never taller than 80% of the screen. |
| **Closest Zoom** | 14 | The map zooms to fit all projects, but not closer than this. 14 shows a district, 17 a street. |
| **Colours** | Normal | *Normal*, *Greyscale* or *Dark*. |
| **Group Close Projects** | Yes | Projects close to each other become one circle with their number. A click zooms in. |
| **Zoom with the Mouse Wheel** | No | |
| **Ask before Loading** | No | The visitor presses a button before the map is loaded from the map server, which receives the IP address of the visitor. |
| **Map Server** | OpenStreetMap | Or *Another Server*. The public OpenStreetMap server is meant for normal traffic: a busy site should use a map provider. |
| **Address of the Map Tiles** | empty | For *Another Server*. It starts with `https://` and has `{z}`, `{x}` and `{y}`. |
| **Map Credit** | empty | For *Another Server*: the text the map provider asks for, for example *© OpenStreetMap contributors*. |

:::note
Turn on **Ask before Loading** if the privacy rules of your country ask for consent before content from another server is loaded.
:::
