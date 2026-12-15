---
sidebar_position: 10
---

# Gallery (Content)

The **Gallery** add-on adds a gallery wall inside the article content, in addition to the article's media. The images are shown as a grid, a masonry, a horizontal masonry or a carousel, and open in a lightbox.

It is a *content* add-on: an article can have any media type and still show a gallery block. To make a gallery the main media of an article, use the [Image Gallery](../image-gallery.md) or [Grid Gallery](./grid-gallery.md) media type instead.

## Using it in an article

1. Add the **Gallery** element to your Layout in the [Layout Builder](../../styles-and-layouts/layout-builder.md).
2. Edit an article and open the **Gallery** tab.
3. Optionally give the block a **Title** and style it, and add a **Custom Class**.
4. Upload your images in the **Gallery Manager**.
5. Save. TZ Portfolio creates all configured sizes for every image.

## Options

Open **Addons → Gallery**.

### Upload and sizes

| Option | Default | Description |
| --- | --- | --- |
| **Image Maximum Size (in MB)** | 10 | Maximum upload size. 0 = no limit (the server limit still applies). |
| **Image File Types** | bmp, gif, jpg, jpeg, png, webp | Allowed extensions. |
| **Lightbox Options** | zoom, slideShow, fullScreen, thumbs, close | The buttons of the lightbox toolbar. |
| **Image Size** | XSmall 100 … XLarge 900 | The resized copies to create, each with a **Title**, a **Width** and a **Prefix**. |

### Front-end Options

| Option | Default | Description |
| --- | --- | --- |
| **Show Grid Image** | Show | Show the gallery on the article page. |
| **Image Size** | | The size used in the gallery. |
| **Gallery Type** | Masonry | *Grid*, *Masonry*, *Horizontal Masonry* or *Carousel*. |
| **Width of Grid** | 400 | Width of an item, for *Grid* and *Masonry*. |
| **Height of Grid** | 250 | Height of an item, for *Grid* and *Horizontal Masonry*. |
| **Image Title Position** | Under Image | *Under Image* or *On Overlay*. |
| **Columns to show** / **Carousel Height** / **Gutter** | 3 / 600 / Collapse | For the *Carousel* type. |
| **Autoplay** / **Navigation** / **Dot Navigation** | Yes | For the *Carousel* type. |
| **Center Mode** / **Center Padding** | No / 18% | Center the current slide and show part of the next ones. |

**Show Grid Image**, **Image Size**, **Gallery Type**, **Width of Grid**, **Height of Grid** and **Image Title Position** can be overridden per category and per article.
