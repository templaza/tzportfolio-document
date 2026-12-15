---
sidebar_position: 15
---

# Password (Content)

The **Password** add-on protects articles with a password. The parts of the article and the add-ons you choose stay hidden until the visitor types the password. User groups with the **Read Without Password** permission never need it.

## Protecting an article

1. Edit the article and open the **Password Options** tab.
2. Enter the **Protection Password**. Leave it empty to remove the protection.
3. Optionally write a **Protection Message**, shown instead of the protected content. Leave it empty to use the message of the add-on options.
4. Save.
5. Add the **Password** element to your Layout in the [Layout Builder](../../styles-and-layouts/layout-builder.md) to choose where the password form appears. Without the element, the form takes the place of the full text.

## Who can read without the password

The add-on adds a **Read Without Password** action to the permissions of TZ Portfolio (in **TZ Portfolio → ACL**, see [ACL](../../administration/acl.md)), of categories and of articles. Allow it for the user groups that should always see protected articles, for example editors.

## Options

Open **Addons → Password**.

| Option | Default | Description |
| --- | --- | --- |
| **Protection Message** | empty | The default message shown instead of the protected content. Leave it empty to use the built-in message. |
| **Protect Items** (category listings) | Introtext, Fulltext | The parts of the article hidden in listings until the password is typed: dates, hits, category, parent category, intro text, author… |
| **Protect Addons** (category listings) | none | The add-ons (media, extra fields, content blocks) hidden in listings. |
| **Protect Items** (article view) | Introtext, Fulltext | The parts hidden on the article page: dates, hits, category, parent category, project link, intro text… |
| **Protect Addons** (article view) | none | The add-ons hidden on the article page. |

The TZ Portfolio module has its own **Protect Items** and **Protect Addons** options in its *Password Options* tab.
