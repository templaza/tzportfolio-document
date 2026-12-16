---
sidebar_position: 1
---

# Introduction

This guide explains the main ideas behind TZ Portfolio so the rest of the documentation makes sense. If you have used Joomla's own Articles component, many things will feel familiar — TZ Portfolio adds media, custom fields, add-ons and a design system on top.

## The two main views

TZ Portfolio has two basic front-end views:

- **Portfolio** – a listing of items from one or more categories, shown as a grid (optionally masonry) with Ajax filters, sorting and "load more" or infinite scroll.
- **Single Article** – the detail page of one item, arranged by the Layout Builder.

Other views — Categories, Date Articles, Search, My Articles and Create Article — are described in [Menu Items](../menu-items/overview.md).

## Articles

An **article** is one portfolio item. Besides the usual title, alias, text, status and publishing dates, an article has:

- a **Main Category** and optional **Secondary Category(ies)**,
- a **Media Type** (for example *Image*) provided by a media type add-on,
- a **Group Field** — the Field Group whose custom fields are filled in for this article,
- **Tags**,
- a **Style** (actually a Layout) to use instead of the default one,
- a **Priority** value you can use to order items,
- project link, external links (Links A, B, C) and metadata.

## Categories

Categories organise articles in a tree. A category can also define a default **Group Field**, a **Style**, an image and options that articles inherit. A category can **inherit parameter options** from another category, which saves time when many categories share the same settings.

## Custom fields

**Fields** store extra, structured information — *Client*, *Year*, *Location*, *Price*, *Software used*… Fields belong to **Field Groups**, and groups or fields can be assigned to categories so that the right fields appear for the right articles. Fields can be displayed in listings, on detail pages and in the advanced search. See [Custom Fields](../custom-fields/fields.md).

## Add-ons

An **add-on** is a small package that adds a feature. There are several add-on groups:

| Group | Purpose | Examples |
| --- | --- | --- |
| `mediatype` | The main media of an article | Image, Image Gallery, Video, Audio, Quote (core), Link, Grid Gallery |
| `content` | Extra blocks or behaviour around the content | Vote (core), Accordion, Form Builder, Button, Pricing |
| `extrafields` | Types of custom fields | Text, Textarea, Dropdown List, Multiple Select, Radio, Checkboxes (core) |
| `user` | Extra information about authors | Profile (core) |

The core package includes the add-ons marked *core*. Others can be installed from **TZ Portfolio → Addons → Install / Update**. See [Add-ons](../add-ons/addons-overview.md).

## Styles and Layouts

A **Style** is a design package (templates, SCSS, images, language files). The core ships with the **System** style. A **Layout** is a saved configuration of a Style: its options, its **Layout Builder** structure (rows, columns and which part of the article each column shows) and its assignments to menus, categories and articles. One Layout is the **default**. See [Styles & Layouts](../styles-and-layouts/styles.md).

## Where things live in the administrator

After installation you find TZ Portfolio under **Components → TZ Portfolio**. The sidebar contains:

**Dashboard · Articles · Categories · Featured Articles · Fields · Field Groups · Tags · Addons · Layouts · Styles · Extensions · ACL**

and the **Options** button (global configuration) is available in the toolbar of each list. For users who can manage extensions, the footer of the TZ Portfolio screens links to this documentation (**Guide**), the forum, the **Chat on Discord** community and the JED review page. When the site also has TZ Portfolio+ data, the Dashboard shows a **Migrate from TZ Portfolio+** button (see [Migrate from TZ Portfolio+](./migrating-from-tz-portfolio-plus.md)).
