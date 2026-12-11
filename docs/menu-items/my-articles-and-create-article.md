---
sidebar_position: 7
---

# My Articles & Create Article

TZ Portfolio lets registered users submit and manage portfolio items from the front-end — ideal for member directories, agencies with several designers, or community galleries.

## Create Article

The **Create Article** menu item shows the submission form. It contains the same tabs as in the administrator (content, media type, fields, add-on tabs) limited to what the user is allowed to do.

| Option | Description |
| --- | --- |
| **TZ Portfolio Layout** | Layout used for the form page. |
| **Default Category** | Force new articles into one category instead of letting the user choose. |
| **Choose a Category** | The category used when **Default Category** is *Yes*. |
| **Submission/Cancel Redirect** | Menu item to open after saving or cancelling. |
| **Custom Redirect on Cancel** / **Cancel Redirect** | A different menu item after cancelling. |

Set the menu item **Access** to *Registered* so only logged-in users see it.

## My Articles

The **My Articles** menu item lists the articles created by the logged-in user, with their status, and links to edit or delete them (depending on permissions).

- **Default Filter** – the article status shown when the page opens.

## Permissions and approval

Use [ACL](../administration/acl.md) to define what users can do:

- **Create** on a category lets users submit to it.
- **Edit Own**, **Edit State Own** and **Delete Own** let users manage their own items.
- Users without **Approve Article** submit items as pending; an editor approves or rejects them in **TZ Portfolio → Articles**. Rejected items get a reason the author can read.
- **Edit Custom Field Value Own** controls whether users can fill in custom fields.
