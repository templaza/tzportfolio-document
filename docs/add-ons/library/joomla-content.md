---
sidebar_position: 25
---

# Joomla Content (Migration)

The **Joomla Content** add-on copies the articles of Joomla's own **Articles** component (`com_content`), with their categories and tags, into TZ Portfolio. The Joomla articles are not changed, and an article that was migrated is not migrated again.

To copy the content of TZ Portfolio+, use [Migrate from TZ Portfolio+](../../getting-started/migrating-from-tz-portfolio-plus.md) instead.

## Migrating Joomla articles

1. Make a backup of your site.
2. Go to **TZ Portfolio → Addons** and click **Data Manager** on the *Migration - Joomla Content* row. Open **Migrate**.
3. Under **Before You Migrate**, choose what to copy and where it goes:
   - **Joomla Category** – only the articles of this category (its subcategories are not included), or *All categories*,
   - **Author** – only the articles of this author, or *All authors*,
   - **Joomla Status** – only the articles with this status. An archived article becomes an unpublished article in TZ Portfolio,
   - **TZ Portfolio Category** – put all migrated articles in one TZ Portfolio category, or *Keep the Joomla categories*: a TZ Portfolio category with the same title or alias is used, otherwise a new one is created.
4. The screen shows how many Joomla articles are not migrated yet. Click **Migrate Now**.
5. The migration runs in small steps. Keep the page open until **Progress** says *Finished.* Articles that could not be migrated are listed with the reason.

## History

**History** lists what was migrated: each Joomla article, category and tag with its new item in TZ Portfolio. Filter the list by **Type**.

A Joomla item in the history is not migrated again. To migrate items a second time, select them and click **Purge Checked History**, or click **Purge All History**. The items already copied stay in TZ Portfolio.

## Permissions

Open **Addons → Joomla Content** to set which user groups may run the migration.
