---
sidebar_position: 3
---

# Troubleshooting & FAQ

### The portfolio page is empty

- Check that the articles are **published**, their **Start Publishing** date is in the past and their **Access** level allows the visitor.
- Check the menu item's **Choose a Category** and **Media Types** — they may exclude the items.
- Make sure the categories are published and match the menu item's **language**.

### Images don't appear

- The article's **Media Type** must be *Image*, and the **Image** add-on must be enabled.
- In the category or menu item options, **Show Image** must be enabled for listings.
- If you changed **Image Size** in the Image add-on, re-save older articles so the new sizes are generated.
- Make sure PHP's **GD** extension is installed and `images/tz_portfolio` is writable.

### The design looks broken after an update

- Clear the Joomla cache (**System → Clear Cache**) and your browser cache.
- Delete `media/com_tz_portfolio/css/style/` so the style CSS is recompiled on the next page load.
- Check your template overrides in `templates/<template>/html/com_tz_portfolio/` against the new files (see [Overriding Layouts](../developer-guide/overriding-layouts.md)).
- If your template already loads UIkit, set **Options → Advanced Options → Enable UIKit** to *No*.

### Filters or "load more" don't work

- Open the browser console and look for JavaScript errors from other extensions.
- Some TZ Portfolio scripts use jQuery. Extensions that remove jQuery or load a second copy of it can break the grid and the filters.
- Disable JavaScript optimisation/merging plugins temporarily to find conflicts.

### A new add-on block doesn't show on the article page

Content add-ons are not added to existing Layouts automatically. Open **TZ Portfolio → Layouts**, edit your Layout, add a column and set its **Type** to the add-on's block.

### Online installation of add-ons or styles fails

Your server must be allowed to connect to `tzportfolio.com` over HTTPS and PHP needs **cURL**. Otherwise download the package and install it with **Upload**.

### Where can I report a bug?

Search the [issue tracker](https://github.com/templaza/tz_portfolio/issues) first, then open a new issue with your Joomla, PHP and TZ Portfolio versions, the steps to reproduce and any error message. See [Support](./support.md).
