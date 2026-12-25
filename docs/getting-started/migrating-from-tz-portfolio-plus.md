---
sidebar_position: 6
---

# Migrating from TZ Portfolio+

TZ Portfolio 5 and TZ Portfolio+ are two separate Joomla components. They have their own database tables (`#__tz_portfolio_*` and `#__tz_portfolio_plus_*`), their own options and their own menu item types, so you can install TZ Portfolio 5 next to TZ Portfolio+.

The **Migrate from TZ Portfolio+** screen copies your TZ Portfolio+ data to TZ Portfolio. It does not change TZ Portfolio+ or its tables, so your site keeps working while you switch your menu items and modules over. TZ Portfolio+ and its data stay until you uninstall it.

:::info[TZ Portfolio+ is in maintenance mode]
TZ Portfolio+ gets security fixes only. [TZ Portfolio+ 2.7.6](../miscellaneous/security-update-december-2026.md) is a security-only release, and new features go to TZ Portfolio 5. Until you have migrated, keep TZ Portfolio+ on 2.7.6 or newer and follow [Updating TZ Portfolio+](./installation.md#updating-tz-portfolio).
:::

## Before you start

1. **Back up** the full site (files and database), for example with Akeeba Backup.
2. Work on a **staging copy** of the site first, then repeat the steps on the live site.
3. Make sure the site meets the [Technical Requirements](./technical-requirements.md). TZ Portfolio 5 runs on **Joomla 5 and 6** with **PHP 8.1+**, on a **MySQL or MariaDB** database.
4. Make a list of the add-ons and styles you use in TZ Portfolio+. Check the [Add-on Library](../add-ons/addon-library.md) and the [Style Library](../styles-and-layouts/style-library.md) for their TZ Portfolio 5 versions.

:::info[What the Migrate screen needs]
The Migrate screen reads the TZ Portfolio+ tables in the database. TZ Portfolio+ itself does not have to run on your Joomla version, but do not uninstall it before you migrate: uninstalling it deletes its tables.
:::

## Step 1. Install TZ Portfolio 5

1. Update Joomla to version 5 or 6.
2. Install TZ Portfolio 5 as described in [Installation](./installation.md). Leave TZ Portfolio+ installed.
3. In the setup wizard, do **not** install the sample data. The sample data fills TZ Portfolio, and the Migrate screen would then ask you to replace it.

## Step 2. Copy the data

1. Go to **Components → TZ Portfolio → Dashboard**. When the site has TZ Portfolio+ data and TZ Portfolio is still empty, the dashboard shows *TZ Portfolio+ data was found on this site.* Click **Migrate from TZ Portfolio+**.

   While the TZ Portfolio+ tables exist, the dashboard toolbar also has a **Migrate from TZ Portfolio+** button, for example to migrate again later. You can also open the screen directly at `administrator/index.php?option=com_tz_portfolio&view=migrate`.

2. Check the summary table. For each type of data (**Categories**, **Articles**, **Fields**, **Field Groups**, **Tags**, **Layouts**, **Add-on data**) it shows the number of rows **In TZ Portfolio+** and **In TZ Portfolio**.
3. Click **Migrate now** and confirm.
4. Read the **Result of the migration** report at the top of the screen. It lists the rows copied per table and anything you need to fix. See [Reading the report](#reading-the-report).

{/* TODO: screenshot of the Migrate from TZ Portfolio+ screen with the summary table and the report */}

You need the **Configure ACL & Options** permission on TZ Portfolio to open the Migrate screen. Super Users have it.

:::warning[TZ Portfolio already has data]
If TZ Portfolio already has articles, categories, fields, tags, layouts or add-on data, the screen shows a warning and the **Replace the TZ Portfolio data** checkbox. Tick it to migrate. Migrating then **replaces** all TZ Portfolio categories, articles, extra fields, field groups, tags, layouts and add-on data with the TZ Portfolio+ data. Anything you created in TZ Portfolio before is lost.
:::

## Step 3. Update the menu items

TZ Portfolio+ menu items still open TZ Portfolio+. Below the summary, **Menu items to update** lists every site menu item that does so, with its menu and its view.

### Switch them all at once

After you have copied the data, the list has a **Switch the menu items to TZ Portfolio** button:

1. Click **Switch the menu items to TZ Portfolio** and confirm.
2. Read the report. It says how many menu items now open TZ Portfolio.

Each menu item keeps its ID, title, alias and options and opens the same view of TZ Portfolio, so links that use its `Itemid` and your home page keep working. A menu item whose view TZ Portfolio does not have is left unchanged and named in the report: edit it as described below. To go back to TZ Portfolio+, edit the menu items by hand.

### Or update them one by one

For each menu item:

1. Open the menu item in **Menus**.
2. Next to **Menu Item Type**, click **Select** and choose the matching type under **TZ Portfolio**:

   | View in the list | Menu Item Type in TZ Portfolio |
   | --- | --- |
   | `portfolio` | **Portfolio** |
   | `article` | **Single Article** |
   | `categories` | **List All Categories** |
   | `date` | **Date Articles** |
   | `search` | **Search** |
   | `myarticles` | **My Articles** |
   | `form` | **Create Article** |

3. Fill in the required fields again, for example the article of a **Single Article** menu item or the categories of a **Portfolio** menu item. The migration keeps the IDs, so you choose the same article or categories as before.
4. Check the options of the menu item, then click **Save & Close**.

The alias of the menu item does not change, so the URL of the page usually stays the same. If a view has no matching type, choose the closest one or unpublish the menu item.

See [Menu Items](../menu-items/overview.md) for the options of each type.

## Step 4. Replace the modules

Modules of TZ Portfolio+ keep reading the TZ Portfolio+ tables. **Modules to replace** lists them with their position. For each one:

1. Go to **Content → Site Modules → New** and choose the matching TZ Portfolio module:

   | TZ Portfolio+ module | TZ Portfolio module |
   | --- | --- |
   | `mod_tz_portfolio_plus_portfolio` | [TZ Portfolio (Articles Module)](../modules/tz-portfolio.md) |
   | `mod_tz_portfolio_plus_categories` | [TZ Portfolio Categories](../modules/tz-portfolio-categories.md) |
   | `mod_tz_portfolio_plus_filter` | [TZ Portfolio Filter](../modules/tz-portfolio-filter.md) |
   | `mod_tz_portfolio_plus_tags` | [TZ Portfolio Tags](../modules/tz-portfolio-tags.md) |
   | `mod_tz_portfolio_plus_articles_archive` | [TZ Portfolio Archived Articles](../modules/tz-portfolio-articles-archive.md) |
   | `mod_tz_portfolio_plus_articles` | [TZ Portfolio - Articles](../modules/tz-portfolio-articles.md) for the *default* (list) layout, or [TZ Portfolio (Articles Module)](../modules/tz-portfolio.md) for the *portfolio* layout |
   | `mod_tz_portfolio_plus_carousel` | [TZ Portfolio - Carousel](../modules/tz-portfolio-carousel.md) |
   | `mod_tz_flex_grid` | [TZ Portfolio - Flex Grid](../modules/tz-portfolio-flex-grid.md) |
   | `mod_tz_infinite_carousel` | [TZ Portfolio - Infinite Carousel](../modules/tz-portfolio-infinite-carousel.md) |
   | `mod_tz_portfolio_plus_single_article` | [TZ Portfolio - Single Article](../modules/tz-portfolio-single-article.md) |

   The **Replace with** column of **Modules to replace** names this module for you. A module marked *not installed* is missing from your site: install or reinstall TZ Portfolio to add it.

2. Give it the same title, position, options, access level, language and menu assignment as the old module, and save it.

   Some options of the old modules are gone: the animation and lazy-load options of the carousel (the new carousel does not use Owl Carousel), and the **Show …** options of the single article module (what it shows now comes from the [Layout Builder](../styles-and-layouts/layout-builder.md)).
3. Unpublish the TZ Portfolio+ module.

## Step 5. Check overrides and language overrides

The Migrate screen does not change files. Check these yourself:

- **Template overrides.** Overrides for TZ Portfolio+ live in `templates/<your-template>/html/com_tz_portfolio_plus/` and `html/mod_tz_portfolio_plus_*/`. TZ Portfolio reads `html/com_tz_portfolio/` and `html/mod_tz_portfolio*/`. Don't just copy the old files over: start from the TZ Portfolio originals and add your changes again. The markup changed: TZ Portfolio 5 uses its own `tp-*` classes instead of UIkit (`uk-*`) and the old Bootstrap grid. See [Overriding Layouts](../developer-guide/overriding-layouts.md).
- **Language overrides.** In **System → Language Overrides**, keys that start with `COM_TZ_PORTFOLIO_PLUS_` only change TZ Portfolio+. Create the same override for the matching `COM_TZ_PORTFOLIO_` key.
- **Links in your content.** In the copied TZ Portfolio articles and categories, links such as `index.php?option=com_tz_portfolio_plus&view=article&id=…` are changed to `option=com_tz_portfolio` for you. Links in Joomla articles, Custom modules and other extensions are not: they still open TZ Portfolio+, so change them to `option=com_tz_portfolio` yourself.

## Step 6. Uninstall TZ Portfolio+

When every page works with TZ Portfolio, uninstall TZ Portfolio+ and its modules, add-ons and plugin in **System → Manage → Extensions**. Uninstalling TZ Portfolio+ deletes its tables. TZ Portfolio keeps its own copy of the data.

TZ Portfolio uses its own copy of the images (see below). After you uninstall TZ Portfolio+, you can delete `images/tz_portfolio_plus` and `media/tz_portfolio_plus` to free disk space, if no other content links to them.

## What the Migrate screen copies

| Data | What happens |
| --- | --- |
| Categories, articles, featured articles, votes, rejection reasons, field groups, fields and field values, tags | Copied with the same IDs. |
| Layouts | Copied with the same IDs, so articles and categories keep their Layout. A Layout whose style is not installed in TZ Portfolio (for example *Elegant*) now uses the **System** style. Exactly one Layout stays the default. |
| Add-ons | For each add-on installed in both components, its options and its enabled state are copied, and its data is moved to the TZ Portfolio add-on. The data of an add-on that TZ Portfolio does not have is not copied. |
| Permissions | The permissions of TZ Portfolio+ and of its items (categories, articles, fields, tags, add-ons…) are copied. |
| Options | The TZ Portfolio+ **Options** are copied to TZ Portfolio. Options that TZ Portfolio no longer has are left out. A masonry portfolio sets **Enable masonry** to *Yes* with **Masonry Layout** *Pack*. |
| Images | `images/tz_portfolio_plus` is copied to `images/tz_portfolio`, the folder TZ Portfolio uses for all its images, and `media/tz_portfolio_plus/article/cache` to `media/com_tz_portfolio/article/cache`. The image paths in the copied articles, categories, fields and add-on data point to the new folders. |

The screen does **not** copy menu items (use the switch button in [Step 3](#step-3-update-the-menu-items) instead), modules, template overrides, language overrides, or the add-on and style packages themselves.

## Migrating again

You can run the migration as many times as you need, for example after you install an add-on that was missing. Tick **Replace the TZ Portfolio data** and click **Migrate now**. Each run copies everything again from TZ Portfolio+, so nothing is duplicated, but changes you made in TZ Portfolio since the last run are lost.

The tables are copied in one step: if an error stops the copy, none of the TZ Portfolio tables change.

## Reading the report

| Message | What to do |
| --- | --- |
| *\<table\>: N rows copied.* | Compare the numbers with the summary table. |
| *The add-on "…" (…) is not installed in TZ Portfolio, so its data was not copied.* | Install the TZ Portfolio 5 version of the add-on, then migrate again with **Replace the TZ Portfolio data** ticked. |
| *The extra field "…" uses the type "…", which is not installed in TZ Portfolio.* | Install the extra field add-on of that type, or change the type of the field in **TZ Portfolio → Fields**. |
| *N layouts used a style that TZ Portfolio does not have. They now use the System style.* | Open the Layouts in **TZ Portfolio → Layouts** and check their options and Layout Builder rows. |
| *Permissions: N created, N updated.* | Nothing to do. |
| *The permissions were not copied. Error: …* | The copied items use the permissions of their category and of TZ Portfolio. Fix the error, then migrate again. |
| *The TZ Portfolio+ options were copied.* | Check **Options** in TZ Portfolio. |
| *The folder … was copied to ….* | Nothing to do. |
| *The folder … could not be copied to …* | Check that the web server can write to `images` and `media`, then migrate again, or copy the folder yourself. |

## Troubleshooting

**The dashboard does not show the migration notice.** The notice only appears when TZ Portfolio is still empty and you have the **Configure ACL & Options** permission. Use the **Migrate from TZ Portfolio+** button in the dashboard toolbar, or open the screen with the URL above.

**"No TZ Portfolio+ data was found on this site."** The tables `#__tz_portfolio_plus_content` and `#__tz_portfolio_plus_categories` are missing, for example because TZ Portfolio+ was already uninstalled. Restore them from a backup, then migrate.

**"TZ Portfolio already has data."** Tick **Replace the TZ Portfolio data** to replace it.

**The page times out on a large site.** The migration runs in one request. Ask your host to raise the request time limit, then migrate again with **Replace the TZ Portfolio data** ticked.
