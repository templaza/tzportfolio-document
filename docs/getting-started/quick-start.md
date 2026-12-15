---
sidebar_position: 4
---

# Build Your First Portfolio

This tutorial takes about 15 minutes. You will create categories, a custom field, a few portfolio items with images, and a menu item that shows them as a filterable grid.

## Step 1 – Create categories

1. Go to **Components → TZ Portfolio → Categories** and click **New**.
2. Enter a **Title**, e.g. *Web Design*. Leave **Parent** as *No Parent*.
3. Click **Save & New** and create two more categories, e.g. *Branding* and *Photography*.

## Step 2 – Create a field group and a field (optional)

1. Go to **Field Groups → New**, enter *Project Details* and **Save & Close**.
2. Go to **Fields → New**:
   - **Title**: *Client*
   - **Type**: *Text*
   - **Fields Group**: *Project Details*
   - **Details View**: *Yes* (show it on the article page)
3. Click **Save & Close**.

See [Custom Fields](../custom-fields/fields.md) for all options.

## Step 3 – Create portfolio items

1. Go to **Articles → New**.
2. In the **Details** tab enter a **Title** and some text in the **Content** sub-tab.
3. In the right column choose:
   - **Main Category**: *Web Design*
   - **Secondary Category(ies)**: optional, e.g. *Branding*
   - **Group Field**: *Project Details*
   - **Media Type**: *Image*
   **Media Type** is required: choose *No Media* for items without media.
4. Open the **Image** sub-tab and upload an image (or choose one from the Media Manager). Add a **Caption** if you like.
5. Click **Save**. The **Fields** sub-tab lists the fields of the article's Field Group after the article has been saved once; open it, expand **Project Details** and fill in *Client*.
6. Add some **Tags**, then **Save & New**. Create 5–10 items across your categories so the filter has something to show.

## Step 4 – Create a Portfolio menu item

1. Go to **Menus → Main Menu → Add New Menu Item**.
2. **Menu Item Type** → **TZ Portfolio** → **Portfolio**.
3. In **Choose a Category** select your three categories (leave empty to show all).
4. **TZ Portfolio Layout**: keep *Use Default*.
5. In the **Basic Options** tab, set **Show Filter** to *Show* and **Filter Type** to *Categories*.
6. Click **Save & Close** and open the menu item on your site.

You now have a responsive, masonry portfolio grid with category filters and an Ajax **Load more** button. Clicking an item opens the **Single Article** view.

![The Portfolio view with category filters (Cassiopeia template)](/img/getting-started/fe-portfolio.png)

![The Single Article view of the same item](/img/getting-started/fe-article.png)

## Step 5 – Arrange the article page

1. Go to **TZ Portfolio → Layouts** and open the default Layout (★).
2. In the **Layout** tab, drag rows, columns and elements to arrange the article page. The default Layout already contains rows for the media, the title, the article info, the extra fields, the text, the tags, the author and the related articles. Try this: select the row with **Fulltext**, apply the **2/3 + 1/3** preset with **Columns on**, and drag the **Fields** element into the new right column.
3. Click **Save** and reload the article on the front-end.

See the [Layout Builder](../styles-and-layouts/layout-builder.md) for details.

## Where to go next

- Tune the listing in [Global Configuration](../administration/global-configuration.md).
- Add more media types or content blocks with [Add-ons](../add-ons/addons-overview.md).
- Install a different design from the [Style Library](../styles-and-layouts/style-library.md).
- Show portfolio items on the home page with the [TZ Portfolio module](../modules/tz-portfolio.md).
