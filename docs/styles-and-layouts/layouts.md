---
sidebar_position: 2
---

# Layouts

A **Layout** is a configuration of a [Style](./styles.md): its options, its article page arrangement (built with the [Layout Builder](./layout-builder.md)) and the pages it is assigned to. Manage Layouts in **Components → TZ Portfolio → Layouts**.

## The Layouts list

![Style Management: Layouts](/img/styles-and-layouts/layouts-list.png)

- The **Default** column shows the default Layout (★). Click the star of another Layout, or select it and click **Default**, to change it. **Assigned** shows whether the Layout is assigned to menus, categories or articles.
- **Edit** opens a Layout.
- To copy a Layout, open it and click **Save as Copy** — the quickest way to create a variation.
- The delete button removes the selected Layouts (in 4.1.2 its label is shown untranslated as *styles delete*). Make another Layout the default before deleting the current default one.

## Editing a Layout

The edit screen (**Styles Management: Edit Layout**) has a details area, five tabs and an **Options** panel on the right. Its toolbar has **Save**, **Save & Close**, **Save as Copy** and **Close**.

### Details

- **Title** – a name for the Layout, e.g. *Photography – Masonry*.
- **Style** – the style it belongs to (read-only).
- **Default** – make it the default Layout.
- **Options** – depend on the style. Common ones are:
  - **Layout** (*Choose layout display*) – the sub-layout folder of the style to use, if the style provides several (e.g. *default*, *classic*, *media-bottom*). Leave empty for the default.
  - **Use Single Layout Builder** – arrange the article page with the Layout Builder (default *Yes*).
  - **Date Format** – PHP date format used for dates, default `l, d F Y H:i`.
  - **Load Style** (System style) and style-specific options such as colors, fonts or hover effects.

### Tabs

| Tab | Purpose |
| --- | --- |
| **Layout** | The [Layout Builder](./layout-builder.md) for the article page. |
| **Menus Assignment** | Menu items that use this Layout. |
| **Categories Assignment** | Categories whose articles use this Layout. |
| **Articles Assignment** | Individual articles that use this Layout. |
| **Preset** | Load, upload, download or remove [presets](./presets.md). |

Assignments are a convenient way of setting the **TZ Portfolio Layout** / **Style** option of many menu items, categories or articles at once.

## Which Layout is used?

TZ Portfolio picks the Layout for a page in this order — the first one found wins:

**On an article page**

1. The **Style** selected on the article (or assigned with *Articles Assignment*).
2. The **Style** selected on the article's main category (or assigned with *Categories Assignment*).
3. The **TZ Portfolio Layout** of the current menu item (or assigned with *Menus Assignment*).
4. The **default** Layout.

**On every other page** (Portfolio, Categories, Search, Date…)

1. The **TZ Portfolio Layout** of the menu item.
2. The **default** Layout.

If the chosen Layout's style is disabled or uninstalled, the default Layout is used.

:::tip[Different designs on one site]
Create one Layout per design, then assign each to the menu item or the categories it belongs to. For example: a *Masonry* Layout for the *Photography* menu, and a *Case Study* Layout assigned to the *Web Design* category so those articles get a long-form page.
:::
