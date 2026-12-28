---
sidebar_position: 6
---

# Search

The **Search** menu item shows a search form and the results. Unlike Joomla's Smart Search it can search inside **custom fields**: every field with **Advanced Search** enabled becomes an input in the form, using the field type's **Search Type** (dropdown, multiple select, checkboxes…).

## Settings

| Option | Description |
| --- | --- |
| **TZ Portfolio Layout** | The [Layout](../styles-and-layouts/layouts.md) to use. |
| **Article Limit** | Results per page. |
| **Article Listing Columns** | Number of result columns. |
| **Parent Cat. ID** | Limit the category selector to children of this category. |
| **Show Parent Root** | Include the parent category itself in the selector. |
| **Include Subcategories** | Search in subcategories of the selected category too. |
| **Group Field** | Only show search inputs of fields from this Field Group. |
| **Show Group Field Title** | Show the group title above its fields. |
| **Search keywords in** | Where a keyword is looked for: **Title**, **Article text**, **Extra fields**, **Category**, **Tags**. Leave empty to use the global setting. |
| **Match keywords** | **All words**, **Any word** or **Exact phrase**. Leave on *Use Global* to use the global setting. |
| **Enable Lazyload** | Lazy-load images in results. |
| **Ordering** | **Category Order**, **Article Order**, **Date for Ordering**, **Field Group Order**. |

What each result shows is set in **Options → Search**.

## How a keyword is matched

Since TZ Portfolio 5.1.0 a keyword is looked for in the title, the article text, extra fields, categories and tags (or in the places you choose with **Search keywords in**).

- With **All words**, every word must be found, in any order and in different places. With **Any word**, one word is enough. With **Exact phrase**, the whole keyword is searched as one phrase.
- Words in double quotes, for example `"web design"`, always stay one phrase.
- Only the first 10 words of a keyword are used.
- Extra fields are searched only when the visitor may see them.
- The search form also works on a page that has no menu item.

If you use Joomla's own search instead, see [Smart Search – TZ Portfolio](../add-ons/smart-search-plugin.md).

In TZ Portfolio+ 2.7.7, the search page also works when no media types are selected in the options.

## Search from any page

Place the [TZ Portfolio Filter module](../modules/tz-portfolio-filter.md) in a sidebar or header and point its **Set ItemID** to the Search menu item to send visitors to the results page.
