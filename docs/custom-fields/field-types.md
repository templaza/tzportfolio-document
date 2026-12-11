---
sidebar_position: 3
---

# Field Types

Field types are provided by **extrafields** add-ons. The core package includes six; more can be installed from the [Add-on Library](../add-ons/addon-library.md), and developers can [create their own](../developer-guide/create-an-extrafield-addon.md).

Global defaults for each type are set in **Addons → (field type) → Options**; most of them can also be set per field.

## Text

A single-line input.

| Option | Description |
| --- | --- |
| **Regex** | Validate the value: *Single Letter*, *Alphabetic string*, *Alpha numeric string*, *Single word*, *Integer*, *Decimal*, *Email address*, *Telephone number*, *URL*, *IP address* or **Custom regex**. |
| **Custom regex** | Your own JavaScript regular expression, e.g. `/^\d{4}$/` for a year. |
| **Size** | Width of the input in characters. |
| **Placeholder** | Hint text inside the empty input. |
| **Auto Suggest** | Suggest values already used in other articles while typing. |

## Textarea

Multi-line text, optionally with an editor.

| Option | Description |
| --- | --- |
| **Width**, **Height**, **Columns**, **Rows** | Size of the textarea. |
| **Use Editor in Backend** / **Backend Editor** | Use a WYSIWYG editor (e.g. TinyMCE) in the administrator. |
| **Use Editor in Frontend** / **Frontend Editor** | Use an editor in the front-end submission form. |
| **Groups can use frontend editor** | Access level allowed to use the front-end editor. |
| **Filter** | *None*, *Raw* or *Safe HTML* filtering of the saved value. |
| **Placeholder** | Hint text. |

## Dropdown List

A single choice from a list of options.

| Option | Description |
| --- | --- |
| **Size** | Number of visible rows. |
| **Search Type** | Input used in the advanced search: *Dropdown List*, *Multiple Select* or *Checkbox*. |

## Multiple Select

Several choices from a list.

| Option | Description |
| --- | --- |
| **Size** | Number of visible rows (default 5). |
| **Search Type** | *Multiple Select*, *Dropdown List* or *Checkbox* in the advanced search. |

## Radio

A single choice shown as radio buttons.

| Option | Description |
| --- | --- |
| **Bootstrap Style** | Display the options as a button group. |
| **Switcher** | Display as a Yes/No style switcher (for two options). |
| **Number Columns** | Arrange options in 1–7 columns, or *No Column* (inline). |
| **Search Type** | *Dropdown List*, *Multiple Select*, *Radio* or *Check box* in the advanced search. |

## Checkboxes

Several choices shown as checkboxes.

| Option | Description |
| --- | --- |
| **Number Columns** | Arrange the checkboxes in columns, or *No Column* (inline). |

## Options with images

For Dropdown List, Multiple Select, Radio and Checkboxes, each option in **Option field values** can carry an image. With **Show Field's Image** enabled (category or menu options), the option's image is displayed on the front-end — useful for icons such as *Wi-Fi*, *Parking* or software logos.
