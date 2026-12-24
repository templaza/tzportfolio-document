---
sidebar_position: 8
---

# Web Services (REST API)

Since TZ Portfolio 5.1.0 the plugin **Web Services - TZ Portfolio** adds TZ Portfolio to Joomla's REST API. Apps and automations can read and write articles, categories and tags, and read extra fields and field groups.

## Set up

1. Make sure **Web Services - TZ Portfolio** (group *Web Services*) is enabled in **System → Manage → Plugins**. Joomla's *API Authentication - Token* plugin must be enabled too.
2. In **Options → Permissions** (or **ACL → Component**), allow **Use Web Services** for the user groups that may use the API. This permission only opens the API: what a user may create, edit and delete still depends on the other [permissions](../administration/acl.md).
3. Create a Joomla API token for the user (user profile → **Joomla API Token**).
4. Send the token in each request, for example with the header `X-Joomla-Token: <token>`.

## Endpoints

All endpoints are below `/api/index.php/v1/tz_portfolio`. Responses use the JSON:API format of Joomla.

| Resource | Path | Methods |
| --- | --- | --- |
| Articles | `/articles`, `/articles/:id` | GET, POST, PATCH, DELETE |
| Categories | `/categories`, `/categories/:id` | GET, POST, PATCH, DELETE |
| Tags | `/tags`, `/tags/:id` | GET, POST, PATCH, DELETE |
| Extra fields | `/fields`, `/fields/:id` | GET |
| Field groups | `/fieldgroups`, `/fieldgroups/:id` | GET |

Lists accept `filter[...]` and `list[ordering]` / `list[direction]` parameters. For articles the filters are `search`, `state`, `category`, `tag`, `featured`, `author`, `type`, `language`, `modified_start` and `modified_end`; articles can be ordered by `id`, `title`, `created`, `modified`, `publish_up`, `ordering`, `hits` or `priority`.

```bash
curl -H "X-Joomla-Token: YOUR_TOKEN" \
     "https://example.com/api/index.php/v1/tz_portfolio/articles?filter[state]=1"
```

## Behavior to know

- **New items are unpublished.** A new article is unpublished unless the request sends a state, and only users who may change the state can set it.
- **PATCH changes only what you send.** Values that are not in the request keep their current value.
- **Trash before delete.** An item has to be in the trash before it can be deleted.
- **Extra fields** are set by the id or the title of a field of the field group of the article's category. Read `/fields` to see which values an article takes.
- Visitors without edit rights only see what the site shows, plus their own articles.
- Errors say what is wrong, for example an invalid value, an extra field the category does not have, a category that still has articles or categories in it, or a tag whose title or alias exists already.
- Media of an article can not be changed through the web services in every case (for example image galleries); an error names the medium.
