---
sidebar_position: 4
---

# Categories

TZ Portfolio has its own category tree, separate from Joomla's article categories. Manage it in **Components → TZ Portfolio → Categories**.

## Category list

![The Categories list](/img/administration/categories-list.png)

Create, edit, change the status of, check-in, trash and **Batch** process categories just like in Joomla. **Rebuild** repairs the category tree if it gets out of order, and you can drag categories to reorder them inside the same parent.

## Editing a category

The edit screen has the tabs **Details**, **Metadata** and **Permissions**, and collapsible panels on the right: **Publishing**, **Article View Options In Category Listings**, **Article View Options** and the options added by add-ons (for example **Image Addon Options**).

![Editing a category](/img/administration/category-edit.png)

### Details

| Field | Description |
| --- | --- |
| **Title**, **Alias** | Name and URL segment. |
| **Description** | Shown on top of the Portfolio view when the category options allow it. |
| **Parent** | Builds the category tree. |
| **Status**, **Access**, **Language**, **Note** | Standard Joomla fields. |
| **Group Field** | The default [Field Group](../custom-fields/field-groups.md) for articles of this category. |
| **Image** / **Image URL** | A category image chosen from the Media Manager, or an external URL. |
| **Style** | The [Layout](../styles-and-layouts/layouts.md) used for the article pages of this category (when the article itself has none), or *Use Default*. |

### Options

- **Inherit parameter options from category** – choose another category to take all options from it. The form then shows *Inherits parameters from …* and you don't need to set the options again.
- **Article View Options In Category Listings** – what appears for each article in listings: **Show Title**, **Linked Titles**, **Show Intro Text**, **Show Category** / **Link Category**, **Show Parent Category** / **Link Parent Category**, **Show Author** / **Link Author**, **Show Create / Modify / Publish Date**, **Show Read More**, **Show Hits**, **Show Tags** / **Link Tag**, **Show Icons**, **Show Print**, **Show Email** and **Show Field's Image**.
- **Article View Options** – the same switches for the Single Article view, plus **Show Unauthorised Links** and:
  - **About Author Options** – **Show About Author** and the author's **Gender**, **Email**, **Url** and **Description** (data from the [Profile add-on](../add-ons/user-profile.md)).
  - **Related Article** – **Related Article By** (*Category* or *Tag*), **Limit Related** (default 5), **Related Heading** and **Related Order**.

:::note[Show Unauthorised Links]
When **Show Unauthorised Links** is **Yes**, visitors without access to an article see only its intro text, and guests get a link to log in. In TZ Portfolio 5.1.1 and older they saw the full article, so update to 5.1.2 (see [Security](../miscellaneous/security-update-december-2026.md)). The option is **No** by default. An article can inherit it from its category.
:::

:::tip[Where display options live]
TZ Portfolio stores article display options on **categories** (and lets each article override them), so one site can have categories that look completely different. Use **Inherit parameter options from category** to keep many categories in sync.
:::

### Publishing, Metadata and Permissions

Created / modified data, **Meta Description**, **Meta Keywords**, **Author**, **Robots** and the category permissions. Permissions defined here apply to the articles of the category (see [ACL](./acl.md)).
