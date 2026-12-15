---
sidebar_position: 5
---

# Upgrading from Older Versions

TZ Portfolio has a long history: **TZ Portfolio** (v1–v2, Joomla 2.5/3), **TZ Portfolio+** (Joomla 3/4), **TZ Portfolio 4** (Joomla 5/6) and now **TZ Portfolio 5** (Joomla 5/6).

TZ Portfolio 5 is a component of its own. It keeps its data in its own `#__tz_portfolio_*` tables and never changes the tables of TZ Portfolio+. TZ Portfolio 4 still used the TZ Portfolio+ tables, so for both TZ Portfolio+ and TZ Portfolio 4 you move your content the same way: you install TZ Portfolio 5, then copy your data with the **Migrate** view.

## Before you start

1. **Back up** the full site (files and database), for example with Akeeba Backup.
2. Work on a **staging copy** first.
3. Make a list of the add-ons and styles you use. Each one must be available for TZ Portfolio 5. Check the [Add-on Library](../add-ons/addon-library.md) and the [Style Library](../styles-and-layouts/style-library.md). Add-ons and styles built for TZ Portfolio 4 still install on TZ Portfolio 5.
4. Make sure the site meets the [Technical Requirements](./technical-requirements.md): Joomla 5 or 6 and PHP 8.1 or newer (PHP 8.3 or newer for Joomla 6).

## From TZ Portfolio+ or TZ Portfolio 4

1. If the site still runs Joomla 4, update Joomla to version 5 first (with the *Behaviour - Backward Compatibility* plugin enabled during the transition).
2. [Install TZ Portfolio 5](./installation.md) and finish the setup wizard. Do not install the sample data if you are going to migrate, because migrating replaces it anyway.
3. Install the TZ Portfolio 5 versions of the add-ons and styles you need, from **TZ Portfolio → Addons → Install / Update** and **Styles → Install / Update**. Install them **before** you migrate: the data of an add-on that is not installed is not copied.
4. Open **TZ Portfolio → Dashboard** and click **Migrate from TZ Portfolio+**. Check the counts and click **Migrate now**. See [Migrate from TZ Portfolio+](../administration/migrate.md) for every step.
5. Read the report at the end. Edit the **menu items** and recreate the **modules** that it lists, because they still point to TZ Portfolio+.
6. Check your template overrides (see below), clear the Joomla cache (**System → Clear Cache**) and check your portfolio pages.
7. When everything works, unpublish or uninstall TZ Portfolio+. Uninstalling TZ Portfolio+ removes its tables, so only do it after you have checked the result.

:::warning
Migrating replaces any content that is already in TZ Portfolio 5. If you have already created articles in TZ Portfolio 5, they are replaced by the TZ Portfolio+ data.
:::

## From TZ Portfolio 5.x to a newer 5.x

Install the new package over the existing one. Your content and settings are kept, and the setup wizard upgrades the database. Then update your add-ons and styles from **TZ Portfolio → Extensions**, or upload their packages in **Addons / Styles → Install / Update**.

## Template overrides

If your Joomla template contains overrides in `templates/<your-template>/html/com_tz_portfolio/`, compare them with the new layout files after upgrading:

- TZ Portfolio 5 no longer loads **UIkit**. Overrides that use UIkit classes (`uk-grid`, `uk-width-1-2@m`, `uk-card`…) must use the new `tp-*` classes instead, for example `tp-row`, `tp-grid`, `tp-w-1-2@m` and `tp-cols-3@m`. See [Overriding Layouts](../developer-guide/overriding-layouts.md#from-uikit-to-tp-classes).
- Old overrides written for Joomla 3 often use removed `J*` classes and must be updated.

## Things that changed in TZ Portfolio 5

- **Own data.** Tables are named `#__tz_portfolio_*` (TZ Portfolio+ and TZ Portfolio 4 used `#__tz_portfolio_plus_*`).
- **No more UIkit.** A small layout layer with `tp-*` classes replaces UIkit (about 2.4 KB CSS and 1.3 KB JavaScript, no dependencies). It uses the same breakpoints (640, 960, 1200 and 1600 px), so the column and width values in your layouts, menu items and modules keep working. Masonry stays. The **Enable UIKit** and **UIKit Loading** options are gone.
- **New Layout Builder.** **Layouts → Edit → Layout** is rebuilt; layouts saved in the old format are converted when you open them. See [Layout Builder](../styles-and-layouts/layout-builder.md).
- **More media types in the core.** **Image Gallery**, **Video**, **Audio** and **Quote** are installed with TZ Portfolio, like **Image**.
- **Responsive portfolio columns.** Set the number of columns per screen size and the gap in **Options → Portfolio**, in the Portfolio menu item and in the TZ Portfolio module. They replace the old **Column Width** option.
- **Restyled** article, portfolio and module layouts.
- Code is namespaced under `TemPlaza\Component\TZ_Portfolio`; add-ons use a `services/provider.php` and an `src/Extension` class.
- Add-ons are installed in `components/com_tz_portfolio/add-ons/<group>/<name>` and styles in `components/com_tz_portfolio/styles/<name>`.
