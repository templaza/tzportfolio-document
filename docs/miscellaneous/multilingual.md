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

Language packs for TZ Portfolio are translated by the community on [Transifex](https://www.transifex.com/templaza-com/tz-portfolio). Language files are installed per part:

| Part | Files |
| --- | --- |
| Component (admin) | `administrator/language/<tag>/com_tz_portfolio.ini`, `.sys.ini` |
| Component (site) | `language/<tag>/com_tz_portfolio.ini` |
| Add-ons | `components/com_tz_portfolio/add-ons/<group>/<name>/language/<tag>/<tag>.tp_addon_<group>_<name>.ini` |
| Styles | `components/com_tz_portfolio/styles/<name>/language/<tag>/<tag>.tpl_<name>.ini` |
| Modules | in each module's `language/<tag>/` folder |

To change a single string, use Joomla's **System → Language Overrides** — overrides survive updates.

## Right-to-left languages

TZ Portfolio's rows and grids use flexbox, so the order of the columns follows the direction of the page (`dir="rtl"`). Make sure your Joomla template loads its RTL stylesheet for RTL languages. A few details of the component stylesheet, such as the border of a quote, are styled for left-to-right; adjust them in your template's CSS if needed.
