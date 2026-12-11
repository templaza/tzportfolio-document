---
sidebar_position: 2
---

# Articles

Articles are your portfolio items. Manage them in **Components → TZ Portfolio → Articles**.

## The Articles list

The list works like Joomla's own article manager: search, filter by status, category, **secondary category**, **media type**, **field group**, level, access, author and language, sort by any column (including **Priority**), and use the toolbar to create **New** articles or, under **Actions**, **Publish / Unpublish**, **Feature / Unfeature**, **Check-in** and **Trash** them. **Options** opens the [global configuration](./global-configuration.md). Drag the handle in the first column to change the ordering.

## Editing an article

The edit screen has three main tabs: **Details**, **Associations** (multilingual sites only) and **Permissions**.

### Details tab – left side

- **Title** and **Alias**.
- **Tags** – choose existing TZ Portfolio tags or type new ones.
- A row of sub-tabs:
  - **Content** – the article text. Use the editor's *Read More* button to split it into **Introtext** (used in listings) and **Fulltext**.
  - **Media type tab** (e.g. **Image**) – appears for each enabled media type add-on. Only the media type selected in **Media Type** is shown on the front-end.
  - **Fields** – the custom fields of the selected **Group Field** (and the fields assigned to the article's categories).
  - **Add-on tabs** – content add-ons can add their own tabs, e.g. an accordion editor or a form.

### Details tab – right side

| Field | Description |
| --- | --- |
| **Status** | Published, Unpublished, Archived or Trashed. |
| **Main Category** | The primary category, used for the URL and breadcrumbs. Required. |
| **Secondary Category(ies)** | Extra categories. The article also appears in their listings and filters (if **Filter Secondary Category** is enabled). |
| **Group Field** | The Field Group whose fields you fill in for this article. Leave empty to use the group assigned to the category. |
| **Media Type** | The media add-on used for this article, or *No Media*. |
| **Style** | A Layout to use for this article instead of the one assigned by menu/category or the default. |
| **Featured** | Show the article in Featured Articles. |
| **Priority** | A number used when a listing is ordered by **Priority Order** or **Priority Reverse Order** (see **Article Order** in the options). |
| **Access** and **Language** | Standard Joomla access level and content language. |

Below the main fields you find the standard publishing data (**Created**, **Created by**, **Created by Alias**, **Start / Finish Publishing**, **Modified**, **Revision**, **Hits**) and the metadata (**Meta Description**, **Keywords**, **Robots**, **Author**, **Content Rights**, **External Reference**, **Browser Page Title**).

### Options

- **Project Link Information** – **Project Link** and **Project Link Title**, shown as a button on the article page when the *Project Link* block is placed in the Layout.
- **Links A, B, C** – up to three extra URLs with link text and target window.
- **Article View Options** – override the category's display settings for this article only, including **Related Article** settings (**Related Article By** category or tag, **Limit Related**, **Related Heading**, **Related Order**).

## Approving front-end submissions

When users submit articles from the front-end ([Create Article](../menu-items/my-articles-and-create-article.md)), their items wait for approval if they do not have the **Approve Article** permission. Reviewers can **Approve** or **Reject** them (with a reason that is sent back to the author) from the Articles list.
