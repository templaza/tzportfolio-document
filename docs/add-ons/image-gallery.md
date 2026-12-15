---
sidebar_position: 3
---

# Image Gallery (Media Type)

The **Image Gallery** add-on turns the media of an article into a gallery of images. On the article page the images are shown in a slider with optional thumbnails and a lightbox; in listings one image of the gallery is shown. Since TZ Portfolio 5 it is part of the core package and installed with TZ Portfolio.

{/* TODO: screenshot of the Image Gallery tab in the article form and of a gallery on the article page */}

## Using it in an article

1. Set the article's **Media Type** to *Image Gallery*.
2. Open the **Image Gallery** tab and drag your images onto the upload area, or click to choose files. Each uploaded image is listed with its status.
3. Mark one image as **Featured**. It is the image shown in listings (Portfolio, Date and Search views and the TZ Portfolio module). Without a featured image, the first image is used.
4. Save. TZ Portfolio creates all configured sizes for every image.

The gallery upload accepts real image files only, and only from users who can create or edit the article.

## Options

Open **Addons → Image Gallery** to set the global options.

### Upload and sizes

| Option | Default | Description |
| --- | --- | --- |
| **Image Maximum Size (in MB)** | 10 | Maximum upload size. 0 = no limit (the server limit still applies). |
| **Image File Types** | bmp, gif, jpg, jpeg, png | Allowed extensions. |
| **Image Legal MIME Types** | image/jpeg, image/gif, image/png, image/bmp | Allowed MIME types. |
| **Light Box Option** | zoom, slideShow, fullScreen, thumbs, close | The buttons of the lightbox: *zoom*, *share*, *slideShow*, *fullScreen*, *download*, *thumbs* and *close*. |
| **Image Size** | XSmall 100, Small 200, Medium 400, Large 600, XLarge 900 | The resized copies to create, each with a **Title**, a **Width** in pixels and a **Prefix**, as in the [Image add-on](./image.md#upload-and-sizes). |

### Front-End Options

| Option | Description |
| --- | --- |
| **Show Feed Image** / **Feed Image Size** | Include the featured image in RSS feeds. |
| **Image Size** (listings) | Size of the image shown in listings. |
| **Image Size** / **Thumbnail Size** (article view) | Size of the slider images and of their thumbnails on the article page. |
| **Show Related Image** / **Related Image Size** | Show the image in the related articles block. |
| **Slider Auto Run** | Play the slider automatically. |
| **Show Button Direction** | Show previous / next arrows. |
| **Show Control Navigation** / **Control Navigation Type** | Show the navigation under the slider: *Default* (dots), *Thumbnails* or *Thumbnail Slider*. |
| **Show Pause/Play** | Add a pause / play button. |
| **Pause On Action** / **Pause On Hover** | Pause the slider when a visitor uses the controls or hovers over it. |
| **Use CSS** | Use CSS3 animations. |
| **Slide Direction** | *Horizontal* or *Vertical*. |
| **Animation Type** | *Automatically*, *Slide* or *Fade*. |
| **Slide Show Speed** / **Animation Duration** | Time between slides and length of the animation, in milliseconds (7000 and 600 by default). |
| **Loop Animation**, **Smooth Height**, **Randomize**, **Start At** | Loop the slides, animate the height between slides, shuffle the slides and choose the first slide (0 = first). |
| **Item Width**, **Item Margin**, **Minimum Items**, **Maximum Items** | Carousel settings, used only when **Animation Type** is *Slide*. |

The image sizes are also available in each category, article and Date or Portfolio menu item.

## In the TZ Portfolio module

In the [TZ Portfolio module](../modules/tz-portfolio.md), the tab **Image Gallery Options** has a **Switcher** to show either the featured *Image* or the whole *Gallery* (as a slider, with the slider options above) for each item.
