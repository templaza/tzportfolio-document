---
sidebar_position: 3
---

# Installation

TZ Portfolio is installed like any other Joomla extension and then finishes with its own setup wizard, which installs the modules, plugins, add-ons and styles that come with the package.

:::info[Coming from TZ Portfolio+ or TZ Portfolio 4?]
TZ Portfolio 5 keeps its data in its own tables (`#__tz_portfolio_*`). Installing it does not change, disable or delete anything that belongs to TZ Portfolio+, which keeps working side by side. After installation, copy your content with [Migrate from TZ Portfolio+](./migrating-from-tz-portfolio-plus.md). Read [Upgrading from Older Versions](./upgrading-from-older-versions.md) first.
:::

## Install the package

1. Download the latest package (`com_tz_portfolio_v<version>.zip`) from [GitHub Releases](https://github.com/templaza/tz_portfolio/releases/latest) or [tzportfolio.com](https://tzportfolio.com/download/core-package.html).
2. Log in to your Joomla administrator.
3. Go to **System → Install → Extensions**.
4. Open the **Upload Package File** tab and drop the zip file, or click **Or browse for file** and select it.
5. When Joomla reports that the installation succeeded, click **Continue With Installation**.

## The setup wizard

The wizard runs in four steps. Do not close the browser tab until it finishes.

1. **Database Configuration** – choose whether to **Install Sample Data**.

   ![Step 1 – Database Configuration](/img/getting-started/setup-sample-data.png)

   :::warning[Sample data]
   Installing sample data **removes all TZ Portfolio articles created before**. Only install it on a fresh site or a test copy.
   :::

2. **Installation** – extracts the component files and initialises the database, admin files, site files and media files. Each line turns to *Success*; click **Next Step**.

   ![Step 2 – Installation](/img/getting-started/setup-installation.png)

3. **Extensions** – lists the bundled modules, plugin, add-ons and style. Click **Install Add-ons** and wait for *100% Completed*, then click **Next Step**.

   ![Step 3 – Extensions](/img/getting-started/setup-extensions.png)

4. **Completed** – click **Continue to Backend** to open the TZ Portfolio Dashboard, or **Launch Frontend** to see your site.

   ![Step 4 – Completed](/img/getting-started/setup-completed.png)

:::info[Free version limit]
The free version is fully featured but limited to **50 articles**. A Pro license removes the limit. Since TZ Portfolio 5.0.1 the wizard no longer asks for a license: enter your **Token Key** in **Options** and click **Active Now** in the component. See [Free version and Pro license](../administration/dashboard.md#free-version-and-pro-license).
:::

## Check the installation

Open **Components → TZ Portfolio → Dashboard**. The version card in the sidebar shows the installed version and whether it is up to date. Then check:

- **System → Manage → Plugins**: *System - TZ Portfolio* is enabled. Since 5.1.0 the package also installs *Smart Search - TZ Portfolio* (group Finder) and *Web Services - TZ Portfolio* (group Web Services).
- **TZ Portfolio → Addons**: the core add-ons are enabled: the media types **Image**, **Image Gallery**, **Video**, **Audio** and **Quote**, the content add-on **Vote**, the user add-on **Profile** and the six extra field types.
- **TZ Portfolio → Layouts**: the Layout *system - Default* is marked as default (★).
- **Options**: click **Options** in the toolbar of any TZ Portfolio screen once and click **Save**. Until the options have been saved, some defaults (for example the category filter of the Portfolio view) are not applied.

## Updating

Install the new package over the existing one exactly as above. Your content, settings and an activated Pro license are kept, and the setup wizard upgrades the database. After an update, clear the Joomla cache (**System → Clear Cache**) and your browser cache. After updating from 5.0.x to 5.1.0, run **Components → Smart Search → Index** once so that your existing projects are added to the index (see [Smart Search – TZ Portfolio](../add-ons/smart-search-plugin.md)), and review **Options → Search**: the option *Search word from introtext* was replaced by **Search keywords in**. Only Super Users can install add-ons, styles and extensions from now on. Add-ons and styles are updated from **TZ Portfolio → Extensions** or from **Addons / Styles → Install / Update**. Always take a backup before updating.

### Updating to TZ Portfolio 5.1.3

Take a backup, install the 5.1.3 package over your current version and go through **every step** of the setup wizard. There are no database changes since 5.1.2, and an active Pro license stays active. 5.1.3 repairs the activation of Pro licenses (see [Free version and Pro license](../administration/dashboard.md#free-version-and-pro-license)), the error 500 of the [TZ Portfolio Filter](../modules/tz-portfolio-filter.md) module outside TZ Portfolio pages and a PHP warning on the edit page of a tag.

### Updating to TZ Portfolio 5.1.1

TZ Portfolio 5.1.1 is a security and bug fix release. Take a backup, install the package over your current version and go through **every step** of the setup wizard, because the wizard copies the new files. There are no database changes since 5.1.0. See [Security update](../miscellaneous/security-update-december-2026.md) for the details and the steps if the administrator of a 5.1.0 site with a Pro license shows an error 500 (temporarily rename `administrator/components/com_tz_portfolio/includes/license.php`, install 5.1.1, then rename the file back).

If you override `default_infinite_scroll.php`, check it as described in [Overriding Layouts](../developer-guide/overriding-layouts.md#load-more-and-infinite-scroll-override).

### Updating TZ Portfolio+

TZ Portfolio+ (the legacy line, Joomla 4 and 5) is in maintenance mode and only gets security fixes. To update it to 2.7.7 or newer:

1. Take a full backup of your files and database.
2. Install the TZ Portfolio+ package over your current version in **System → Install → Extensions**.
3. Go through **every step of the setup wizard** that opens, until it says the installation is complete. The wizard copies the new files. If you leave it early, the old files stay on your site.
4. In **System → Manage → Extensions**, check that **TZ Portfolio+** shows **2.7.7**.

There are no database changes: your content, add-ons and styles stay as they are.

:::warning[2.7.6 on Joomla 4 or Joomla 5.0 to 5.3]
The setup wizard of 2.7.6 could not open on these Joomla versions, so the new files were not copied, even though **System → Manage → Extensions** shows 2.7.6. Install 2.7.7 over it and complete every step of the setup wizard.
:::

If a Joomla 5 site showed `Class "JEventDispatcher" not found` after an early build of 2.7.5, you no longer need to disable the system plugin first: the setup wizard of 2.7.7 opens again.

See [Security update: TZ Portfolio 5.1.2 and TZ Portfolio+ 2.7.7](../miscellaneous/security-update-december-2026.md) and plan your move to TZ Portfolio 5 with [Migrating from TZ Portfolio+](./migrating-from-tz-portfolio-plus.md).

## Uninstalling

Uninstall **TZ Portfolio** from **System → Manage → Extensions**. The component, its modules, plugin, add-ons and styles are removed, and so are its database tables (`#__tz_portfolio_*`) with all articles, categories, fields and layouts. Back up first if you might need the content again. Uninstalling TZ Portfolio does not touch TZ Portfolio+ or its tables.
