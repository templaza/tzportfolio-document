---
sidebar_position: 9
---

# Form Builder (Content)

The **Form Builder** add-on adds a contact or inquiry form to the article page, built without code. Next to the form it can show the recipient's avatar, a short description and contact details, so visitors know who they write to. Submissions are sent by email.

## Using it in an article

1. Add the **Form Builder** element to your Layout in the [Layout Builder](../../styles-and-layouts/layout-builder.md).
2. Edit an article and open the **Form Builder** tab.
3. Optionally give the block a **Title** and style it.
4. Under **Email & Recipient Options**:
   - **Recipient Name**, **Recipient Description** and **Recipient Avatar** – shown next to the form.
   - **Extra Contact Infos** – lines such as a phone number, each with a **Contact Text** (for example `+1-234-555-6666`) and a **Contact Icon** (Font Awesome classes, for example `fa-thin fa-mobile`).
   - **Recipient Email** – where the messages are sent. Required: without it the form does not work.
   - **From Email** – the sender address. Your server must be able to send mail from it (see Joomla's **Global Configuration → Server → Mail Settings**).
   - **Email Headers**, **Email Subject** and **Email Body** – templates of the email. Write the **Field Name** of a form field between double curly braces to insert its value, for example `{{email}}` or `{{message}}`. `{{site-name}}` inserts the name of the site.
5. Under **Success & Error Message Options**, set the **Form Submit Success Message** and **Form Submit Failed Message**. Leave them empty for the default messages.
6. Under **Redirect, Security & Policy Options**:
   - **Enable Redirect** / **Redirect Url** – send visitors to another page after a successful submission.
   - **Enable Captcha** / **Captcha Type** – *default* (Joomla's default captcha), *reCaptcha* or *Invisible reCaptcha*. Enable Joomla's **Captcha - reCAPTCHA** plugin first.
7. Under **Button Options**, set the **Submit Class** (for example `btn btn-primary`) and **Padding** of the submit button.
8. Under **Form Builder Items**, click **Add Item** for each field:
   - the type: *Text*, *Email*, *Phone*, *Textarea*, *Radio*, *Checkbox*, *Select* or *Date*,
   - **Field Label** and **Field Name** – the name in lowercase with hyphens, no spaces (for example `first-name`). It must match the name used in the email templates,
   - **Field Place Holder** for text fields, **Field Options** for radio, checkbox and select fields,
   - **Field Required**,
   - the width of the field on each screen size: **Column Large**, **Column Medium**, **Column Small** and **Column Extra small** (*1/1*, *1/2*, *1/3*, *1/4* or *1/6* of the row).
9. Save.

The default email templates use the fields `first-name`, `last-name`, `email`, `subject` and `message`. Create fields with these names, or change the templates.

## Options

Open **Addons → Form Builder**.

| Option | Default | Description |
| --- | --- | --- |
| **Show Form Builder** | Show | Show the form on the article page. Can be overridden per category and per article. |
