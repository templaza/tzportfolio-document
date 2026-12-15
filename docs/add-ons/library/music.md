---
sidebar_position: 13
---

# Music (Content)

The **Music** add-on turns an article into an album with a player. Upload songs (audio or video) with a picture and a text such as the lyrics, choose the albums of every song, and visitors play the album on the article page. The player uses the browser's own audio and video elements: no jQuery and no Flash.

## Adding songs

Songs are managed in the add-on's **Data Manager**, and one song can belong to several albums:

1. Go to **TZ Portfolio → Addons** and click **Data Manager** on the *Music* row.
2. Click **New** and fill in:
   - **Title** and **Alias** (used for the names of the uploaded files; leave it empty to make it from the title),
   - **Thumbnail** – the cover shown in the player, or the poster of a video,
   - **Files** – the audio or video files of the song. You can upload the same song in several formats: the browser plays the first one it supports,
   - **Albums** – the articles that play this song,
   - **Description** – shown under the title in the player, for example the lyrics.
3. Save.

You can also pick the **Songs** of an album in the **Music** tab of the article form.

## Showing the player

In the [Layout Builder](../../styles-and-layouts/layout-builder.md), the add-on offers four elements:

| Element | What it shows |
| --- | --- |
| **Music** | The player with the playlist of the album. |
| **Count Song** | The number of songs of the album. |
| **Music Custom Link** | The **Custom links** of the article, for example where the album can be bought. Set them in the article's options. |
| **Music Back** | A **Back** button used by the player. It stays hidden until it is needed. |

## Options

Open **Addons → Music**.

| Option | Default | Description |
| --- | --- | --- |
| **Maximum Size (in MB)** | 10 | Largest file that may be uploaded. 0 = no limit (the server limit still applies). |
| **File Types** | mp3, m4a, ogg, mp4, m4v, webm, ogv | Allowed file types. Only types a browser can play are accepted (mp3, m4a, aac, ogg, oga, opus, wav, flac, mp4, m4v, webm…). |
| **Auto Play** | No | Start the first song when the page opens. Most browsers refuse to play sound before the visitor has clicked on the page. |
| **Show Repeat** / **Show Shuffle** / **Show Full Screen** | Hide | Buttons of the player. |
| **Show Stop Button** | Show | |
| **Volume** | 0.8 | Volume when the player starts, from 0 to 1. |
| **Show Title** / **Show Description** | Show | Show the title and description of the current song. |
| **Song Order** | Most Recent First | Order of the playlist: by date, by title or by ordering. |
| **Show Number of Songs** | Show | Show the number of songs in listings. |
| **Show Music in Article** | Show | Show the player on the article page. |

These options can be overridden per category and per article. The TZ Portfolio module has its own **Show Number of Songs** option in its *Music* tab.
