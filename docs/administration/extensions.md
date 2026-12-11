---
sidebar_position: 8
---

# Extensions (Online Installer)

TZ Portfolio has three online catalogues that connect to tzportfolio.com:

- **Addons → Install / Update** – add-ons (see [Add-on Library](../add-ons/addon-library.md)),
- **Styles → Install / Update** – styles (see [Style Library](../styles-and-layouts/style-library.md)),
- **Components → TZ Portfolio → Extensions** – Joomla modules made for TZ Portfolio.

Each card shows the package's icon, description, **Latest Version**, **Installed Version** and **Last Updated** date.

![The Extensions catalogue](/img/administration/extensions-catalogue.png)

## Modules in the Extensions catalogue

| Module | What it does |
| --- | --- |
| **TZ Flexslider** | Image slideshow of portfolio articles with title, description, vote, author and navigation. |
| **TZ Infinite Carousel** | Portfolio articles in an infinite, automatic carousel. |
| **TZ Flex Grid** | Responsive grid of portfolio articles that adapts to every screen size. |
| **TZ Portfolio+ Carousel Module** | Portfolio articles in a carousel slider, usable in module positions or page builders. |
| **TZ Portfolio+ Single Article Module** | Shows a whole article — title, text, media, tags, author, fields… — in a module. |
| **TZ Portfolio Plus Articles** | Lists portfolio articles as a list or a portfolio grid. |

## Install or update from the server

1. Open **Extensions**.
2. Find the package you want. Use **Search**, **Filter Options** and the sort list (e.g. *Most Recent First*) to narrow the list.
3. Click **Install Now** (or **Update Now** for an installed package). The package is downloaded and installed in one click. **More Detail** opens the package's page on tzportfolio.com.

Free packages install immediately. Pro packages need a valid **Token Key** in **Options → General**.

## Upload a package manually

If your server cannot reach tzportfolio.com (the catalogue then shows *An unexpected error occurred. Something may be wrong with TZ Portfolio.com or this server's configuration.*), or you have a package file from a third party or your own development:

1. Go to **Addons** (for add-ons) or **Styles** (for styles) and click **Install / Update**. This page also lists the packages available online, each with **Install Now** / **Update Now** and **More Detail** buttons.
2. Click **Upload** in the toolbar, select the `.zip` package and click **Upload & Install**.

:::note
Add-ons and styles are TZ Portfolio packages, not Joomla extensions. Install them inside TZ Portfolio as above, not through **System → Install → Extensions**.
:::

## Permissions

Only user groups with **Manage Extensions** and the **Upload & Install** permission of the *Extension* section can use this screen. See [ACL](./acl.md).
