---
sidebar_position: 2
---

# Attachment (Content)

The **Attachment** add-on attaches downloadable files to articles: PDFs, office documents, images, archives and more. The article page lists the files with their type, size and number of downloads. Files are only sent to visitors who may read the article.

## Adding attachments

Attachments are managed in the add-on's **Data Manager**:

1. Go to **TZ Portfolio → Addons** and click **Data Manager** on the *Attachment* row.
2. Click **New** and fill in:
   - **Title** and **Title Attribute** (the text shown when a visitor points at the link),
   - **Article** – the article that shows this attachment,
   - **File** – the file to upload. For a saved attachment, a new file replaces the current one,
   - **Status**.
3. Save.
4. Add the **Attachment** element to your Layout in the [Layout Builder](../../styles-and-layouts/layout-builder.md).

## Options

Open **Addons → Attachment**.

| Option | Default | Description |
| --- | --- | --- |
| **Path** | empty | The folder for the attachments, relative to the site. Leave it empty to use `media/tz_portfolio/attachment`, which the add-on closes to direct access. |
| **File Size** | 10 | Maximum upload size in MB. 0 = no limit (the server limit still applies). |
| **File Types** | bmp, csv, doc, docx, gif, ico, jpg, jpeg, odg, odp, ods, odt, pdf, png, ppt, pptx, txt, webp, xcf, xls, xlsx, zip | Allowed extensions, comma separated. Files that a server or a browser could run (php, html, js, svg, exe…) are never accepted. |
| **Show Hit** | Show | Show the number of downloads. |
| **Show Icon** | Show | Show the icon of the file type. |
| **Attachment Order** | Most recent first | Order of the attachments: by date, title, number of downloads or ordering. |
| **Permissions** | | Who can manage attachments in the Data Manager. |

The **TZ Portfolio** module has its own **Show Attachments**, **Show Hit** and **Show Icon** options in its *Attachment* tab.
