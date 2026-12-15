---
sidebar_position: 3
---

# Layout Builder

The **Layout Builder** arranges the parts of the article page with drag and drop. You find it in the **Layout** tab of each [Layout](./layouts.md) (**TZ Portfolio → Layouts → Edit → Layout**). The builder is used when **Use Single Layout Builder** is *Yes* in the Layout options; otherwise the style's own article template is used.

TZ Portfolio 5 comes with a new builder: an element library with search, drag and drop, columns resized by dragging, widths per screen size, a settings panel, a layers tree, undo/redo, keyboard shortcuts, JSON import/export and a dark mode that follows the administrator's color scheme.

{/* TODO: screenshot of the TZ Portfolio 5 Layout Builder (library, canvas and settings panel) */}

## The screen

The builder has three areas:

- **Elements and layers** (left) – the **Elements** library and the **Layers** tree. Use **Search elements** to find an element by name. Elements that are already on the page are marked *Already in the layout*.
- **The page** (center) – the rows, columns and elements of the article page. Click a row, column or element to select it.
- **Settings** (right) – the settings of the selected row, column or element. With nothing selected it shows *Click a row, column or element on the page to change its settings.*

The toolbar above the page has **Undo** and **Redo**, the **screen size** buttons (**XS**, **S**, **M**, **L**, **XL**) and **View or paste layout JSON**.

## Rows, columns and elements

The article page is built from **rows**. Each row contains **columns**, and each column holds one or more **elements** (the title, the media, the text, an add-on…). A column can also hold an **inner row** with its own columns.

To build the page:

1. To start an empty layout, pick a row preset (**1 column**, **2 columns**, **3 columns**, **4 columns**, **2/3 + 1/3**, **1/3 + 2/3**, **3/4 + 1/4** or **1/4 + 1/4 + 1/2**), or drag any element onto the page.
2. Drag an element from the library onto a column, or click it to add it. Drop it between rows to create a **New row with this element**.
3. Drag a row by its handle (**Drag to move row**) or a column by its handle to move it.
4. Drag the edge of a column (**Drag to resize**) to change its width for the screen size you are editing.
5. Use **Add column** and **Add inner row** to extend a row or a column.

The selected item has buttons to **Duplicate**, **Move up / down**, **Delete** and **Select parent**.

## Elements

The library groups the elements in three groups:

| Group | Elements |
| --- | --- |
| **Content** | **Title**, **Media** (the article's image, gallery, video, audio or quote from its media type add-on), **Introtext**, **Fulltext**, **Fields** (custom fields with **Details View** enabled), **Tags**, **About Author** (from the [Profile add-on](../add-ons/user-profile.md)), **Icons** (print and email), **Project Link**, **Related Article**. |
| **Article info** | **Created Date**, **Published Date**, **Modified Date**, **Author**, **Category**, **Parent Category**, **Hits**. |
| **Add-ons** | One element for each enabled content add-on, for example **Vote**. |

An element is only output when it has content and when its *Show …* option is enabled in the category or article [Article View Options](../administration/categories.md#options).

## Screen sizes

Every width and every *Hide on* setting can differ per screen size. The screen size buttons switch the size you are editing:

| Button | Screen | From |
| --- | --- | --- |
| **XS** | Mobile | below 640 px |
| **S** | Small | 640 px |
| **M** | Medium | 960 px |
| **L** | Large | 1200 px |
| **XL** | X-Large | 1600 px |

Smaller screens pass their width up: a width set on **M** is also used on **L** and **XL** until you set another one there. A column that has no width of its own shows *Width inherited from a smaller screen*.

## Row settings

| Setting | Description |
| --- | --- |
| **Name** | Only shown in the builder, and used for the row's default HTML id (e.g. *Header*). |
| **Columns on** | Apply a column preset to the row for the current screen size. |
| **Container** | Wrap the row in a container: *None*, *Small*, *Default*, *Large*, *X-Large* or *Full width*. |
| **Column gap** | Space between the columns: *Default*, *Small*, *Medium*, *Large* or *None*. |
| **Vertical alignment** | Align the columns at the *Top*, *Middle* or *Bottom*. |
| **Equal column height** | Give all columns of the row the same height. |
| **Visibility → Hide on** | Pick the screen sizes where the row should not show. |
| **Style** | **Background**, **Text colour**, **Link** and **Link hover** colors, **Margin** and **Padding**. |
| **Advanced** | **HTML id** and **CSS class** of the row. |

## Column settings

| Setting | Description |
| --- | --- |
| **Width per screen size** | The column width for each screen size: a fraction (1/6, 1/5, 1/4, 1/3, 2/5, 1/2, 3/5, 2/3, 3/4, 4/5, 5/6 or *Full*), *Auto* (as wide as its content), *Fill* (the remaining space) or a fixed width. *Same as* a smaller screen keeps the inherited width. Tip: drag the column edge on the page. |
| **Arrange elements** | *Stacked* (one under the other) or *In a line*. *In a line* suits article info such as date, author and hits. |
| **Visibility → Hide on** | Pick the screen sizes where the column should not show. |
| **Advanced** | **CSS class** of the column. |

## Element settings

| Setting | Description |
| --- | --- |
| **Shows** | The element type. |
| **Add-on layout** | For add-on elements: the add-on layout to use. Leave empty to use the add-on's default layout. |
| **Visibility → Hide on** | Pick the screen sizes where the element should not show. |
| **Advanced** | **CSS class** of the element. |

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Z</kbd> | Undo |
| <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Y</kbd> or <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>Z</kbd> | Redo |
| <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>D</kbd> | Duplicate the selected item |
| <kbd>Delete</kbd> or <kbd>Backspace</kbd> | Delete the selected item |
| <kbd>Alt</kbd> + arrow keys | Move the selected item up or down |
| <kbd>Esc</kbd> | Select the parent of the selected item |

The shortcuts do not apply while you are typing in a field.

## Import and export (JSON)

Click **View or paste layout JSON** to see the layout as JSON. Use **Copy** to copy it, for example to reuse it on another site, or paste a layout and click **Apply** to replace the current one. The builder accepts both the old (v1) format of earlier TZ Portfolio versions and the new (v2) format.

Layouts saved by an older version are converted when you open them. The builder then shows *This layout was converted from the old format. Check it, then save to keep the new format.*

## On the front-end

Rows get the class `tp-row` (plus `tp-gap-*`, `tp-row--middle`/`--bottom` and `tp-row--match` from their settings), containers `tp-container` and `tp-container-*`, and column widths become `tp-w-*` classes with a screen size suffix (for example `tp-w-1-2@m` for half width from 960 px up). *Hide on* adds `tpp-hidden-<size>` classes (`tpp-hidden-xs`, `tpp-hidden-m`…), each of which hides the item on that screen size only. These classes come from TZ Portfolio's own layout layer, which replaces UIkit since TZ Portfolio 5. See [Overriding Layouts](../developer-guide/overriding-layouts.md#from-uikit-to-tp-classes).

## Example: a classic case-study page

1. Row 1 – one column, *Full*, **Media**.
2. Row 2 – one column, *Full*, **Title**.
3. Row 3 – one column with **Arrange elements** set to *In a line*: **Category**, **Created Date**, **Hits**.
4. Row 4 – the preset **2/3 + 1/3**: **Fulltext** on the left, **Fields** and **Project Link** on the right. Below 960 px both columns are full width.
5. Row 5 – one column, *Full*, **Related Article**.

Save the Layout and open an article on the front-end to see the result. You can save this arrangement as a [preset](./presets.md) to reuse it.
