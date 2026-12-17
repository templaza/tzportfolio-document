---
sidebar_position: 1
---

# Styles

A **Style** is a design package for TZ Portfolio. It contains the PHP templates, SCSS, JavaScript, images and language files that decide how listings and articles look. Styles are to TZ Portfolio what templates are to Joomla.

## Styles vs Layouts

TZ Portfolio uses the same idea as Joomla's *templates* and *template styles*:

| | Joomla | TZ Portfolio |
| --- | --- | --- |
| The installed design package | Template | **Style** (menu **Styles**) |
| A saved configuration of that package | Template Style | **Layout** (menu **Layouts**) |

You install a **Style** once; you can then create any number of **Layouts** from it — for example one Layout for a photography portfolio and another for a case-study portfolio, both using the same Style but with different options and article arrangements.

## Managing Styles

Go to **Components → TZ Portfolio → Styles**.

![Style Management](/img/styles-and-layouts/styles-list.png)

- **Install / Update** – install a style from the online catalogue or upload a package (see [Extensions](../administration/extensions.md)).
- **Enable / Disable** – a disabled style can't be used by any Layout.
- **Uninstall** – removes the style. The **System** style is protected.

Installing a style automatically creates a Layout for it (for the System style: *system - Default*). Library styles usually also come with ready-made [presets](./presets.md).

## The System style

**System** is the core style included in every installation. It renders the views with the default templates of the component and compiles its SCSS into the front-end CSS. It has two options (in each Layout based on it):

- **Use Single Layout Builder** – use the [Layout Builder](./layout-builder.md) to arrange the article page (default *Yes*).
- **Load Style** – load the style's own stylesheet in addition to the component CSS.

The System style is a good base to start from when you [create your own style](../developer-guide/create-a-style.md).

## Style overrides of the component views

Since TZ Portfolio 5.0.1 a style can override the **Portfolio**, **Article**, **Categories**, **Date**, **Form**, **My Articles** and **Search** views. The style used is the one chosen in the menu item or the category, not only the default style.

A site template can still override a style, without touching the style itself, in:

```text
templates/<template>/html/com_tz_portfolio/styles/<style>/
```

For the full lookup order, see [Overriding Layouts](../developer-guide/overriding-layouts.md#1-component-views). To build these overrides into your own style, see [Create a Style](../developer-guide/create-a-style.md#templates).
