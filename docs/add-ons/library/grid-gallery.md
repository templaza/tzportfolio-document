---
sidebar_position: 20
---

# Grid Gallery (Media Type)

The **Grid Gallery** add-on is a media type that makes a gallery the main media of an article, shown as a grid, a masonry or a horizontal masonry with a lightbox. In listings, one image of the gallery is shown.

To add a gallery block *inside* the content of an article of any media type, use the [Gallery content add-on](./gallery.md) instead. The core [Image Gallery](../image-gallery.md) media type shows a gallery as a slider.

## Using it in an article

1. Set the article's **Media Type** to *Grid Gallery*.
2. Open the **Grid Gallery** tab and drag your images onto the upload area (*Drag & drop files here*), or click to choose files.
3. Save. TZ Portfolio creates all configured sizes for every image.

## Options

Open **Addons → Grid Gallery**.

### Upload and sizes

| Option | Default | Description |
| --- | --- | --- |
| **Image Maximum Size (in MB)** | 10 | Maximum upload size. 0 = no limit (the server limit still applies). |
| **Image File Types** | bmp, gif, jpg, jpeg, png | Allowed extensions. |
| **Lightbox Options** | zoom, slideShow, fullScreen, thumbs, close | The buttons of the lightbox toolbar. |
| **Image Size** | XSmall 100 … XLarge 900 | The resized copies to create, each with a **Title**, a **Width** and a **Prefix**. |

### Front-end Options

| Option | Default | Description |
| --- | --- | --- |
| **Show Feed Image** / **Feed Image Size** | Show | The image used in RSS feeds. |
| **Show Grid Image** / **Image Size** (listings) | Show | The image shown in listings. |
| **Show Grid Image** / **Image Size** (article view) | Show | The gallery on the article page. |
| **Grid Style** | Masonry | *Grid*, *Masonry* or *Horizontal Masonry*. |
| **Width of Grid** | 400 | Width of an item, for *Grid* and *Masonry*. |
| **Height of Grid** | 250 | Height of an item, for *Grid* and *Horizontal Masonry*. |
| **Image Title Position** | Under Image | *Under Image* or *On Overlay*. |
| **Show Related Image** / **Related Image Size** | Show | The image shown for this article in the related articles block. |

The listing options can be overridden per **Portfolio** or **Date** menu item, and all front-end options per category and per article. The TZ Portfolio module has its own **Image Size** option in its *Grid Gallery Options* tab.
