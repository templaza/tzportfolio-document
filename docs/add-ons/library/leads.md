---
sidebar_position: 11.5
---

# Leads (Content)

The **Leads** add-on puts a **Request a quote** form on the page of a project and stores every request with a status, so no request is lost when an email is.

![The request form on the article page](/img/add-ons/leads.jpg)

## Setting it up

1. In the [Layout Builder](../../styles-and-layouts/layout-builder.md), add the **Leads** element to your Layout.
2. Open **Addons → Leads** and choose the fields of the form and who gets the email.
3. Send a test request from an article page and check that it arrives.

The form always asks for a name, an email address and a message. Phone, company, budget and consent are up to you.

## Following up

Go to **TZ Portfolio → Addons** and click **Data Manager** on the *Leads* row. You can search the leads and filter them by status. Open a lead to read the message, set its **Status** and write **Notes**, which only you and your team see.

![The list of leads in the Data Manager](/img/add-ons/leads-data-manager.png)

| Status | Suggested use |
| --- | --- |
| **New** | Nobody has answered yet. |
| **Contacted** | You have replied. |
| **Quoted** | The visitor has your offer. |
| **Won** / **Lost** | How it ended. |

**Export CSV** downloads the leads for a spreadsheet or another program.

Two other add-ons use the same list: requests about several projects from the [Shortlist](./shortlist.md), and messages of the [Form Builder](./form-builder.md).

## Options

Open **Addons → Leads**. **Show Request Form** and **Show as** can be overridden per category and per article.

| Option | Default | Description |
| --- | --- | --- |
| **Show Request Form** | Show | Show the form on the article page. |
| **Show as** | Button with a Dialog | A button that opens the form in a dialog, or *Form in the Page*. |
| **Heading** | empty | Also the text of the button. Empty: *Request a quote*. |
| **Text above the Form** | empty | |
| **Phone** | Optional | *Hide*, *Optional* or *Required*. |
| **Company** | Hide | *Hide*, *Optional* or *Required*. |
| **Budget** | Optional | *Hide*, *Optional* or *Required*. The form asks for a budget only when there are **Budget Choices**. |
| **Budget Choices** | empty | One per line, for example *Under $5,000*. |
| **Consent Text** | empty | With a text, the visitor has to tick a box before sending. Example: *I agree that my data is stored to answer my request.* |

The **Delivery** tab:

| Option | Default | Description |
| --- | --- | --- |
| **Email New Leads to** | Email of the Site (Global Configuration) | Or *Author of the Article*, *Other Addresses* or *Nobody*. The lead is stored in any case. |
| **Addresses** | empty | For *Other Addresses*. Separate several addresses with a comma. |
| **Use the Captcha of the Site** | Yes | Uses the **Default Captcha** of Joomla's Global Configuration. A hidden input also stops robots, and a visitor can send five requests in an hour. |
| **Keep Form Builder Messages** | Yes | Store messages sent with the Form Builder add-on as leads too. |

:::note
Leads are personal data. Delete the ones you no longer need, and mention the form in the privacy policy of your site.
:::
