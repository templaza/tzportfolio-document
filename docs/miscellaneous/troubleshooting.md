---
sidebar_position: 3
---

# Troubleshooting & FAQ

### The Portfolio page returns an empty response or a server error

With opcache's **JIT** turned on, PHP 8.1 and 8.3 can crash on the site Portfolio view: the browser shows an empty page or *connection reset*, and the server log may show a segmentation fault. PHP 8.4 is not affected. The JIT is off by default in PHP and on most hosts. If you turned it on (`opcache.jit`, `opcache.jit_buffer_size`), turn it off or switch the site to PHP 8.4.

### Front-end pages stop with "Composer detected issues in your platform"

TZ Portfolio **4.1.2** bundled a library that required PHP 8.4. TZ Portfolio 5 bundles libraries that work on PHP 8.1 or newer. Update to the latest TZ Portfolio.

### The Dashboard shows an error in the update check or the news feed

The update check and the news feed connect to `tzportfolio.com`. When your server cannot reach it, the version card shows *Could not check for updates* and the blog feed stays empty. Everything else keeps working; download updates from [GitHub Releases](https://github.com/templaza/tz_portfolio/releases) and install them by upload.

### The Portfolio filter shows only "All"

Open **Options** in any TZ Portfolio screen and click **Save** once. Until the global options have been saved, some defaults are not applied.

### The Portfolio grid is not styled (one long column)

- Clear the Joomla cache and your browser cache.
- Check that `media/com_tz_portfolio/css/grid.css` exists and loads (look for 404 errors in the browser's network tab).
- If you override TZ Portfolio layouts in your template, make sure the overrides use the `tp-*` classes of TZ Portfolio 5 and not the UIkit classes (`uk-*`) of older versions. See [Overriding Layouts](../developer-guide/overriding-layouts.md#from-uikit-to-tp-classes).

### The portfolio page is empty

- Check that the articles are **published**, their **Start Publishing** date is in the past and their **Access** level allows the visitor.
- Check the menu item's **Choose a Category** and **Media Types** — they may exclude the items.
- Make sure the categories are published and match the menu item's **language**.

### Images don't appear

- The article's **Media Type** must be set (for example *Image* or *Image Gallery*), and that media type add-on must be enabled.
- In the category or menu item options, **Show Image** must be enabled for listings.
- If you changed **Image Size** in the Image add-on, re-save older articles so the new sizes are generated.
- Make sure PHP's **GD** extension is installed and `images/tz_portfolio` is writable.
- After a migration from TZ Portfolio+, the images are in `images/tz_portfolio`. If the report says a folder could not be copied, copy the contents of `images/tz_portfolio_plus` to `images/tz_portfolio` yourself. See [Migrating from TZ Portfolio+](../getting-started/migrating-from-tz-portfolio-plus.md).

### The design looks broken after an update

- Clear the Joomla cache (**System → Clear Cache**) and your browser cache.
- Delete `media/com_tz_portfolio/css/style/` so the style CSS is recompiled on the next page load.
- Check your template overrides in `templates/<template>/html/com_tz_portfolio/` against the new files (see [Overriding Layouts](../developer-guide/overriding-layouts.md)).
- Overrides written for older versions may still use UIkit classes (`uk-*`), which TZ Portfolio 5 no longer loads. Replace them with the `tp-*` classes.

### Filters or "load more" don't work

- Open the browser console and look for JavaScript errors from other extensions.
- Some TZ Portfolio scripts use jQuery. Extensions that remove jQuery or load a second copy of it can break the grid and the filters.
- Disable JavaScript optimisation/merging plugins temporarily to find conflicts.

### A new add-on block doesn't show on the article page

Content add-ons are not added to existing Layouts automatically. Open **TZ Portfolio → Layouts**, edit your Layout, open the **Layout** tab and drag the add-on's element from the **Add-ons** group of the element library onto the page. See [Layout Builder](../styles-and-layouts/layout-builder.md).

### My TZ Portfolio+ content is not in TZ Portfolio 5

TZ Portfolio 5 has its own tables and does not read the TZ Portfolio+ data. Copy it with [Migrate from TZ Portfolio+](../getting-started/migrating-from-tz-portfolio-plus.md).

### Online installation of add-ons or styles fails

Your server must be allowed to connect to `tzportfolio.com` over HTTPS and PHP needs **cURL**. Otherwise download the package and install it with **Upload**.

### Where can I report a bug?

Search the [issue tracker](https://github.com/templaza/tz_portfolio/issues) first, then open a new issue with your Joomla, PHP and TZ Portfolio versions, the steps to reproduce and any error message. See [Support](./support.md).

## Active Now says it cannot verify your license

If **Active Now** answers *Unable to verify your license or your hosting provider has blocked outgoing connections*, update to TZ Portfolio 5.1.3 or newer and try again. Also check that the domain of the site (a subdomain counts as its own domain) is added in your License Manager on tzportfolio.com. See [Free version and Pro license](../administration/dashboard.md#free-version-and-pro-license).
