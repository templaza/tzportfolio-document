---
sidebar_position: 6
---

# ACL (Access Control)

TZ Portfolio uses Joomla's permission system and extends it with its own sections, so you can decide exactly which user groups may manage each part of the portfolio.

## Global permissions

Open **Options → Permissions** (or **ACL → Component**). Besides the standard Joomla actions (**Configure ACL & Options**, **Access Administration Interface**, **Create**, **Delete**, **Edit**, **Edit State**, **Edit Own**, **Edit Custom Field Value**), TZ Portfolio adds:

| Action | What it allows |
| --- | --- |
| **Manage Articles** | Open the Articles screen. |
| **Manage Categories** | Open the Categories screen. |
| **Manage Fields** / **Manage Field Groups** | Open the Fields / Field Groups screens. |
| **Manage Tags** | Open the Tags screen. |
| **Manage Add-Ons** | Open the Addons screen. |
| **Manage Styles** | Open the Styles screen. |
| **Manage Layouts** | Open the Layouts screen. |
| **Manage Extensions** | Open the Extensions (online installer) screen. |
| **Manage ACL** | Open the ACL Manager. |
| **Approve Article** | Approve or reject articles submitted from the front-end. |
| **Delete Own** | Delete articles the user created. |
| **Edit State Own** | Publish or unpublish articles the user created. |
| **Edit Custom Field Value Own** | Change custom field values of the user's own articles. |

## The ACL Manager

**Components → TZ Portfolio → ACL** lists the sections that have their own permissions:

- **Category** and **Article** – default rules for new categories and articles.
- **Group** – field groups.
- **Tag**
- **Addon**
- **Style** and **Layout** (template)
- **Extension** – permission to **Upload & Install** extensions.

![The ACL Manager](/img/administration/acl.png)

Open a section to set its rules for each user group. Individual items (a category, an article, a field group, a field, an add-on) can also have their own **Permissions** tab that overrides the section defaults.

:::note[TZ Portfolio+ 2.7.6]
In TZ Portfolio+ 2.7.6, installing add-ons, extensions and templates needs the component permission **Configure ACL & Options**. The **Create** permission is no longer enough, so grant it to the groups that install extensions. TZ Portfolio+ also checks the access level of an article for logged-in users, not only for guests. See [Security update](../miscellaneous/security-update-december-2026.md).
:::

## Typical setups

**Portfolio editors** who manage content but not the design:
allow *Access Administration Interface*, *Manage Articles*, *Manage Categories*, *Manage Tags*, *Create*, *Edit*, *Edit State*; deny *Manage Add-Ons*, *Manage Styles*, *Manage Layouts*, *Manage Extensions*, *Manage ACL*.

**Front-end contributors** who submit items for review:
on the *Registered* group allow *Create*, *Edit Own* and *Delete Own* on the categories they may post to, and keep *Approve Article* for an editor group. See [My Articles & Create Article](../menu-items/my-articles-and-create-article.md).
