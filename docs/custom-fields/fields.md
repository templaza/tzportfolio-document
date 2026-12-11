---
sidebar_position: 2
---

# Fields

**Fields** (also called *extra fields*) store structured data on articles. Manage them in **Components → TZ Portfolio → Fields**.

## Creating a field

1. Click **New**.
2. Fill in the main settings:

| Setting | Description |
| --- | --- |
| **Title** | The label shown to editors and visitors. |
| **Fields Group** | The [Field Group(s)](./field-groups.md) the field belongs to (required). Select several groups to reuse one field in them. |
| **Type** | The field type, provided by an *extrafields* add-on — see [Field Types](./field-types.md). |
| **Option field values** | For types with options (dropdown, multiple select, radio, checkboxes): add one row per option with its text, value and optional image. |
| **Image** | An optional icon/image for the field, shown when **Show Field's Image** is enabled. |
| **Description** | Help text for the field. |
| **Status**, **Access** | Published state and who can see the field. |

3. Choose where the field is displayed:

| Setting | Default | Description |
| --- | --- | --- |
| **List View** | No | Show the field for each article in listings (Portfolio, Search, Date, Tag…). |
| **Details View** | Yes | Show the field on the Single Article page. |
| **Advanced Search** | No | Make the field searchable in the [Search](../menu-items/search.md) view and the [Filter module](../modules/tz-portfolio-filter.md). |

4. In **Basic** options:
   - **Required** – the field must be filled in when saving an article.
   - **Enable Search Link** – turn the value into a link to search results for that value, so visitors can click *Client: ACME* to see all ACME projects.
   - Type-specific options appear here too (e.g. regex validation for *Text*).
5. The **Preview** panel shows how the field input looks.
6. **Save & Close**.

## Displaying fields

- On the article page, place the **Fields** block in the [Layout Builder](../styles-and-layouts/layout-builder.md).
- In listings, enable **List View** on the field; the Portfolio item template prints list-view fields under the intro text.
- In the [Search](../menu-items/search.md) view and the [Filter module](../modules/tz-portfolio-filter.md), fields with **Advanced Search** become search inputs.

## Ordering fields

Drag fields in the Fields list to order them. How the ordering is combined with group ordering is set by **Field Ordering Type** on the group and **Field Group Order** in the [global configuration](../administration/global-configuration.md).

## Permissions

Each field has its own permissions, including **Edit Custom Field Value** and **Edit Custom Field Value Own**, so you can let authors fill in some fields but not others.
