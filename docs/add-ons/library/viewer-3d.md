---
sidebar_position: 19.5
---

# 3D / 360° Viewer (Media Type)

The **3D / 360° Viewer** add-on is a media type for 3D models, 360° panoramas and turntable photos of a product. The page stays fast: visitors see the main image first, and the viewer is loaded when they start it.

![A 3D model on the article page](/img/add-ons/viewer-3d.jpg)

## What you can show

| Type | What visitors do | What you need |
| --- | --- | --- |
| **3D Model** | Turn and zoom the model. On phones they can place it in their room through the camera. | A GLB file with its textures inside. Blender, SketchUp and most other 3D programs can export it. |
| **360° Panorama** | Look around, also in full screen. | An equirectangular photo, twice as wide as high, as 360° cameras save it. 8192 × 4096 pixels work on every phone. |
| **Turntable Photos** | Drag to turn the product. | Numbered photos in one folder, such as `chair-01.jpg`, `chair-02.jpg`. 24 to 72 photos make a smooth turn; at most 200 are used. |

## Using it in an article

1. Create or edit an article and choose **3D / 360°** as **Media Type**.
2. Open the **3D / 360°** tab and choose the type under **Show**.
3. Add the file:
   - **3D Model** – choose a GLB file under **Upload a Model**. If the file is larger than the upload limit of your server, copy it into the folder `images` by FTP and type its path into **File of the Model**.
   - **360° Panorama** – choose the **Photo**.
   - **Turntable Photos** – choose the first of the numbered photos as **Photo**. The others are found in the same folder.
4. Write an **Alternative Text** for visitors who cannot see the viewer. The title of the article is used when it is empty.
5. Turn the **Preview** to the view you like and press **Use This View as Main Image**. Visitors then start with the same view. You can also choose your own picture in the **Image** tab.
6. Save.

The viewer appears in the **Media** element of your Layout. Listings, modules and search results show the main image with a small mark, with the options of the [Image](../image.md) media type.

:::tip
Keep models below 10 MB. Draco, Meshopt and KTX2 compression work, so you can shrink a large model before you upload it.
:::

## Options

Open **Addons → 3D / 360° Viewer**. The first five options can be overridden per article.

| Option | Default | Description |
| --- | --- | --- |
| **Start** | With a Click on the Main Image | Loads the file only for visitors who start the viewer. *When It Comes into View* starts it by itself. An article without a main image starts at once. |
| **Shape** | 16:9 | Width and height of the viewer. |
| **Turn by Itself** | Yes | Turns slowly until a visitor touches it. It never turns for visitors who asked their device for less motion. |
| **Zoom** | Yes | For models and panoramas, with the mouse wheel or two fingers. |
| **View in Your Space** | Yes | A button on phones that places a 3D model in the room through the camera. |
| **Background** | empty | The color behind 3D models and turntable photos. |

**View in Your Space** opens the Google app on Android and AR Quick Look on iPhones. Your site needs HTTPS for it.

## Styling

Set these CSS variables in the custom CSS of your template:

```css
body .tp-3d {
    --tp-3d-bg: #f4f1ec;     /* background */
    --tp-3d-radius: 12px;    /* corners */
    --tp-3d-accent: #7c3aed; /* buttons */
}
```

All scripts of the viewer come from your own site; nothing is loaded from another server.
