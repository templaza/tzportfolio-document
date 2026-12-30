---
sidebar_position: 4
---

# TZ Portfolio Filter

**mod_tz_portfolio_filter** displays a search/filter form — keyword, category and custom fields — that sends visitors to the [Search](../menu-items/search.md) view.

You can publish the module on any page, also on pages outside TZ Portfolio such as the home page. In 5.1.2 and older it caused an error 500 there. Update to 5.1.3 or newer.

## Search box

| Option | Default | Description |
| --- | --- | --- |
| **Style** | Use Default | Layout used for rendering. |
| **Show Search Word** | Yes | Show the keyword input. |
| **Show Box Label** / **Box Label** | Yes | Label above the keyword input. |
| **Box Width** / **Box Text** | — | Width and placeholder of the input. |
| **Search Button** | Yes | Show a submit button. |
| **Search Button Icon** / **Icon** / **Icon Class** | No | Use an image or an icon class on the button. |
| **Button Text**, **Button Style**, **Button Width** | | Appearance of the button. **Button Style** uses Bootstrap button classes: *Default*, *Primary* (default), *Secondary*, *Danger* and *Link*. |
| **Search Button Inline** | No | Put the button on the same line as the input. |

## Category and fields

| Option | Default | Description |
| --- | --- | --- |
| **Show Category** / **Category Label** / **Show Category Label** | No | A category selector. |
| **Parent Cat. ID** / **Show Parent Root** | | Limit the selector to children of a category. |
| **Show Fields** / **Fields** | Yes | Custom fields to show as filters (fields need **Advanced Search** enabled). |
| **Show Group Title** | No | Group fields under their Field Group title. |
| **Set ItemID** | — | The Search menu item that displays the results. |

## Responsive configuration

**Column Large / Medium / Small / Extra Small** (*auto*, 1/1, 1/2, 1/3, 1/4, 1/6) and **Gutter** arrange the form inputs in columns.

**Advanced**: **Layout**, **Module Class**, **Caching**, **Cache Time**.
