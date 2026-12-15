---
sidebar_position: 9
---

# Migrate from TZ Portfolio+

TZ Portfolio 5 keeps its data in its own tables. When a site also has TZ Portfolio+ (or TZ Portfolio 4, which used the TZ Portfolio+ tables), the **Migrate** view copies that content to TZ Portfolio when you choose to.

The migration copies:

- categories, articles, tags, extra fields and field groups,
- add-on settings and add-on data,
- layouts (style configurations and their Layout Builder structure),
- permissions,
- the component options,
- the image folders, with the image paths in your content rewritten.

TZ Portfolio+ and its tables are **not changed**. It keeps working side by side until you uninstall it.

{/* TODO: screenshot of the Migrate view (counts table and the Migrate now button) */}

## Before you migrate

1. **Back up your site** (files and database).
2. Install the TZ Portfolio 5 versions of the **add-ons** and **styles** you use. The data of an add-on that is not installed in TZ Portfolio is not copied, and layouts that use a style TZ Portfolio does not have are switched to the **System** style.
3. Only users with the **Configure ACL & Options** permission (`core.admin`) on TZ Portfolio can open the Migrate view.

## Run the migration

1. Go to **Components → TZ Portfolio → Dashboard**. When TZ Portfolio+ data is found, the toolbar shows a **Migrate from TZ Portfolio+** button. While TZ Portfolio is still empty, the Dashboard also shows the notice *TZ Portfolio+ data was found on this site. You can copy it to TZ Portfolio.* with the same button.
2. Click **Migrate from TZ Portfolio+**. The view lists, for each kind of **Data**, how many rows are **In TZ Portfolio+** and how many are already **In TZ Portfolio**. If no TZ Portfolio+ data is found, you see *No TZ Portfolio+ data was found on this site.*
3. If TZ Portfolio already has content, tick **Replace the TZ Portfolio data**. Migrating replaces all TZ Portfolio categories, articles, extra fields, field groups, tags, layouts and add-on data with the TZ Portfolio+ data.
4. Click **Migrate now** and confirm.

The Migrate view stays available from the Dashboard as long as TZ Portfolio+ data exists, so you can migrate again, for example after installing a missing add-on.

## Read the report

After the migration, **Result of the migration** lists what happened:

- how many rows were copied for each table,
- add-ons whose data was not copied because they are not installed in TZ Portfolio. Install them, then migrate again,
- extra fields whose type is not installed in TZ Portfolio,
- layouts that used a style TZ Portfolio does not have (they now use the **System** style),
- how many permissions were created and updated,
- whether the options and the image folders were copied.

### Menu items to update

Menu items still open TZ Portfolio+. The report lists them under **Menu items to update**. Edit each one and choose the matching TZ Portfolio view as its **Menu Item Type** (for example **TZ Portfolio → Portfolio**). See [Menu Items](../menu-items/overview.md).

### Modules to replace

Modules of TZ Portfolio+ are listed under **Modules to replace**. For each one, create the matching TZ Portfolio module (see [Modules](../modules/tz-portfolio.md)) in the same **Position**, then unpublish the TZ Portfolio+ module.

## Images

The folder `images/tz_portfolio_plus` is copied to `images/com_tz_portfolio`, and the cached article images in `media/tz_portfolio_plus/article/cache` are copied to `media/com_tz_portfolio/article/cache`. The paths stored in categories, articles, fields and add-on settings are rewritten to the new folders. The original folders stay where they are.

Images that you upload after the migration are stored in `images/tz_portfolio`, as on any TZ Portfolio 5 site.

## After the migration

1. Check your articles, categories, fields and layouts in TZ Portfolio.
2. Update the menu items and replace the modules listed in the report.
3. Check your template overrides: UIkit classes (`uk-*`) are no longer loaded. See [Upgrading from Older Versions](../getting-started/upgrading-from-older-versions.md#template-overrides).
4. When everything works, uninstall TZ Portfolio+. Uninstalling it removes its tables, so only do it after you have checked the result.

:::tip[Joomla articles]
To copy articles from Joomla's own **Articles** component (with their categories and tags) into TZ Portfolio, use the **Joomla Content** migration add-on from the [Add-on Library](../add-ons/addon-library.md).
:::
