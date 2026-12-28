---
sidebar_position: 5
---

# Upgrading from Older Versions

TZ Portfolio has a long history: **TZ Portfolio** (v1–v2, Joomla 2.5/3), **TZ Portfolio+** (Joomla 3/4), **TZ Portfolio 4** and now **TZ Portfolio 5** (Joomla 5/6). Since version 4, TZ Portfolio is a rewrite on the modern Joomla architecture (namespaced classes, services, Web Asset Manager).

## Before you start

1. **Back up** the full site (files and database), e.g. with Akeeba Backup.
2. Work on a **staging copy** first.
3. Make a list of the add-ons and styles you use — each must be available in a version for TZ Portfolio 5. Check [Add-on Library](../add-ons/addon-library.md) and [Style Library](../styles-and-layouts/style-library.md). Add-ons and styles built for TZ Portfolio 4 still install on TZ Portfolio 5.
4. Make sure the site meets the [Technical Requirements](./technical-requirements.md): Joomla 5 or 6 and PHP 8.1 or newer (PHP 8.3 or newer for Joomla 6).

## From TZ Portfolio+

TZ Portfolio+ is a separate component. Install TZ Portfolio 5 next to it and copy your data with the **Migrate from TZ Portfolio+** screen. Follow [Migrating from TZ Portfolio+](./migrating-from-tz-portfolio-plus.md).

## From TZ Portfolio+ 2.7.x to 2.7.7

If you stay on TZ Portfolio+ for now, update it to 2.7.7:

1. Take a full backup of your files and database.
2. Install TZ Portfolio+ 2.7.7 over your current version in **System → Install → Extensions**.
3. Go through **every step of the setup wizard**, until it says the installation is complete. This is also needed on 2.7.6 sites.
4. In **System → Manage → Extensions**, check that **TZ Portfolio+** shows **2.7.7**.

There are no database changes. See [Updating TZ Portfolio+](./installation.md#updating-tz-portfolio) and the [security update](../miscellaneous/security-update-december-2026.md).

## From TZ Portfolio 4

TZ Portfolio 4 kept its data in the `#__tz_portfolio_plus_*` tables. TZ Portfolio 5 has its own `#__tz_portfolio_*` tables, so the data must be copied once after the update.

1. Update Joomla to version 5 or 6.
2. Install the **TZ Portfolio 5** package over the existing installation. Don't install the sample data in the setup wizard.
3. Go to **Components → TZ Portfolio → Dashboard** and click **Migrate from TZ Portfolio+** in the notice. Then click **Migrate now**. Until you do, the TZ Portfolio pages are empty.
4. Read the report. Your menu items and modules already use TZ Portfolio, so you don't need to change them. Steps 3 and 4 of the migration guide don't apply.
5. Update every add-on and style to its TZ Portfolio 5 version from **TZ Portfolio → Extensions**, or by uploading the packages in **Addons / Styles → Install / Update**.
6. Clear the Joomla cache and the compiled style CSS (**System → Clear Cache**), then check your portfolio pages.

See [Migrating from TZ Portfolio+](./migrating-from-tz-portfolio-plus.md) for what the Migrate screen copies and how to read its report.

## From TZ Portfolio 5.x to a newer 5.x

Install the new package over the existing one. Your content, settings and an activated Pro license are kept, and the setup wizard upgrades the database. Since 5.0.1 the wizard no longer has a License step: if you use TZ Portfolio Pro, activate it in the component (see [Free version and Pro license](../administration/dashboard.md#free-version-and-pro-license)). Then update your add-ons and styles from **TZ Portfolio → Extensions**, or upload their packages in **Addons / Styles → Install / Update**.

:::tip[Template overrides]
If your Joomla template contains overrides in `templates/<your-template>/html/com_tz_portfolio/`, compare them with the new layout files after upgrading. Overrides that use UIkit classes (`uk-*`) must be updated to the `tp-*` classes, and old overrides written for Joomla 3 often use removed `J*` classes. See [Overriding Layouts](../developer-guide/overriding-layouts.md#from-uikit-to-tp-classes).
:::

## Things that changed in TZ Portfolio 5

- **Own database tables.** TZ Portfolio uses `#__tz_portfolio_*` tables. The `#__tz_portfolio_plus_*` tables belong to TZ Portfolio+ and are only read by the Migrate screen.
- **No UIkit.** The front-end no longer loads UIkit. Grids, masonry and filters use a small layout layer of TZ Portfolio (`tp-*` classes, loaded from `media/com_tz_portfolio`). Masonry is still available with **Enable masonry** and **Masonry Layout**.
- **Removed options.** **Enable UIKit** and **UIKit Loading** were removed from **Options → Advanced Options** and from the modules.
- **Image add-on.** The **UIKit Support** option is now **Lazy Load Images**.
- **New Layout Builder.** **Layouts → Edit → Layout** is rebuilt; layouts saved in the old format are converted when you open them. See [Layout Builder](../styles-and-layouts/layout-builder.md).
- **More media types in the core.** **Image Gallery**, **Video**, **Audio** and **Quote** are installed with TZ Portfolio, like **Image**.
- **Responsive portfolio columns.** Set the number of columns per screen size and the gap in **Options → Portfolio**, in the Portfolio menu item and in the TZ Portfolio module. They replace the old **Column Width** option.
- **Restyled** article, portfolio and module layouts.
- **TZ Portfolio Filter module.** **Button Style** uses Bootstrap button classes: *Default*, *Primary*, *Secondary*, *Danger* and *Link*.

## Things that changed in TZ Portfolio 4

- Code is namespaced under `TemPlaza\Component\TZ_Portfolio`; add-ons use a `services/provider.php` and an `src/Extension` class.
- Add-ons are installed in `components/com_tz_portfolio/add-ons/<group>/<name>` and styles in `components/com_tz_portfolio/styles/<name>`.
- Styles compile their SCSS automatically into `media/com_tz_portfolio/css/style/`.
