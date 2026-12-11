---
sidebar_position: 1
---

# Add-ons Overview

Add-ons extend TZ Portfolio. Each add-on is a small package that plugs into the core through events, so you install only the features you need and keep the site light.

## Add-on groups

| Group | What it does | Where it appears |
| --- | --- | --- |
| **Media Type** (`mediatype`) | Provides the main media of an article: image, gallery, video, audio… | **Media Type** selector and its own tab in the article form; the *Media* block on the front-end. |
| **Content** (`content`) | Adds blocks or behaviour: voting, accordions, forms, buttons, pricing tables, attachments… | Its own tab in the article form (if it stores data) and its own block in the Layout Builder. |
| **Extra Fields** (`extrafields`) | Provides custom field types. | The **Type** selector when you create a [field](../custom-fields/fields.md). |
| **User** (`user`) | Adds information to user profiles shown on articles and author pages. | Joomla user profile form and the *About Author* block. |

## Managing add-ons

Go to **Components → TZ Portfolio → Addons**.

- The list shows every installed add-on with its **type** (group), **element**, **access**, **version**, **date** and **author**. Protected add-ons (shown with a lock, e.g. *Media Type - Image*) cannot be uninstalled.

![The Addons Manager](/img/add-ons/addons-list.png)
- **Install / Update** opens the online catalogue and manual upload (see [Extensions](../administration/extensions.md)).
- **Enable / Disable** – a disabled add-on is ignored everywhere.
- **Uninstall** – removes an add-on and its files.
- **Edit** (click the title) – set the add-on's **Status** and **Access** and its options. These options are the global defaults for the add-on; many of them can be overridden per category, per article or per menu item.
- **Data Manager** – some add-ons manage their own data (for example a form builder's submissions). If so, a **Data Manager** link is shown in the list.

## Add-on options in categories, articles and menu items

When an add-on defines options for views, TZ Portfolio adds them to the category, article and menu item forms. For example, the Image add-on adds **Image Size** for listings and article pages, and the Vote add-on adds **Show Vote** switches. Leave them on *Use Global* to use the add-on's own options.

## Placing add-ons on the article page

Content add-ons register themselves as **blocks** in the [Layout Builder](../styles-and-layouts/layout-builder.md). After installing one, open your Layout and add a column showing the new block where you want it. Media type add-ons are always rendered in the *Media* block.

## Core add-ons

| Add-on | Group | Page |
| --- | --- | --- |
| Image | Media Type | [Image](./image.md) |
| Vote | Content | [Vote](./vote.md) |
| Profile | User | [User Profile](./user-profile.md) |
| Text, Textarea, Dropdown List, Multiple Select, Radio, Checkboxes | Extra Fields | [Field Types](../custom-fields/field-types.md) |

More add-ons are listed in the [Add-on Library](./addon-library.md).
