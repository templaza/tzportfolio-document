---
sidebar_position: 4
---

# Video (Media Type)

The **Video** add-on makes a YouTube or Vimeo video, or any embed code, the media of an article. Listings show a thumbnail; the article page shows the player. Since TZ Portfolio 5 it is part of the core package and installed with TZ Portfolio.

:::note
Do not confuse it with the **Video** *content* add-on of the [Add-on Library](./library/video.md), which inserts extra videos into the article text. The two add-ons can be installed side by side.
:::

{/* TODO: screenshot of the Video tab in the article form */}

## Using it in an article

1. Set the article's **Media Type** to *Video*.
2. Open the **Video** tab and choose the **Type**:
   - *Youtube* or *Vimeo* – paste the video **ID** (for example `dQw4w9WgXcQ` from `https://www.youtube.com/watch?v=dQw4w9WgXcQ`).
   - *Embed* – paste the HTML **Embed Code** of any video service.
3. **Thumbnail** – upload an image, or leave it empty to fetch the thumbnail from YouTube or Vimeo automatically. Automatic thumbnails are not available for embed codes. Tick *Check this box to delete current image…* to replace the thumbnail with the one from YouTube or Vimeo.
4. **Title** – an optional title for the video.
5. Save.

## Options

Open **Addons → Video** to set the global options.

### Thumbnail upload and sizes

| Option | Default | Description |
| --- | --- | --- |
| **Thumbnail Maximum Size (in MB)** | 10 | Maximum upload size. 0 = no limit. |
| **Thumbnail File Types** | gif, jpg, jpeg, png, webp | Allowed extensions. |
| **Thumbnail Legal MIME Types** | image/jpeg, image/gif, image/png, image/webp | Allowed MIME types. |
| **Thumbnail Size** | XSmall 100, Small 200, Medium 400, Large 600, XLarge 900 | The resized copies of the thumbnail. |

### Front-End Options

| Option | Default | Description |
| --- | --- | --- |
| **Switcher** | Thumbnail | Show the *Thumbnail* or the *Video* player in listings. |
| **Fluid Player (fills the column, keeps the proportions)** | Yes | Make the player as wide as its column while keeping the video's aspect ratio. |
| **Show Feed Thumbnail** / **Feed Thumbnail Size** | Show | Include the thumbnail in RSS feeds. |
| **Thumbnail Size**, **Auto Play**, **Video Width**, **Video Height** (listings) | | Thumbnail size and player settings in listings. |
| **Auto Play**, **Video Width**, **Video Height** (article view) | No | Player settings on the article page. |
| **Show Related Thumnail** / **Related Video's Thumbnail Size** | Show | Show the thumbnail in the related articles block. |

The listing and article options can also be set in each category and article, and the listing options in the Date menu item.

## In the TZ Portfolio module

The tab **Video Options** of the [TZ Portfolio module](../modules/tz-portfolio.md) has a **Switcher** (*Thumbnail* or *Video*), **Thumbnail Size**, **Auto Play**, **Video Width** and **Video Height**.
