---
sidebar_position: 2
---

# Technical Requirements

TZ Portfolio v4 runs on any server that meets the requirements of the Joomla version you use, plus a few PHP extensions.

| Software | Minimum | Recommended |
| --- | --- | --- |
| Joomla | 5.0 | 6.x (latest) |
| PHP | 8.1 | 8.3 or newer |
| MySQL | 8.0 | 8.0+ |
| MariaDB | 10.4 | 10.6+ |
| PostgreSQL | not supported by TZ Portfolio | — |

:::note
The minimum PHP and database versions are also those required by Joomla 5 and 6 themselves. Always check the [Joomla technical requirements](https://manual.joomla.org/docs/next/get-started/technical-requirements/) for the exact version you install.
:::

:::caution[TZ Portfolio 4.1.2 and PHP versions below 8.4]
The library bundle shipped with TZ Portfolio **4.1.2** contains a package that declares PHP **8.4.1** as its minimum. On PHP 8.1–8.3 the front-end pages stop with *Composer detected issues in your platform*. Use PHP 8.4 or newer with 4.1.2, or update to a TZ Portfolio release that fixes the bundle. See [Troubleshooting](../miscellaneous/troubleshooting.md#front-end-pages-are-blank-or-show-only-the-portfolio-without-the-template).
:::

## PHP extensions and settings

The installer checks these settings and warns you if something is missing:

- **GD** – required to create resized images and watermarks for the Image add-on.
- **cURL** – required to install or update add-ons and styles online and to verify licenses.
- **memory_limit** – at least `64M`; `128M` or more is recommended.
- **Zip** – required by Joomla to unpack installation packages.

## Outgoing connections

The Dashboard (latest version, blog feed) and the online installer for add-ons and styles connect to `tzportfolio.com`. If your hosting provider blocks outgoing connections, you can still install everything manually by uploading the package files.

## Browser

The administrator works in all current versions of Chrome, Edge, Firefox and Safari.
