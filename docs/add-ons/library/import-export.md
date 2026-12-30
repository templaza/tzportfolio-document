---
sidebar_position: 26
---

# Import / Export (Migration)

The **Import / Export** add-on writes your portfolio to a CSV file and reads it back, on the same site or on another one. It also brings in the items of **SP Simple Portfolio**.

Go to **TZ Portfolio → Addons** and click **Data Manager** on the *Import / Export* row.

:::warning
Make a backup of your site before an import that updates articles. An import cannot be undone.
:::

## Export CSV

![Export CSV in the Data Manager](/img/add-ons/import-export.png)

1. Choose a category and a status, or leave both as they are to export all articles.
2. Under **Images**, choose *Paths on this site* to edit the file and import it here again, or *Full addresses* to move the articles to another site. With full addresses, the other site can download the images while it imports the file.
3. Click **Download CSV**.

## Import CSV

1. Export some articles first to get a file to start from. Edit it in Excel, LibreOffice or Google Sheets and save it as CSV.
2. Choose the **CSV File**. It can be in UTF-8 or saved by Excel, and the separator can be a comma, a semicolon or a tab.
3. Set the options:

   | Option | Default | Description |
   | --- | --- | --- |
   | **Articles That Exist** | Leave as they are | *Leave as they are*, *Update* or *Create again as new articles*. |
   | **Find Them by** | Alias, or title without an alias | How the import finds an article that exists. Use *ID* only for a file that was exported from this site. |
   | **Category for Rows without One** | first category | |
   | **Status for Rows without One** | Unpublished | *Unpublished* or *Published*. |

4. Click **Start import** and keep the page open. The import runs in small steps and shows what happened to each row.

Categories and tags that do not exist are created. Extra fields and field groups have to exist on the site before the import. On the free version, the limit of 50 articles applies to imports too.

## The columns

The first row has the names of the columns. Only `title` is needed. When you update articles, a column that is not in the file does not change anything.

| Column | Value |
| --- | --- |
| `id` | Only used with **Find Them by** *ID*. |
| `title`, `alias` | |
| `category`, `secondary_categories` | `Architecture > Hotels` for a category below another one. |
| `tags` | `Wood \| Light` |
| `state` | `published`, `unpublished`, `archived` or `trashed` |
| `featured`, `access`, `language`, `author` | |
| `created`, `publish_up`, `publish_down` | `2026-03-14 09:00:00`, in the time zone of the site |
| `introtext`, `fulltext` | Text or HTML |
| `type` | The media type of the article, such as `image` |
| `image`, `image_caption` | `images/hotel.jpg` or `https://example.com/hotel.jpg` |
| `gallery` | `images/a.jpg \| images/b.jpg` |
| `video` | An address of YouTube or Vimeo |
| `metadesc`, `metakey` | |
| `field_group` | The field group of the article |
| `field:Name of the field` | One column for each extra field, see below |

Several values in one cell are separated by `|`. Some field types have more than one part, in this order:

| Field type | Example |
| --- | --- |
| Location | `Rua das Flores 12, Porto \| 41.14961 \| -8.61099` |
| URL | `https://example.com \| Project site` |
| Image | `images/logo.png \| Logo of the client` |
| File | `images/brochure.pdf \| Brochure` |

## SP Simple Portfolio

If the tables of SP Simple Portfolio are on the site, the Data Manager shows how many items can be imported.

1. Optional: choose an extra field of the type *Text* or *URL* under **Put Client into** and **Put Project URL into**. The article shows it when its field group has this field.
2. Click **Start import**.

It copies the title, text, category, tags, image, video, dates, author and access of every item. The items of SP Simple Portfolio stay as they are, and each item is imported only once, so you can run the import again later.

For other sources, see [Joomla Content](./joomla-content.md) for Joomla's own articles and [Migrate from TZ Portfolio+](../../getting-started/migrating-from-tz-portfolio-plus.md).
