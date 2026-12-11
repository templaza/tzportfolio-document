---
sidebar_position: 1
---

# Field Groups

A **Field Group** is a set of custom fields that belong together — for example *Project Details* (Client, Year, Role) or *Property* (Price, Bedrooms, Area). Every field belongs to at least one group (a field can be shared by several groups), and each article gets its fields from its group(s).

Manage groups in **Components → TZ Portfolio → Field Groups**.

![The Field Groups list](/img/custom-fields/field-groups-list.png)

## Creating a group

1. Click **New**.
2. Enter a **Title** and, optionally, a **Description**.
3. Set **Status** and **Access**.
4. Choose a **Field Ordering Type**:
   - **No Order** – fields keep their own ordering.
   - **Order By Field** – fields are sorted by field ordering, independent of their group.
   - **Order By Group** – fields are sorted group by group, then by field ordering inside each group.
5. Open the **Categories Assignment** tab and tick the categories that use this group (**Toggle All Selections** ticks them all).

   ![The Categories Assignment tab of a field group](/img/custom-fields/field-group-edit.png)
6. **Save & Close**.

## How an article gets its fields

1. If the article has a **Group Field** selected, that group is used.
2. Otherwise TZ Portfolio uses the group of each category the article belongs to (main and secondary). A category's group is set either in the category's **Group Field** option or from the group's **Categories Assignment** tab — both set the same link.

The fields of the group appear in the **Fields** sub-tab when you edit the article.

## Permissions

Each group has a **Permissions** tab. Use it to control who can create, edit or delete the group and, with **Edit Custom Field Value**, who can change values of its fields. See [ACL](../administration/acl.md).
