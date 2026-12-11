---
sidebar_position: 1
---

# SEF URLs

TZ Portfolio has its own advanced router that produces short, readable URLs. Configure it in **Options → Advanced Options → Router**. Joomla's **Search Engine Friendly URLs** (and preferably **Use URL Rewriting**) must be enabled in **System → Global Configuration**.

| Option | Default | Description |
| --- | --- | --- |
| **Enable Advanced SEF** | Yes | Use the TZ Portfolio router to make all TZ Portfolio URLs more SEO friendly. |
| **Remove category** | Yes | Article URLs become `menu-alias/article-alias` and portfolio listing URLs `menu-alias/<portfolio prefix>/category-alias`. |
| **Prefix Portfolio URLs** | `category` | Prefix used for category listing URLs. |
| **Prefix Users (Author) URLs** | `user` | Prefix for author pages, e.g. `example.com/portfolio/user/john`. |
| **Prefix Tags URLs** | `tag` | Prefix for tag pages, e.g. `example.com/portfolio/tag/branding`. |
| **Prefix Date URLs** | `date` | Prefix for date archive pages. |
| **Article ID And Alias Separator** | forward slash & revert ID | *Use a dash* (`12-my-project`), *Use a forward slash* (`12/my-project`) or *Use a forward slash & Revert ID* (`my-project/12`). |
| **Use Article ID** | Yes | Include the article ID. |
| **Use Article Alias** | Yes | Include the article alias. |
| **Remove Category ID** | No | Remove category IDs from URLs. Category aliases must then be different from article aliases. |
| **Use Parent Category** | Yes | Include parent categories in the URL path. |
| **User ID And Alias Separator** / **Use User Alias** | | The same choices for author URLs. |
| **Tag ID And Alias Separator** / **Use Tag Alias** | | The same choices for tag URLs. |

## Tips

- Decide on the URL scheme **before** the site is indexed; changing it later changes every URL. If you must change it, add redirects (e.g. with Joomla's Redirect component).
- To remove IDs entirely, set **Use Article ID** to *No* and keep aliases unique.
- Pin menu items for tags and authors in **Options → Portfolio** (*Choose Menu*, *Choose Menu For User*) so those pages get short URLs under the right menu.
- If you use a third-party SEF extension such as sh404SEF, test TZ Portfolio URLs carefully; switching **Enable Advanced SEF** off can help if both try to rewrite the same URLs.
