---
sidebar_position: 27
---

# TZ Portfolio for Page Builders

**TZ Portfolio for Page Builders** shows your projects in **Astroid**, **SP Page Builder** and **YOOtheme Pro**. It is a Joomla package with three plugins, not an add-on of TZ Portfolio, so you install it in another place.

![Projects as cards in an Astroid layout](/img/add-ons/page-builders.jpg)

## Installing

1. Install TZ Portfolio 5 first.
2. Download the package from [tzportfolio.com](https://tzportfolio.com/download/integrations.html).
3. Go to **System → Install → Extensions** and upload the package.

The three plugins start enabled. A plugin for a builder that is not on the site does nothing.

## Astroid

1. Open the template options and go to **Layout**.
2. Add an element and choose **Projects** or **Project** from the group *TZ Portfolio*.

## SP Page Builder

1. Open a page in SP Page Builder.
2. Add **TZ Portfolio: Projects** or **TZ Portfolio: One Project** from the group *TZ Portfolio*.

## YOOtheme Pro

In YOOtheme Pro, projects are a source of dynamic content, and you design them with the elements of YOOtheme Pro.

1. Open an element and go to **Advanced → Dynamic Content**.
2. Choose **Projects** or **Project** from the group *TZ Portfolio*.
3. Map the fields: title, link, texts, images, category, tags, author, date, hits and all extra fields.

## Options for several projects

These options are in the Astroid widget **Projects** and in the SP Page Builder addon **TZ Portfolio: Projects**.

| Option | Default | Description |
| --- | --- | --- |
| **Show** | Projects by category and tag | Or *Projects picked by hand* or *Related projects*. Related projects share a category with the project of the page, so they show on the page of a project only. |
| **Picked Projects** | empty | The list has the newest 500 projects. |
| **Categories** | empty | Empty: all categories. |
| **Include Subcategories** | Yes | |
| **Tags** | empty | A project with one of these tags is enough. |
| **Featured Projects** | Show with the others | Or *Only featured* or *Hide featured*. |
| **Order** | Newest first | *Newest first*, *Oldest first*, *Title*, *Order of the articles*, *Most hits* or *Random*. |
| **Number of Projects** | 6 | |
| **Layout** | Cards | *Cards*, *Text over the image* or *List*. |
| **Columns**, **Columns on Tablets**, **Columns on Phones** | 3, 2, 1 | |
| **Gap (px)** | 24 | |
| **Shape of the Image** | 4:3 | *As the original* keeps the shape of each image. |
| **Heading** | H3 | The HTML element of the title. |
| **Show Category** | Yes | |
| **Show Date**, **Show Intro Text** | No | |
| **Words of the Intro Text (0 = all)** | 20 | |
| **Extra Fields** | empty | The fields to show. A field without a value does not show. |
| **Text of the Link** | empty | For example *View project*. Empty hides the link. |

## Options for one project

These options are in the Astroid widget **Project** and in the SP Page Builder addon **TZ Portfolio: One Project**.

| Option | Default | Description |
| --- | --- | --- |
| **Project** | The project of this page | Pick a project. *The project of this page* works on the page of a project, for example in a layout of the template. |
| **Layout** | Image left | *Image left*, *Image right* or *Image on top*. |

You can also choose what to show (image, title, category, date, intro text, extra fields), the shape of the image, the heading and the text of the link.

Access levels, publishing dates and the [Password](./password.md) add-on apply here as they do in TZ Portfolio.

## Changing the layout

Copy `projects.php` or `project.php` from `plugins/system/tz_portfolio_builders/tmpl` to `templates/YOUR_TEMPLATE/html/plg_system_tz_portfolio_builders` and edit the copy. It applies to Astroid and SP Page Builder.
