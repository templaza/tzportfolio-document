---
sidebar_position: 7
---

# Comment (Content)

The **Comment** add-on shows the comments of **Disqus**, **JComments** or **Komento** on the article page, and the number of comments in listings and in the TZ Portfolio module.

## Setting it up

1. For Disqus, register your site on [disqus.com](https://disqus.com). For JComments or Komento, install and configure that extension first.
2. Open **Addons → Comment** and choose the **Comment Type**. For Disqus, enter your **Subdomain (shortname)** (in Disqus: **Settings → General → Site Identity → Shortname**).
3. In the [Layout Builder](../../styles-and-layouts/layout-builder.md), add the **Comment** element where the comments should appear, and the **Comment Count** element where the number of comments should appear.

:::note
The Facebook comments plugin was closed by Facebook in February 2026 and is no longer offered. Articles and categories that still have it selected show no comments until you choose another **Comment Type**.
:::

## Options

| Option | Default | Description |
| --- | --- | --- |
| **Comment Type** | Disqus | *Disqus*, *JComments* or *Komento*. Can be overridden per category. |
| **Subdomain (shortname)** | empty | Your Disqus shortname. Only for Disqus. |
| **Show Comment's Count** | Show | Show the number of comments in listings. Can be overridden per category, per article and per **Portfolio** or **Date** menu item. |

The TZ Portfolio module has its own **Show Comment's Count** option in its *Comment* tab.
