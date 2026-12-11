---
sidebar_position: 5
---

# Upgrading from Older Versions

TZ Portfolio has a long history: **TZ Portfolio** (v1–v2, Joomla 2.5/3), **TZ Portfolio+** (Joomla 3/4) and now **TZ Portfolio v4** (Joomla 5/6). Version 4 is a rewrite on the modern Joomla architecture (namespaced classes, services, Web Asset Manager).

## Before you start

1. **Back up** the full site (files and database), e.g. with Akeeba Backup.
2. Work on a **staging copy** first.
3. Make a list of the add-ons and styles you use — each must be available in a v4-compatible version. Check [Add-on Library](../add-ons/addon-library.md) and [Style Library](../styles-and-layouts/style-library.md).

## Joomla 4 → Joomla 5/6 with TZ Portfolio

1. Update TZ Portfolio to the latest version available for your current Joomla version.
2. Update Joomla to version 5 (with the *Behaviour - Backward Compatibility* plugin enabled during the transition).
3. Install the latest **TZ Portfolio v4** package over the existing installation. The setup wizard upgrades the database tables.
4. Update every add-on and style to its v4 version from **TZ Portfolio → Extensions**, or by uploading the packages in **Addons / Styles → Install / Update**.
5. Clear the Joomla cache and the compiled style CSS (**System → Clear Cache**), then check your portfolio pages.
6. When everything works, continue to Joomla 6 the same way.

:::tip[Template overrides]
If your Joomla template contains overrides in `templates/<your-template>/html/com_tz_portfolio/`, compare them with the new layout files after upgrading. Old overrides written for Joomla 3 often use removed `J*` classes and must be updated. See [Overriding Layouts](../developer-guide/overriding-layouts.md).
:::

## Things that changed in v4

- Code is namespaced under `TemPlaza\Component\TZ_Portfolio`; add-ons use a `services/provider.php` and an `src/Extension` class.
- Add-ons are installed in `components/com_tz_portfolio/add-ons/<group>/<name>` and styles in `components/com_tz_portfolio/styles/<name>`.
- Styles compile their SCSS automatically into `media/com_tz_portfolio/css/style/`.
- Front-end markup uses UIkit, which can be loaded from a CDN or from local files (**Options → Advanced Options**).
