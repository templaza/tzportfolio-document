---
sidebar_position: 5
---

# Create a Style

A Style packages the design of TZ Portfolio: SCSS, optional template overrides for add-ons, a `template.php` that runs on every TZ Portfolio page, language files and a preview image. The core **System** style (`components/com_tz_portfolio/styles/system`) is the best starting point.

## File structure

```text
mystyle/
├── template.xml               # manifest
├── template.php               # runs on every TZ Portfolio page (assets, inline JS…)
├── template_preview.png       # thumbnail shown in Styles and the online catalogue
├── scss/
│   ├── style.scss             # entry point, compiled automatically
│   ├── _variables.scss
│   └── _custom.scss
├── html/
│   └── com_tz_portfolio/
│       └── default/           # one folder per sub-layout (the Layout's "Layout" option)
│           └── article/
│               └── ado_content_vote/default.php   # example add-on template override
├── js/
├── images/
└── language/
    └── en-GB/en-GB.tpl_mystyle.ini
```

## Manifest – `template.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<extension version="4.1" type="tz_portfolio-style" method="upgrade">
    <name>mystyle</name>
    <version>1.0.0</version>
    <creationDate>2026-12-01</creationDate>
    <author>Your Name</author>
    <license>GNU General Public License version 2 or later</license>
    <description>TPL_MYSTYLE_XML_DESCRIPTION</description>

    <tpTargetPlatforms>
        <tpTargetPlatform name="com_tz_portfolio" version="4.*"/>
    </tpTargetPlatforms>

    <files>
        <folder>html</folder>
        <folder>images</folder>
        <folder>js</folder>
        <folder>language</folder>
        <folder>scss</folder>
        <filename>template.php</filename>
        <filename>template.xml</filename>
        <filename>template_preview.png</filename>
    </files>

    <config>
        <fields name="params">
            <fieldset name="basic">
                <field name="use_single_layout_builder" type="radio" default="1"
                       layout="joomla.form.field.radio.switcher"
                       label="COM_TZ_PORTFOLIO_USE_SINGLE_LAYOUT_BUILDER_LABEL">
                    <option value="0">JNO</option>
                    <option value="1">JYES</option>
                </field>
                <field name="load_style" type="radio" default="1"
                       layout="joomla.form.field.radio.switcher"
                       label="TPL_MYSTYLE_LOAD_STYLE_LABEL">
                    <option value="0">JNO</option>
                    <option value="1">JYES</option>
                </field>
            </fieldset>
        </fields>
    </config>
</extension>
```

The options in `<config>` become the options of every [Layout](../styles-and-layouts/layouts.md) based on the style. The `<name>` is the folder name of the style.

## SCSS

`scss/style.scss` is the entry point. TZ Portfolio compiles it with scssphp and registers the result as the asset `com_tz_portfolio.style.<name>` from `media/com_tz_portfolio/css/style/<name>/style-<hash>.css`. The file is recompiled automatically whenever one of your SCSS files changes — there is no build step.

```scss
// scss/style.scss
@import "variables";

/* Import the core TZ Portfolio styles */
@import '../../../scss/style';

@import "custom";
```

Values stored in the Layout's `colors` option are passed to the compiler as SCSS variables, so you can expose color pickers in `<config>` and use them in your SCSS.

## `template.php`

`template.php` is executed on every TZ Portfolio page that uses the style. `$this` is the document and `$this->params` holds the Layout options. Use it to add assets:

```php
<?php
defined('_JEXEC') or die;

use TemPlaza\Component\TZ_Portfolio\Administrator\Library\TZ_PortfolioUri;

$wa = $this->getWebAssetManager();
$wa->registerAndUseScript(
    'com_tz_portfolio.style.mystyle.script',
    TZ_PortfolioUri::root(true) . '/styles/mystyle/js/script.js',
    ['version' => 'auto'],
    ['defer' => true]
);
```

## Markup

TZ Portfolio does not load UIkit. Every TZ Portfolio page loads the `com_tz_portfolio.layout` preset, so you can use its `tp-*` grid, row, card and visibility classes in your templates and style them in your SCSS. See [Markup and CSS classes](./overriding-layouts.md#markup-and-css-classes).

## Templates

- **Article page** – arranged with the Layout Builder; ship a [preset](../styles-and-layouts/presets.md) with a good default arrangement.
- **Component views** – override any file of a front-end view in `html/com_tz_portfolio/<layout>/<view>/<file>.php`, for example `html/com_tz_portfolio/default/portfolio/default_item.php` (TZ Portfolio 5.0.1 or newer). See [Overriding Layouts](./overriding-layouts.md#1-component-views).
- **Add-on templates** – override any add-on view in `html/com_tz_portfolio/<layout>/<view>/ado_<group>_<name>/<file>.php`, and field types in `html/com_tz_portfolio/<layout>/ado_extrafields_<type>/<file>.php`. See [Overriding Layouts](./overriding-layouts.md).
- **Sub-layouts** – create several folders under `html/com_tz_portfolio/` (e.g. `default`, `classic`) to let users switch between variations with the Layout's **Layout** option.

## Language

Name language files `<tag>.tpl_<name>.ini` (or the legacy `<tag>.tp_style_<name>.ini`) in `language/<tag>/`. They are loaded automatically.

## Package and install

Zip the contents of the style folder (with `template.xml` at the root), then install it from **TZ Portfolio → Styles → Install / Update → Upload**. A Layout is created for the new style; open it, build the article page and save a preset.

## Layout name of a style

When a style's layout was never saved in the admin, TZ Portfolio takes its name from the style's `config/default.json`. The name is used for the `<layout>` folder in `components/com_tz_portfolio/styles/<style>/html/com_tz_portfolio/<layout>/<view>/`.
