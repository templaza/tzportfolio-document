---
sidebar_position: 2
---

# Image (Media Type)

The **Image** add-on is the main core media type. It lets you attach an image to each article, creates resized copies automatically, shows them in listings and on the article page (with an optional lightbox), and can stamp a watermark.

## Using it in an article

1. Set the article's **Media Type** to *Image*.
2. Open the **Image** tab:
   - **Image** – upload a file or choose one from the Media Manager.
   - **Image Detail** – optional, a different image for the article page (e.g. a large version or a different crop). If empty, **Image** is used everywhere.
   - **Caption** – shown in the lightbox and under the image.
   - To replace an image, upload a new one; tick *Check this box to delete current image* to remove it.
3. Save. TZ Portfolio creates all configured sizes.

## Options

Open **Addons → Image** to set the global options.

### Upload and sizes

| Option | Default | Description |
| --- | --- | --- |
| **Image Maximum Size (in MB)** | 10 | Maximum upload size. 0 = no limit (the server limit still applies). |
| **Image File Types** | bmp, gif, jpg, jpeg, png | Allowed extensions. |
| **Image Legal MIME Types** | image/jpeg, image/gif, image/png, image/bmp | Allowed MIME types. |
| **Image Size** | XSmall 100, Small 200, Medium 400, Large 600, XLarge 900 | The resized copies to create. Each size has a **Title**, a **Width** in pixels and a **Prefix** (`xs`, `s`, `m`, `l`, `xl`). Edit a row, or fill in Title / Width / Prefix and click **Update**; **Reset** restores the defaults. |

Images are stored in `images/tz_portfolio/`. Each size is saved with its prefix as a suffix — for example `my-project-12_m.jpg` for *Medium* and `my-project-12_o.jpg` for the original.

![Image add-on options](/img/add-ons/addon-image.png)

:::warning
Sizes are created when an image is saved. After changing **Image Size**, re-save existing articles (or use a batch tool) so the new sizes exist for old images.
:::

### Watermark

| Option | Description |
| --- | --- |
| **Watermark** | Enable watermarking. |
| **Allow Image Original** / **Allow Image Detail** | Also watermark the original image / the detail image. |
| **Source Type** | *Text* or *Image*. |
| **Text**, **Font Path**, **Font Size**, **Color**, **Background Color** | Text watermark settings (a TrueType font file is required). |
| **Image** | The watermark image (a transparent PNG works best). |
| **Rotate**, **Opacity**, **Filter**, **Flip** | Effects applied to the watermark. |
| **Resize**, **Width Percent**, **Height Percent** | Resize the watermark relative to the main image. |
| **Position**, **Coordinates** | Where to place the watermark (top left, center, bottom right…) and its offset. |

### Front-End Options

| Option | Description |
| --- | --- |
| **Show Feed Image** / **Feed Image Size** | Include the image in RSS feeds. |
| **Show Original Gif Image** | Keep animated GIFs animated instead of using a resized still. |
| **Lazy Load Images** | Load images only when they come close to the screen (native `loading="lazy"`), and print their width and height to avoid layout shifts. Called **UIKit Support** before TZ Portfolio 5. |
| **Show Image** / **Image Size** (category listings) | Image and size used in listings. |
| **Show Image** / **Image Size** (article view) | Image and size used on the article page. |
| **Enable Lightbox** / **Lightbox Options** / **Enable Lightbox Caption** | Open the image in a lightbox with zoom, slideshow, full screen, thumbnails, share and close buttons. |
| **Show Related Image** | Show images in the related articles block. |

The listing and article image options are also available in each category, article and menu item, so you can use small images in one portfolio and large ones in another.
