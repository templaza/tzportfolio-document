---
sidebar_position: 4
---

# Create a Field Type

Field types are add-ons of the `extrafields` group. This example creates a **Color** field that uses the browser's color picker and shows a swatch on the front-end. The core **Text** add-on (`add-ons/extrafields/text`) is the reference implementation.

## File structure

```text
color/
├── color.xml
├── services/provider.php
├── src/Extension/Color.php
├── tmpl/
│   └── output.php                 # optional: front-end HTML
└── language/en-GB/en-GB.tp_addon_extrafields_color.ini
```

## Manifest – `color.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<extension version="4.1" type="tz_portfolio-addon" group="extrafields" method="upgrade">
    <name>plg_extrafields_color</name>
    <author>Your Name</author>
    <version>1.0.0</version>
    <description>PLG_EXTRAFIELDS_COLOR_XML_DESCRIPTION</description>
    <tpTargetPlatforms>
        <tpTargetPlatform name="com_tz_portfolio" version="4.*"/>
    </tpTargetPlatforms>
    <files>
        <folder addon="color">services</folder>
        <folder>language</folder>
        <folder>src</folder>
        <folder>tmpl</folder>
    </files>
    <config>
        <fields name="params">
            <fieldset name="basic">
                <field name="show_code" type="radio" default="1"
                       layout="joomla.form.field.radio.switcher"
                       label="PLG_EXTRAFIELDS_COLOR_SHOW_CODE_LABEL">
                    <option value="0">JNO</option>
                    <option value="1">JYES</option>
                </field>
            </fieldset>
        </fields>
    </config>
</extension>
```

Options in `<config>` appear both in **Addons → Color** (defaults) and in each field's **Basic** options.

## Service provider – `services/provider.php`

```php
<?php
defined('_JEXEC') or die;

use Joomla\DI\Container;
use Joomla\DI\ServiceProviderInterface;
use Joomla\CMS\MVC\Factory\MVCFactoryInterface;
use Joomla\CMS\Extension\Service\Provider\MVCFactory;
use TemPlaza\Component\TZ_Portfolio\Administrator\Library\Helper\AddonHelper;
use TemPlaza\Component\TZ_Portfolio\Administrator\Library\AddOn\AddOnInterFace;
use TemPlaza\Component\TZ_Portfolio\AddOn\Extrafields\Color\Extension\Color;

return new class () implements ServiceProviderInterface {
    public function register(Container $container)
    {
        $container->registerServiceProvider(
            new MVCFactory('\\TemPlaza\\Component\\TZ_Portfolio\\AddOn\\Extrafields\\Color')
        );

        $container->set(
            AddOnInterFace::class,
            function (Container $container) {
                $addon = new Color('', (array) AddonHelper::getAddOn('extrafields', 'color'));
                $addon->setMVCFactory($container->get(MVCFactoryInterface::class));

                return $addon;
            }
        );
    }
};
```

## Field class – `src/Extension/Color.php`

```php
<?php
namespace TemPlaza\Component\TZ_Portfolio\AddOn\Extrafields\Color\Extension;

defined('_JEXEC') or die;

use TemPlaza\Component\TZ_Portfolio\Administrator\Library\Common\ExtraFieldCommon;

class Color extends ExtraFieldCommon
{
    public function getInput($fieldValue = null, $group = null)
    {
        if (!$this->isPublished()) {
            return '';
        }

        $this->setAttribute('type', 'color', 'input');
        $this->setAttribute('class', 'form-control form-control-color', 'input');
        $this->setAttribute('value', !is_null($fieldValue) ? $fieldValue : (string) $this->value, 'input');

        return parent::getInput($fieldValue, $group);
    }
}
```

`ExtraFieldCommon` does the heavy lifting: saving values, required checks, search integration (`getSearchInput()`, `onSearch()`), list and detail output (`getListing()`, `getOutput()`), option values for multiple-choice types and field images. Override only what you need.

## Output template – `tmpl/output.php`

```php
<?php
defined('_JEXEC') or die;

// $value is extracted from the field variables.
if (!$value) {
    return;
}
$color = htmlspecialchars($value, ENT_COMPAT, 'UTF-8');
?>
<span class="tp-color-swatch"
      style="display:inline-block;width:1.25em;height:1.25em;border-radius:50%;background:<?php echo $color; ?>"></span>
<?php if ($this->params->get('show_code', 1)) : ?>
    <code><?php echo $color; ?></code>
<?php endif; ?>
```

Template files are looked up in this order (the first one found wins, later entries override earlier ones):

1. `tmpl/<file>.php` or `tmpl/core/<file>.php` of the add-on,
2. the style: `<style html path>/ado_extrafields_<type>/<file>.php`,
3. the Joomla template, when the Layout option `override_html_template_site` is enabled: `templates/<template>/html/com_tz_portfolio/ado_extrafields_<type>/<file>.php`.

Available files: `input.php` (admin/front-end form), `output.php` (details view), `searchinput.php` (search form).

## Control what the search reads

Since TZ Portfolio 5.1.0 the keyword search of the Portfolio and Search views, and the [Smart Search plugin](../add-ons/smart-search-plugin.md), look into the values of extra fields. A field class can decide which text they read by overriding two methods of `ExtraFieldCommon`:

| Method | What it does |
| --- | --- |
| `getSearchTexts($value)` | Receives the stored value and returns an array of strings that a visitor can find. Return an empty array when there is nothing to find. Return `null` (the default) to use the stored value without markup. |
| `getSearchColumn(string $column)` | Receives the column of the stored value and returns the SQL expression that holds its text for the keyword search. Return an empty string when the field has no text to find. The default returns the column. |

Override them when your field does not store plain text, for example when it stores an ID or JSON and the visitor reads something else.

## Language

```ini
PLG_EXTRAFIELDS_COLOR="Color"
PLG_EXTRAFIELDS_COLOR_TITLE="Color"
PLG_EXTRAFIELDS_COLOR_XML_DESCRIPTION="Provides a color picker field to Articles."
PLG_EXTRAFIELDS_COLOR_SHOW_CODE_LABEL="Show Color Code"
```

## Install and use

Zip the folder contents, install it in **Addons → Install / Update → Upload**, then create a field with **Type** = *Color*.
