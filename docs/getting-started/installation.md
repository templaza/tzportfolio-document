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

The wizard runs in five steps. Do not close the browser tab until it finishes.

1. **License** – if you own TZ Portfolio Pro, enter your **token key** and click **Check Licences**. Otherwise click **Skip This Step** to install the free version.

   ![Step 1 – License](/img/getting-started/setup-license.png)

2. **Database Configuration** – choose whether to **Install Sample Data**.

   ![Step 2 – Database Configuration](/img/getting-started/setup-sample-data.png)

   :::warning[Sample data]
   Installing sample data **removes all TZ Portfolio articles created before**. Only install it on a fresh site or a test copy.
   :::

3. **Installation** – extracts the component files and initialises the database, admin files, site files and media files. Each line turns to *Success*; click **Next Step**.

   ![Step 3 – Installation](/img/getting-started/setup-installation.png)

4. **Extensions** – lists the bundled modules, plugin, add-ons and style. Click **Install Add-ons** and wait for *100% Completed*, then click **Next Step**.

   ![Step 4 – Extensions](/img/getting-started/setup-extensions.png)

5. **Completed** – click **Continue to Backend** to open the TZ Portfolio Dashboard, or **Launch Frontend** to see your site.

   ![Step 5 – Completed](/img/getting-started/setup-completed.png)

:::info[Free version limit]
The free version is fully featured but limited to **50 articles**. A Pro license removes the limit; you can add your token key later from the Dashboard.
:::

## Check the installation

Open **Components → TZ Portfolio → Dashboard**. The **Information** box shows the installed and the latest version. Then check:

- **System → Manage → Plugins**: *System - TZ Portfolio* is enabled.
- **TZ Portfolio → Addons**: the core add-ons (Image, Vote, Profile and the extra field types) are enabled.
- **TZ Portfolio → Layouts**: the Layout *system - Default* is marked as default (★).
- **Options**: click **Options** in the toolbar of any TZ Portfolio screen once and click **Save**. Until the options have been saved, some defaults (for example the category filter of the Portfolio view) are not applied.

## Updating

Install the new package over the existing one exactly as above — your content and settings are kept, and the setup wizard upgrades the database. Add-ons and styles are updated from **TZ Portfolio → Extensions** or from **Addons / Styles → Install / Update**. Always take a backup before updating.

## Uninstalling

Uninstall **TZ Portfolio** from **System → Manage → Extensions**. The component, its modules, plugin, add-ons and styles are removed. Database tables and uploaded images may be removed too, so back up first if you might need the content again.
