---
sidebar_position: 10
---

# Smart Search – TZ Portfolio

Since TZ Portfolio 5.1.0 the package installs the plugin **Smart Search - TZ Portfolio** (group *Finder*). It adds your portfolio items to Joomla's **Smart Search**, with filters for category, tag, author, language and extra fields. It works with Joomla 5 and 6.

:::note
This is a Joomla plugin, not a TZ Portfolio add-on. For the search inside TZ Portfolio itself, see [Search](../menu-items/search.md) and **Options → Search**. The [JSearch](./library/jsearch.md) add-on is for the old Joomla Search component.
:::

## Enable it and build the index

1. Go to **System → Manage → Plugins** and make sure **Smart Search - TZ Portfolio** is enabled. The plugin **Content - Smart Search** must be enabled too.
2. Go to **Components → Smart Search → Index** and run the indexer. Run it once after you update to 5.1.0 so that existing projects are added, and again after you enable the plugin or change its options.
3. Show the results with a Smart Search menu item or module of Joomla.

New and changed articles are indexed when you save them. The articles of a category are updated when the category is saved or published/unpublished.

## Options

Open the plugin in **System → Manage → Plugins**.

| Option | Default | Description |
| --- | --- | --- |
| **Index Extra Fields** | Yes | Find articles by the values of their extra fields. Only fields with the access level Public, or with the access level of the article, are indexed. |
| **Search Archived Articles** | Yes | Include archived articles. Run the indexer again after you change this option. |
| **Search Filters** | All | What visitors can filter the results by: **Type**, **Category**, **Tag**, **Extra Fields**, **Author**, **Language**. *Extra Fields* adds a filter for each field that has options and has **Advanced Search** enabled. |

## Protected text

The text of articles protected by the [Password](./library/password.md) add-on is not indexed.
