---
sidebar_position: 3
---

# Troubleshooting & FAQ

### Front-end pages are blank or show only the portfolio without the template

If TZ Portfolio pages show unstyled content without your template (no header, menu or footer) and the server error log contains *Composer detected issues in your platform: Your Composer dependencies require a PHP version ">= 8.4.1"*, your site runs TZ Portfolio **4.1.2** on PHP 8.1–8.3. That release bundles a library version that requires PHP 8.4.

- Switch the site to **PHP 8.4** or newer in your hosting panel, or
- update TZ Portfolio as soon as a release with a fixed library bundle is available.

### Values of some custom fields are not saved

In TZ Portfolio **4.1.2**, when an article has two or more fields of the **same type** (for example two *Text* fields), only the value of one of them is saved. Until a fixed release is available, use different field types where possible (e.g. *Textarea* for the second text field). {/* TODO: remove this entry once the fix in ExtraFieldsFrontHelper::getExtraField() is released. */}

### The Portfolio filter shows only "All"

Open **Options** in any TZ Portfolio screen and click **Save** once. Until the global options have been saved, some defaults are not applied.

### The Portfolio grid is not styled (one long column)

The grid, filters and cards use the TZ Portfolio layout layer (`media/com_tz_portfolio/css/grid.min.css` and `js/tp-portfolio.min.js`). View the source of the page and check that both files are loaded. If they are missing, check that your template outputs the Web Asset Manager styles and scripts, and temporarily disable CSS/JS optimisation plugins. Template overrides of the Portfolio view made for TZ Portfolio 4 or TZ Portfolio+ may still use UIkit classes (`uk-*`): update them to the `tp-*` classes (see [Overriding Layouts](../developer-guide/overriding-layouts.md#markup-and-css-classes)).

### The portfolio page is empty

- Check that the articles are **published**, their **Start Publishing** date is in the past and their **Access** level allows the visitor.
- Check the menu item's **Choose a Category** and **Media Types** — they may exclude the items.
- Make sure the categories are published and match the menu item's **language**.

### Images don't appear

- The article's **Media Type** must be *Image*, and the **Image** add-on must be enabled.
- In the category or menu item options, **Show Image** must be enabled for listings.
- If you changed **Image Size** in the Image add-on, re-save older articles so the new sizes are generated.
- Make sure PHP's **GD** extension is installed and `images/tz_portfolio` is writable.
- After a migration from TZ Portfolio+, the images are in `images/com_tz_portfolio`. If the report says a folder could not be copied, copy `images/tz_portfolio_plus` to `images/com_tz_portfolio` yourself. See [Migrating from TZ Portfolio+](../getting-started/migrating-from-tz-portfolio-plus.md).

### The design looks broken after an update

- Clear the Joomla cache (**System → Clear Cache**) and your browser cache.
- Delete `media/com_tz_portfolio/css/style/` so the style CSS is recompiled on the next page load.
- Check your template overrides in `templates/<template>/html/com_tz_portfolio/` against the new files (see [Overriding Layouts](../developer-guide/overriding-layouts.md)).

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
