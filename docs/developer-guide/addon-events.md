---
sidebar_position: 2
---

# Add-on Events

Add-ons react to events triggered by TZ Portfolio. Implement a public method with the event's name in your add-on's extension class (which extends `AddOn`). Events that return HTML have their results concatenated and stored in `$item->event`.

The `$context` argument is `com_tz_portfolio.<view>` (e.g. `com_tz_portfolio.article`, `com_tz_portfolio.portfolio`) or `module.<module_name>` / `modules.<module_name>` when called from a module.

## Registration events

| Event | Return | Purpose |
| --- | --- | --- |
| `onAddMediaType()` | `stdClass {value, text, special}` | Register a media type (implemented by `AddOn` for the `mediatype` group). |
| `onAddContentType()` | `stdClass {value, text}` or array | Register a block for the Layout Builder (implemented by `AddOn` for the `content` group). Return several objects to provide several blocks; use `name:layout` as `value` to point to a specific layout. |

The block title is read from the language key `PLG_<GROUP>_<NAME>_TITLE`.

## Form events

| Event | Purpose |
| --- | --- |
| `onContentPrepareForm($form, $data)` | Implemented by `AddOn`: injects the add-on's XML forms into article, category, menu item and module forms (see *Option forms* in [Create an Add-on](./create-an-addon.md#6-option-forms)). |
| `onMediaTypeDisplayArticleForm($data)` | Render the media type tab of the article form (from `admin/tmpl/default.php`). |
| `onAddFormBeforeArticleDescription($article)` / `onAddFormToArticleDescription($article)` / `onAddFormAfterArticleDescription($article)` | Add form elements before, in or after the description area of the article form. |
| `onContentValidateData($form, $data)` | Validate the add-on's data before saving. |
| `onContentAfterSave($context, $data, $isNew)` | Save the add-on's data. |
| `onContentAfterDelete($context, $table)` | Clean up when an article is deleted. |

## Display events

Triggered for each item in listings and on the article page.

| Event | Stored in | Typical use |
| --- | --- | --- |
| `onTPContentBeforePrepare`, `onTPContentPrepare`, `onTPContentAfterPrepare` | — | Modify the item before rendering. |
| `onContentPrepare` | — | Standard Joomla content preparation of the text. |
| `onContentDisplayMediaType($context, &$article, $params, $page, $layout)` | `onContentDisplayMediaType` | The media (only the add-on matching `$article->type` returns HTML). |
| `onContentDisplayArticleView($context, &$article, $params, $page, $layout)` | Layout Builder block | Render a content add-on block on the article page. |
| `onContentDisplayListView(...)` | `contentDisplayListView` | Output for the item in listings. |
| `onContentAfterTitle`, `onContentBeforeDisplay`, `onContentAfterDisplay` | `afterDisplayTitle`, `beforeDisplayContent`, `afterDisplayContent` | Standard positions around the content. |
| `onBeforeDisplayAdditionInfo`, `onAfterDisplayAdditionInfo` | `beforeDisplayAdditionInfo`, `afterDisplayAdditionInfo` | Before / after the information row (dates, author, hits…). The Vote add-on uses `onBeforeDisplayAdditionInfo`. |
| `onContentDisplayVote` | `contentDisplayVote` | Rating output. |
| `onContentDisplayCommentCount` | `contentDisplayCommentCountCount` | Comment counter. |
| `onContentDisplayAuthorAbout($context, $authorId, &$params, &$item, $page)` | `authorAbout` | The *About Author* block. |
| `onAlwaysLoadDocument($context)` | — | Add assets that are needed on every TZ Portfolio page. |

## Extra field events

| Event | Purpose |
| --- | --- |
| `onTPExtraFieldPreapare` | Prepare field values before display. *(Name spelled as in the core.)* |

## Add-on lifecycle and admin

| Event | Purpose |
| --- | --- |
| `onTPAddOnIsLoaded`, `onTPAddOnProcess` | Internal hooks when add-ons are loaded and processed. |
| `onAddOnDisplayManager($task)` | Render the add-on's **Data Manager** page. |
| `onAfterGetMenuTypeOptions(&$data, $object)` | Add menu item types provided by the add-on. |
| `onInstallerBeforeInstallation`, `onInstallerBeforeInstaller`, `onInstallerAfterInstaller` | Installer hooks. |
