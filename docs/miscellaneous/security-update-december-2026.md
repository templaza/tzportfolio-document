---
sidebar_position: 7
title: "Security update: TZ Portfolio 5.1.2 and TZ Portfolio+ 2.7.7"
description: SQL injection in the Date view and other security problems. Fixed in TZ Portfolio 5.1.2 and TZ Portfolio+ 2.7.7.
---

# Security update: TZ Portfolio 5.1.2 and TZ Portfolio+ 2.7.7

:::danger[Update now]
Update TZ Portfolio to **5.1.2 or newer** and TZ Portfolio+ to **2.7.7 or newer**, also if you already installed 5.0.x, 5.1.x, 2.7.5 or 2.7.6 for [CVE-2026-146801](./cve-2026-146801.md). In TZ Portfolio+ 2.7.5 and TZ Portfolio 4.0.0 to 5.0.1, a visitor can read data from your database without logging in.
:::

:::warning[TZ Portfolio+ 2.7.6 on Joomla 4 or Joomla 5.0 to 5.3]
The setup wizard of 2.7.6 needs Joomla 5.4. On older Joomla versions it stops with the error `Call to undefined method Joomla\Filesystem\File::exists()` and does not copy the new files. Your site is then **not fixed**, even though **System → Manage → Extensions** shows 2.7.6. Install 2.7.7 over it and finish the setup wizard.
:::

## What is fixed

These problems are different from CVE-2026-146801. They have no CVE number yet.

| Problem | Login needed | Affected | Fixed in |
| --- | --- | --- | --- |
| SQL injection in the Date view, through the letter filter (`char`). CVSS 4.0: 8.7, high | No | TZ Portfolio 4.0.0 to 5.0.1 | TZ Portfolio 5.1.0 |
| The same SQL injection | No | TZ Portfolio+ 2.7.5 and older | TZ Portfolio+ 2.7.6 |
| Cross-site scripting (XSS) in the Portfolio view, through the keyword or letter in the **Load more** link. CVSS 4.0: 5.1, medium | No, but a visitor must open a crafted link | TZ Portfolio 5.1.0 | TZ Portfolio 5.1.1 |
| XSS in the filter module, the **Load more** link and the extra field search inputs | No, but a visitor must open a crafted link | TZ Portfolio+ 2.7.5 | TZ Portfolio+ 2.7.6 |
| Logged-in users could open articles of an access level they don't have | Yes | TZ Portfolio+ 2.7.5 | TZ Portfolio+ 2.7.6 |
| Missing permission and token checks for installing add-ons and templates, template presets, gallery uploads, ordering and license tasks | Yes | TZ Portfolio+ 2.7.5 | TZ Portfolio+ 2.7.6 |
| Articles with **Show Unauthorised Links** set to **Yes** showed their full text to visitors without access. Now only the intro text is shown. The option is off by default | No | TZ Portfolio 5.1.1 and older, TZ Portfolio+ 2.7.6 and older | TZ Portfolio 5.1.2, TZ Portfolio+ 2.7.7 |

The versions listed are the ones that were checked. Treat older versions as affected too.

## How to update

Take a full backup of your files and database first.

1. Download the package for your component:
   - [TZ Portfolio 5.1.2](https://github.com/templaza/tz_portfolio/releases/tag/v5.1.2), for Joomla 5 and 6;
   - [TZ Portfolio+ 2.7.7](https://github.com/templaza/tz_portfolio/releases/tag/v2.7.7), for sites that still run TZ Portfolio+ on Joomla 4 or 5.
2. Install it over your current version in **System → Install → Extensions**.
3. Go through **all steps** of the setup wizard that opens, until it says the installation is complete.
4. In **System → Manage → Extensions**, check that you see the new version.

If TZ Portfolio 5 and TZ Portfolio+ are both installed, update both.

:::warning[Complete the setup wizard]
The setup wizard copies the new files. If you leave it early, the old, vulnerable files stay on your site, even though the new version number is already shown. If that happened, install the package again and finish the wizard.
:::

If you use **TZ Portfolio 4**, there is no fixed version 4. Follow [From TZ Portfolio 4](../getting-started/upgrading-from-older-versions.md#from-tz-portfolio-4) and install the latest TZ Portfolio 5.

### Error 500 in TZ Portfolio 5.1.0 with a Pro license

On sites with a Pro license file, 5.1.0 can show an error 500 on the site and in the administrator. To get back in and update:

1. With FTP or your host's file manager, rename `administrator/components/com_tz_portfolio/includes/license.php`, for example to `license.php.bak`.
2. Install TZ Portfolio 5.1.2 and finish the setup wizard.
3. Rename the file back to `license.php`.

## What changes for administrators in TZ Portfolio+

Since 2.7.6, only users with the component permission **Configure ACL & Options** can install add-ons, extensions and templates. The **Create** permission is no longer enough.

## If your site may already be attacked

Search the web server access logs for requests with `view=date` and a `char` value that is longer than one letter, for example with `SELECT`, `SLEEP` or `OR`. On sites with SEF URLs, `view=date` may be missing from the address, so search for `char=` too.

If you find such requests, follow the steps in [If your site may already be attacked](./cve-2026-146801.md#if-your-site-may-already-be-attacked).

## Credits

Thanks to Phil Taylor / mySites.guru for reporting these problems and testing the fixes.

To report a new security problem, see [Security](./security.md#report-a-vulnerability).
