---
sidebar_position: 3
---

# Layout Builder

The **Layout Builder** arranges the parts of the article page with drag and drop. You find it in the **Layout** tab of each [Layout](./layouts.md). The builder is used when **Use Single Layout Builder** is *Yes* in the Layout options; otherwise the screen shows *Layout Builder is currently disabled!* and the style's own template is used.

![The Layout Builder of the default Layout](/img/styles-and-layouts/layout-builder.png)

## Rows and columns

The page is built from **rows**. Each row contains **columns** on a 12-unit grid, and each column shows one **block** of the article. The default Layout of the System style starts with these rows: *Media*, *Title* (Title + Icons), *Information* (Created Date, Vote, Author, Category, Hits, Published Date, Modified Date), *Extra Fields*, *Introtext*, *Fulltext*, *Tags*, *Author Info* and *Related Articles*.

The buttons **Large**, **Medium**, **Small** and **Extra small** next to the heading *Position & Responsive Configuration* switch the screen size you are editing, so column widths can differ per device.

Each row has a selector for its container — **None**, **Fixed Width** or **Full Width** — and these tools: **Move this row**, **Toggle this row**, **Row settings** (gear), **Add new row**, **Add new column** and **Delete row**. Each column has **Column settings** (gear), **Add new row** (a nested row inside the column), **Remove column** and **Move column**.


## Blocks

Each column's **Type** chooses what it shows:

| Block | Shows |
| --- | --- |
| **None** | Nothing (an empty spacer column). |
| **Title** | The article title. |
| **Media** | The article's media (image, gallery, video…) from its media type add-on. |
| **Introtext** / **Fulltext** | The text before / after the *Read More* break. |
| **Fields** | The custom fields with **Details View** enabled. |
| **Tags** | The article's tags. |
| **Category** / **Parent Category** | The main category and its parent. |
| **Author** | The author's name. |
| **About Author** | The author box from the [Profile add-on](../add-ons/user-profile.md). |
| **Created Date** / **Modified Date** / **Published Date** | Dates, formatted with the Layout's **Date Format**. |
| **Hits** | The number of views. |
| **Icons** | Print and email icons. |
| **Project Link** | The button built from the article's **Project Link** options. |
| **Related Article** | Related articles by category or tag. |
| *Add-on blocks* | Every enabled content add-on adds its own block, e.g. **Vote**. |

A block is only output when it has content and when its *Show …* option is enabled in the category or article [Article View Options](../administration/categories.md#options).

## Column settings

The **Column settings** box has two tabs, **Basic** and **Responsive**. Click **Apply** to keep your changes.

![Column settings](/img/styles-and-layouts/layout-column-settings.png)

| Setting | Description |
| --- | --- |
| **Type** | The block shown in this column. |
| **Width** | `span1` – `span12` (12 = full row width), set separately for **Large**, **Medium**, **Small** and **Extra small** screens under *Position & Responsive Configuration*. On the front-end the widths become UIkit width classes (`uk-width-…@l`, `@m`, `@s`). |
| **Custom Class** | Extra CSS classes for the column. |
| **Responsive** | **Visible Large / Medium / Small / Extra small** and **Hidden Large / Medium / Small / Extra small** — show or hide the column per screen size. |

## Row settings

![Row settings](/img/styles-and-layouts/layout-row-settings.png)

| Setting | Description |
| --- | --- |
| **Name** | A label to recognise the row in the builder. |
| **Background**, **Text**, **Link**, **Link hover** | Colors of the row (RGBA color pickers). |
| **Margin**, **Padding** | Spacing around and inside the row. |
| **Custom Class** | Extra CSS classes for the row. |
| **Responsive** | Show or hide the row per screen size. |

## Example: a classic case-study page

1. Row 1 – one column, `span12`, **Media**.
2. Row 2 – one column, `span12`, **Title**.
3. Row 3 – three columns, `span4` each: **Category**, **Created Date**, **Hits**.
4. Row 4 – two columns: `span8` **Fulltext**, `span4` **Fields** (with **Project Link** in a nested row below).
5. Row 5 – one column, `span12`, **Related Article**.

Save the Layout and open an article on the front-end to see the result. You can save this arrangement as a [preset](./presets.md) to reuse it.
