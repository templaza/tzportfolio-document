---
sidebar_position: 17.3
---

# SEO Schema (Content)

The **SEO Schema** add-on tells search engines what a project page is about, with structured data (JSON-LD, [schema.org](https://schema.org)). Visitors do not see it, so there is no element to place in the Layout Builder.

It uses what the article already has: title, meta description, image, category, tags, dates and language.

## Setting it up

1. Open **Addons → SEO Schema**.
2. Choose the **Type of Work** that fits most of your articles, and who made them.
3. Save and test an article page with the [Rich Results Test](https://search.google.com/test/rich-results) or the [Schema Markup Validator](https://validator.schema.org).

Structured data helps search engines understand a page. It does not promise a special result.

## Options

| Option | Default | Description |
| --- | --- | --- |
| **Type of Work** | Project (creative work) | What your articles are: *Project (creative work)*, *Artwork*, *Photograph*, *Software or website*, *Product* or *Article*. *None* adds no structured data about the work. |
| **Made by** | The company of this site | Or *The author of the article*. |
| **Company Name** | empty | Empty: the name of the site. |
| **Company Logo** | empty | |
| **Add Breadcrumb** | Yes | Adds the path to the page, unless the Breadcrumbs module of Joomla already does. |

You can set another **Type of Work** for a category or an article.

## Products

For the type *Product*, fill in **Price** and **Currency** in the options of the article. Write the price as a number with a point for decimals (`1250.00`) and the currency with three letters (`USD`, `EUR`, `VND`). The price must also be visible on the page, for example with a [Pricing](./pricing-field.md) field.
