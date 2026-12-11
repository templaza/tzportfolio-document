---
sidebar_position: 3
---

# Installation

TZ Portfolio is installed like any other Joomla extension and then finishes with its own setup wizard, which installs the modules, plugin, add-ons and styles that come with the package.

## Install the package

1. Download the latest package (`.zip`) from [GitHub Releases](https://github.com/templaza/tz_portfolio/releases/latest) or [tzportfolio.com](https://tzportfolio.com/download/core-package.html).
2. Log in to your Joomla administrator.
3. Go to **System → Install → Extensions**.
4. Open the **Upload Package File** tab and drop the zip file, or click **Or browse for file** and select it.
5. When Joomla reports that the installation succeeded, click **Continue With Installation**.

## The setup wizard

The wizard runs step by step. Do not close the browser tab until it finishes. The free version installs without a license; if you own TZ Portfolio Pro and the wizard asks for it, enter your **token key** to activate Pro (it can also be added later in **Options → General → Token Key**).

1. **Requirements** – checks PHP version, GD, cURL, memory limit and the database. Fix any item marked in red before continuing.
2. **Installation** – extracts the component, initialises the admin and site files, media files and the database.
3. **Extensions** – installs the bundled **modules**, the **system plugin**, the core **add-ons** and the **System** style.
4. **Database Configuration** – lets you install **sample data**.

:::warning Sample data
Installing sample data **removes all TZ Portfolio articles created before**. Only install it on a fresh site or a test copy.
:::

5. **Complete** – click the button to open the TZ Portfolio Dashboard.

## Check the installation

Open **Components → TZ Portfolio → Dashboard**. The **Information** box shows the installed and the latest version. Then check:

- **System → Manage → Plugins**: *System - TZ Portfolio* is enabled.
- **TZ Portfolio → Addons**: the core add-ons (Image, Vote, Profile and the extra field types) are enabled.
- **TZ Portfolio → Layouts**: one Layout is marked as default (★).

## Updating

Install the new package over the existing one exactly as above — your content and settings are kept, and the setup wizard upgrades the database. Add-ons and styles are updated from **TZ Portfolio → Extensions** or from **Addons / Styles → Install / Update**. Always take a backup before updating.

## Uninstalling

Uninstall **TZ Portfolio** from **System → Manage → Extensions**. The component, its modules, plugin, add-ons and styles are removed. Database tables and uploaded images may be removed too, so back up first if you might need the content again.
