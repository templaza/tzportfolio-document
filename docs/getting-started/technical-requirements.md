---
sidebar_position: 2
---

# Technical Requirements

TZ Portfolio 5 runs on any server that meets the requirements of the Joomla version you use, plus a few PHP extensions.

| Software | Minimum | Recommended |
| --- | --- | --- |
| Joomla | 5.0 | 6.x (latest) |
| PHP | 8.1 (8.3 for Joomla 6) | 8.3 or newer |
| MySQL | 8.0 | 8.0+ |
| MariaDB | 10.4 | 10.6+ |
| PostgreSQL | not supported by TZ Portfolio | — |

:::note
The minimum PHP and database versions are also those required by Joomla 5 and 6 themselves: Joomla 6 needs PHP 8.3 or newer. Always check the [Joomla technical requirements](https://manual.joomla.org/docs/next/get-started/technical-requirements/) for the exact version you install.
:::

:::note[TZ Portfolio+ 2.7.x]
The legacy TZ Portfolio+ 2.7.x line supports Joomla 4.x and 5.x on MySQL or MariaDB. See [Upgrading from Older Versions](./upgrading-from-older-versions.md).
:::

:::caution[opcache JIT on PHP 8.1 and 8.3]
With opcache's **JIT** turned on, PHP 8.1 and 8.3 can crash on the site Portfolio view (PHP 8.4 is not affected). The JIT is off by default in PHP and on most hosts. If you turned it on (`opcache.jit` / `opcache.jit_buffer_size`), turn it off or use PHP 8.4. See [Troubleshooting](../miscellaneous/troubleshooting.md#the-portfolio-page-returns-an-empty-response-or-a-server-error).
:::

## PHP extensions and settings

The installer checks these settings and warns you if something is missing:

- **GD** – required to create resized images and watermarks for the Image add-on.
- **cURL** – required to install or update add-ons and styles online and to verify licenses.
- **memory_limit** – at least `64M`; `128M` or more is recommended.
- **Zip** – required by Joomla to unpack installation packages.

## Outgoing connections

The Dashboard (latest version, blog feed) and the online installer for add-ons and styles connect to `tzportfolio.com`. If your hosting provider blocks outgoing connections, the Dashboard's update check and news feed show an error, but everything else works and you can still install everything manually by uploading the package files.

## Browser

The administrator works in all current versions of Chrome, Edge, Firefox and Safari.
