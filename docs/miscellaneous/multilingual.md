---
sidebar_position: 2
---

# Multilingual Sites

TZ Portfolio works with Joomla's core multilingual system.

## Content

1. Set up Joomla multilingual as usual: install languages, publish **Content Languages**, enable the **System - Language Filter** plugin and create one home menu per language.
2. Give every article and category a **Language**. Use *All* for content that should appear in every language.
3. With **Associations** enabled (**System - Language Filter → Item Associations**), the article and category forms get an **Associations** tab to link translations together. The language switcher then jumps between translated items.
4. Create Portfolio menu items per language and select the categories of that language.

## Interface translation

TZ Portfolio ships with English (`en-GB`) language files. To translate it, copy the `en-GB` files of each part to your language tag, translate the strings and install them in the folders below. To share a translation or ask whether one exists, join the [TZ Portfolio Discord server](https://discord.gg/j7gNY7d5kv). Language files are installed per part:

| Part | Files |
| --- | --- |
| Component (admin) | `administrator/language/<tag>/com_tz_portfolio.ini`, `.sys.ini` |
| Component (site) | `language/<tag>/com_tz_portfolio.ini` |
| Add-ons | `components/com_tz_portfolio/add-ons/<group>/<name>/language/<tag>/<tag>.tp_addon_<group>_<name>.ini` |
| Styles | `components/com_tz_portfolio/styles/<name>/language/<tag>/<tag>.tpl_<name>.ini` |
| Modules | in each module's `language/<tag>/` folder |

To change a single string, use Joomla's **System → Language Overrides** — overrides survive updates.

## Right-to-left languages

TZ Portfolio rows and grids use CSS flexbox and grid, which follow the text direction of the page, so columns run from right to left in RTL languages. Make sure your Joomla template loads its RTL stylesheet for RTL languages.
