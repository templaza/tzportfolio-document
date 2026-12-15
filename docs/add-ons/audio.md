---
sidebar_position: 5
---

# Audio (Media Type)

The **Audio** add-on makes a SoundCloud track, or any audio embed code, the media of an article, with an optional thumbnail for listings. Since TZ Portfolio 5 it is part of the core package and installed with TZ Portfolio.

{/* TODO: screenshot of the Audio tab in the article form */}

## Using it in an article

1. Set the article's **Media Type** to *Audio*.
2. Open the **Audio** tab and choose the **Type**:
   - *SoundCloud* – enter the **SoundCloud Track ID**. On SoundCloud choose **Share**, then **Embed**: the ID is the number after `tracks/` in the code.
   - *Embed* – paste the **Embed Code** of any audio service.
3. **Thumbnail** / **Thumbnail's Caption** – an optional image shown in listings and in the related articles block. Tick *Check this box to delete current image…* to remove it.
4. Save.

## Options

Open **Addons → Audio** to set the global options.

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
| **Switcher** | Thumbnail | Show the *Thumbnail* or the *Audio* player in listings. |
| **Thumbnail Size** | | Thumbnail size in listings. |
| **Show Feed Thumbnail** / **Feed Thubnail Size** | Show | Include the thumbnail in RSS feeds. |
| **Show SoundCloud Artwork** | Show | Show the track's artwork in the player. |
| **SoundCloud Auto Play** | No | Start playing when the page loads. |
| **Show Sharing Button** / **Show Buying Button** / **Show Download Button** | Show | Buttons of the SoundCloud player. |
| **Show SoundCloud's User** / **Show SoundCloud PlayCount** / **Show SoundCloud Comments** | Show | Information shown in the SoundCloud player. |
| **SoundCloud's Color** / **SoundCloud's Theme Color** | | Color of the play button and controls, and of the player background. |
| **SoundCloud's Width** / **SoundCloud's Height** | 100% / — | Size of the player. |
| **Show Related Thumnail** / **Related Thumbnail Size** | Show | Show the thumbnail in the related articles block. |

The listing and article options can also be set in each category and article, and the listing options in the Date menu item.

## In the TZ Portfolio module

The tab **Audio Options** of the [TZ Portfolio module](../modules/tz-portfolio.md) has a **Switcher** (*Thumbnail* or *Audio*), **Thumbnail Size** and the SoundCloud player options.
