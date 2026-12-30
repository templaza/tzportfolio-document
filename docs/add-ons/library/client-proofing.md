---
sidebar_position: 4.5
---

# Client Proofing (Content)

The **Client Proofing** add-on gives each client a private page to choose photos: a heart for each favourite, notes, and one button to send the selection. It is made for photographers, but it works for any choice between images.

![The page of the client with chosen photos](/img/add-ons/client-proofing.jpg)

A gallery is not an article. It never appears in your portfolio, and search engines are told to stay away from it.

## Making a gallery

1. Go to **TZ Portfolio → Addons** and click **Data Manager** on the *Client Proofing* row.
2. Click **New**, enter a **Title**, for example *Wedding Ana and Tom*, and save. You can add photos after the first save.
3. Choose JPG, PNG or WebP files under **Add photos**. Your browser makes smaller copies of at most 2048 pixels and uploads only these. The originals stay on your computer. A gallery can have up to 1,000 photos.
4. Set the protection you need (see the table below) and save.
5. Click **Copy** next to **Link for the client** and send the link, or click **Write an email with the link**.

![A gallery in the Data Manager](/img/add-ons/client-proofing-gallery.jpg)

| Setting | Default | Description |
| --- | --- | --- |
| **Client**, **Email of the Client** | empty | For your own overview and to write to the client. The page does not show the email address. |
| **Message** | empty | Text above the photos. |
| **Status** | Open | *Open*: the client can choose. *Submitted*: the client can only look. *Closed*: the link does not work. |
| **Photos to Choose** | 0 | The client can choose no more than this. 0 means no limit. |
| **Last Day** | empty | The link stops working after this day. |
| **Ask for a Password**, **Password** | No | The client has to type a password first. It is stored encrypted and cannot be shown again. After 10 wrong passwords, the page asks to wait 15 minutes. |
| **Watermark**, **Text of the Watermark** | Yes, name of the site | Text over the previews. It applies to photos you add from now on; photos that are already in the gallery do not change. |
| **Make a New Link** | No | The old link stops working when you save. Use it if a link reached the wrong person. |

## What the client does

The client opens the link, without an account, on a computer or a phone. Each heart and each note is saved at once, so the client can stop and come back later. **Send selection** ends the choice: after that, the client can only look.

To let a client change a selection that was sent, set the **Status** back to *Open*.

## Working with the selection

You get an email with the chosen file names. Open the gallery in the Data Manager to see the **Selection**:

- **File names without the extension** – copy them into the search of Lightroom or another program to find the originals.
- **Download CSV** – a list with the file names and the notes.

## Options

Open **Addons → Client Proofing**.

| Option | Default | Description |
| --- | --- | --- |
| **Background** | Light | *Light* or *Dark*. The page of the client does not use the template of your site. |
| **Logo** | empty | Shown at the top of the page. Empty: the name of the site. |
| **Colour of Hearts and Buttons** | `#c2255c` | |
| **Email the Selection to** | User Who Made the Gallery | Or *Email of the Site (Global Configuration)*, *Other Addresses* or *Nobody*. The selection is stored in any case. |
| **Addresses** | empty | For *Other Addresses*. Separate several addresses with a comma. |

## Protection of the previews

The previews are stored in `images/tz_portfolio/client_proofing`, in folders with random names. On Apache, an `.htaccess` file closes these folders. On nginx only the random names protect them, so deny the folder in the configuration of the server:

```nginx
location ^~ /images/tz_portfolio/client_proofing/ {
    deny all;
}
```

The page of the client still shows the photos, because they are sent after the check of link, password and date. A client can always take a screenshot of what they see: use the watermark if this matters to you.
