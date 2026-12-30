---
sidebar_position: 1
---

# Dashboard

**Components → TZ Portfolio → Dashboard** is the starting page of TZ Portfolio. It shows how much content you have, what changed recently and whether TZ Portfolio is up to date, and it takes you to every section in one click.

{/* TODO: screenshot of the TZ Portfolio 5.0.1 Dashboard (welcome header, key figures, Recent Articles, Quick links and the sidebar) */}

The Dashboard follows the Joomla administrator template, so it also works in dark mode.

## Welcome header

The top of the page says **Welcome to TZ Portfolio** and has two buttons:

- **New Article** – opens the article form.
- **New Category** – opens the category form.

## Key figures

Below the header, four cards show the totals of your site. Click a card to open the matching list.

| Card | What it shows |
| --- | --- |
| **Articles** | The number of articles, with how many are *published*, *unpublished* and *awaiting review*. In the free version the card also shows a bar with how many of the 50 allowed articles you use, for example *12 of 50 (Free version limit)*. |
| **Featured** | The number of featured articles. |
| **Categories** | The number of categories. |
| **Fields** | The number of extra fields. |

## Recent Articles

**Recent Articles** lists the five latest articles, with their category, author, created date, status and a star for featured articles. Click a title to edit the article, or **View all** to open the article list. While you have no articles yet, the card shows a **New Article** button instead.

## Quick links

**Quick links** groups the sections of TZ Portfolio, each with a short description:

| Group | Links |
| --- | --- |
| **Content** | Articles, Categories, Featured Articles, Tags |
| **Custom Fields** | Fields, Field Groups |
| **Appearance** | Styles, Layouts |
| **System** | Addons, Extensions, ACL, Configuration |

You only see the links to the sections that your user group is allowed to manage (see [ACL](./acl.md)). **Configuration** opens the global [Options](./global-configuration.md).

## Sidebar

The sidebar on the right is shown to users who can manage extensions in Joomla (the **Access Administration Interface** permission of **System → Manage → Extensions**). It has these cards:

- **TZ Portfolio** version – the installed version and its status: *Checking For Updates…*, **Software Is Up To Date**, **Requires Updating** with the **Latest** version and an **Update Now** button (opens **System → Update → Extensions**), or *Could not check for updates* when tzportfolio.com cannot be reached.
- **License Info** – for Pro users: the license title, the license reference, the **Date Expiry** and **Support Valid** dates, each marked **Expired** when it has passed, and a **Delete** button that removes the license from this site.
- **Add-ons & Styles** – how many add-ons and styles are installed and how many add-ons have an update. Click a figure to open the add-on list, the style list or the add-on installer.
- **Latest from our blog** – news from tzportfolio.com.
- **Help & Community** – links to the documentation (this site), video tutorials, the forum, the Facebook group and the fan page.
- **Get free TZ Portfolio - Personal License** – shown while no license is active, with a **Get Now** button.

## Free version and Pro license

The free version is fully featured but limited to **50 articles**. While no Pro license is active, every TZ Portfolio screen shows a *TZ Portfolio is Free version* notice with an **Active Now** button. To activate Pro:

1. Add the domain of your site in the License Manager of your account on [tzportfolio.com](https://tzportfolio.com). A subdomain such as `demo.example.com` is a domain of its own, so add it separately.
2. Click **Options** in the toolbar, enter your **Token Key** on the **General** tab and click **Save & Close**.
3. Click **Active Now** in the notice. If your account has more than one license, choose the license for this site and click **Active**.

The **License Info** card then appears in the Dashboard sidebar. Its **Delete** button removes the license from this site.

If a key is refused, the message tells you why:

- *This token key is not valid for TZ Portfolio, or its license has ended.* Check the key in **Options** and in your License Manager.
- *The domain … is not registered for this license.* Add the domain in your License Manager and try again.

:::note[Activation in TZ Portfolio 5.1.2 and older]
In 5.1.2 and older, **Active Now** can answer *Unable to verify your license or your hosting provider has blocked outgoing connections*, because TZ Portfolio asked tzportfolio.com for an address that no longer exists. Update to 5.1.3 and try again. Your token key stays the same. In 5.1.3 the **Delete** button of the license card works again.
:::

:::note
Since TZ Portfolio 5.0.1 the setup wizard no longer asks for a license. You activate Pro inside the component as described above, and an update no longer removes an activated license.
:::

## Migrate from TZ Portfolio+

When the site also has TZ Portfolio+ data, the toolbar shows a **Migrate from TZ Portfolio+** button, and while TZ Portfolio is still empty a notice with the same button appears at the top of the Dashboard. Only users who can configure TZ Portfolio (**Configure ACL & Options**) see them. See [Migrate from TZ Portfolio+](../getting-started/migrating-from-tz-portfolio-plus.md).

## Intro guide

Most TZ Portfolio screens have an **Intro Guide** button in the toolbar. It walks you through the screen and explains each area — useful the first time you open a section.

:::tip
The update check and the news feed connect to tzportfolio.com. If your server cannot reach it, the version card shows *Could not check for updates* and the blog feed stays empty. Everything else keeps working, and you can install updates manually.
:::
