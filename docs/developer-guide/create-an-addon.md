---
sidebar_position: 3
---

# Create an Add-on

This tutorial builds **Hello**, a small *content* add-on that adds a block to the Layout Builder and shows a message that editors can set per article. It follows the same structure as the core **Vote** add-on, so you can open `components/com_tz_portfolio/add-ons/content/vote` side by side as a reference.

## 1. File structure

```text
hello/
├── hello.xml                                  # manifest
├── services/
│   └── provider.php                           # registers the add-on in the DI container
├── src/
│   ├── Extension/Hello.php                    # the add-on class (events)
│   ├── Controller/DisplayController.php       # front-end controller
│   ├── Model/ArticleModel.php                 # model for the article view
│   └── View/Article/HtmlView.php              # view for the article view
├── tmpl/
│   └── article/default.php                    # HTML of the block
├── admin/
│   └── forms/views/article.xml                # extra options in the article form
└── language/
    └── en-GB/en-GB.tp_addon_content_hello.ini
```

The namespace of the add-on is `TemPlaza\Component\TZ_Portfolio\AddOn\Content\Hello` and is mapped to `src/`. Front-end MVC classes use the `Site` sub-namespace.

## 2. Manifest – `hello.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<extension version="4.1" type="tz_portfolio-addon" group="content" method="upgrade">
    <name>plg_content_hello</name>
    <author>Your Name</author>
    <creationDate>2026-12-01</creationDate>
    <copyright>Copyright (C) 2026 Your Company</copyright>
    <license>GNU General Public License version 2 or later</license>
    <version>1.0.0</version>
    <description>PLG_CONTENT_HELLO_XML_DESCRIPTION</description>

    <tpTargetPlatforms>
        <tpTargetPlatform name="com_tz_portfolio" version="4.*"/>
    </tpTargetPlatforms>

    <files>
        <folder addon="hello">services</folder>
        <folder>admin</folder>
        <folder>language</folder>
        <folder>src</folder>
        <folder>tmpl</folder>
    </files>

    <config>
        <fields name="params">
            <fieldset name="basic">
                <field name="default_message" type="text"
                       default="Hello from TZ Portfolio!"
                       label="PLG_CONTENT_HELLO_DEFAULT_MESSAGE_LABEL"/>
            </fieldset>
        </fields>
    </config>
</extension>
```

- `type="tz_portfolio-addon"` and `group` (`content`, `mediatype`, `extrafields`, `user`) are required.
- `<tpTargetPlatforms>` declares the TZ Portfolio versions the add-on supports.
- `<config>` defines the global options shown in **Addons → Hello**.

## 3. Service provider – `services/provider.php`

```php
<?php
defined('_JEXEC') or die;

use Joomla\CMS\Factory;
use Joomla\DI\Container;
use Joomla\DI\ServiceProviderInterface;
use Joomla\Event\DispatcherInterface;
use Joomla\CMS\MVC\Factory\MVCFactoryInterface;
use Joomla\CMS\Extension\Service\Provider\MVCFactory;
use TemPlaza\Component\TZ_Portfolio\Administrator\Library\Helper\AddonHelper;
use TemPlaza\Component\TZ_Portfolio\Administrator\Library\AddOn\AddOnInterFace;
use TemPlaza\Component\TZ_Portfolio\AddOn\Content\Hello\Extension\Hello;

return new class () implements ServiceProviderInterface {
    public function register(Container $container)
    {
        $container->registerServiceProvider(
            new MVCFactory('\\TemPlaza\\Component\\TZ_Portfolio\\AddOn\\Content\\Hello')
        );

        $container->set(
            AddOnInterFace::class,
            function (Container $container) {
                $addon = new Hello(
                    $container->get(DispatcherInterface::class),
                    (array) AddonHelper::getAddOn('content', 'hello')
                );
                $addon->setApplication(Factory::getApplication());
                $addon->setMVCFactory($container->get(MVCFactoryInterface::class));

                return $addon;
            }
        );
    }
};
```

## 4. Add-on class – `src/Extension/Hello.php`

```php
<?php
namespace TemPlaza\Component\TZ_Portfolio\AddOn\Content\Hello\Extension;

defined('_JEXEC') or die;

use TemPlaza\Component\TZ_Portfolio\Administrator\Library\AddOn\AddOn;

class Hello extends AddOn
{
    protected $autoloadLanguage = true;
}
```

That is all you need: the base `AddOn` class already

- registers the add-on as a **Layout Builder block** (`onAddContentType()` for the `content` group, titled with `PLG_CONTENT_HELLO_TITLE`),
- injects your option forms into article, category, menu item and module forms (`onContentPrepareForm()`),
- renders the block on the article page by running your MVC (`onContentDisplayArticleView()`).

Override or add event methods when you need more — see [Add-on Events](./addon-events.md).

## 5. Front-end MVC

`src/Controller/DisplayController.php`

```php
<?php
namespace TemPlaza\Component\TZ_Portfolio\AddOn\Content\Hello\Site\Controller;

defined('_JEXEC') or die;

use TemPlaza\Component\TZ_Portfolio\Administrator\Library\AddOn\AddOnController;

class DisplayController extends AddOnController
{
}
```

`src/Model/ArticleModel.php`

```php
<?php
namespace TemPlaza\Component\TZ_Portfolio\AddOn\Content\Hello\Site\Model;

defined('_JEXEC') or die;

use TemPlaza\Component\TZ_Portfolio\Administrator\Library\AddOn\AddOnItemModel;

class ArticleModel extends AddOnItemModel
{
    // getItem() returns the current article.
    // The 'params' state merges the add-on options with the article/category options.
}
```

`src/View/Article/HtmlView.php`

```php
<?php
namespace TemPlaza\Component\TZ_Portfolio\AddOn\Content\Hello\Site\View\Article;

defined('_JEXEC') or die;

use Joomla\CMS\MVC\View\HtmlView as BaseHtmlView;

class HtmlView extends BaseHtmlView
{
    protected $item;
    protected $params;

    public function display($tpl = null)
    {
        $this->item   = $this->get('Item');
        $this->params = $this->get('State')->get('params');

        parent::display($tpl);
    }
}
```

`tmpl/article/default.php`

```php
<?php
defined('_JEXEC') or die;

$message = $this->params->get('hello_message') ?: $this->params->get('default_message');

if (!$this->item || !$message) {
    return;
}
?>
<div class="tp-addon-hello alert alert-info">
    <?php echo $this->escape($message); ?>
</div>
```

TZ Portfolio does not load UIkit. The example uses Bootstrap's `alert` classes, which Cassiopeia and most Joomla templates provide. For layout, use the `tp-*` classes described in [Markup and CSS classes](./overriding-layouts.md#markup-and-css-classes).

The view name matches the TZ Portfolio view that triggers it (`article`, `portfolio`, `date`…), so add `View/Portfolio` and `tmpl/portfolio` if your block should also appear in listings.

## 6. Option forms

Files in `admin/forms/views/` are merged into TZ Portfolio forms:

| File | Merged into |
| --- | --- |
| `admin/forms/views/article.xml` | The article form (use `<fields name="attribs">`). |
| `admin/forms/views/category.xml` | The category form (use `<fields name="params">`). |
| `admin/forms/menus/<view>.xml` | The menu item form of a TZ Portfolio view, e.g. `admin/forms/menus/portfolio.xml` or `admin/forms/menus/date.xml`. Use `<view>_<layout>.xml` for another layout of the view. |
| `admin/forms/modules/<module>.xml` | The form of a TZ Portfolio module, e.g. `admin/forms/modules/mod_tz_portfolio.xml`. |

The older locations (`views/<view>/tmpl/<layout>.xml` for menu items and `modules/<module>/<module>.xml` for modules) are still read, but new add-ons should use `admin/forms/menus/` and `admin/forms/modules/`.

`admin/forms/views/article.xml`

```xml
<?xml version="1.0" encoding="utf-8"?>
<form>
    <fields name="attribs">
        <fieldset name="article">
            <fieldset name="article__hello" label="PLG_CONTENT_HELLO_OPTIONS_LABEL">
                <field name="hello_message" type="text"
                       label="PLG_CONTENT_HELLO_MESSAGE_LABEL"/>
            </fieldset>
        </fieldset>
    </fields>
</form>
```

Add-on forms can use the field types `tzpadding` (responsive padding), `tzmargin` (margin), `tzfont` (font), `tzgallery` (gallery manager) and `tzborderwidth` (border width). TZ Portfolio loads the form of an add-on by its full path, so two add-ons with the same name in different groups (for example the content and the media type *Video*) no longer get each other's form.

## Pages of an add-on

Since TZ Portfolio 5.1.0 an add-on can have its own pages with menu item types and short addresses:

- Menu item types of an add-on are found in `admin/forms/menus/` and also in `tmpl/<view>/<layout>.xml` of the add-on.
- The router class of an add-on is used when it implements `Joomla\CMS\Component\Router\RouterInterface`. TZ Portfolio then builds and parses the short addresses of the add-on's pages with it.

## 7. Language – `language/en-GB/en-GB.tp_addon_content_hello.ini`

```ini
PLG_CONTENT_HELLO="Hello"
PLG_CONTENT_HELLO_TITLE="Hello"
PLG_CONTENT_HELLO_XML_DESCRIPTION="Shows a message on the article page."
PLG_CONTENT_HELLO_DEFAULT_MESSAGE_LABEL="Default Message"
PLG_CONTENT_HELLO_OPTIONS_LABEL="Hello"
PLG_CONTENT_HELLO_MESSAGE_LABEL="Message"
```

Language files are named `<tag>.tp_addon_<group>_<name>.ini` and keys use the prefix `PLG_<GROUP>_<NAME>_`.

## 8. Package and install

1. Zip the **contents** of the `hello` folder so that `hello.xml` is at the root of the zip.
2. Go to **TZ Portfolio → Addons → Install / Update → Upload**, choose the zip and click **Upload & Install**.
3. Open your Layout and drag the **Hello** element from the **Add-ons** group of the [Layout Builder](../styles-and-layouts/layout-builder.md) onto the page.
4. Edit an article, fill in **Message** and view it on the front-end.

## Tips

- Load CSS/JS with the Web Asset Manager in your view (`$this->document->getWebAssetManager()`), as the Vote add-on does. Add-on files are served from `components/com_tz_portfolio/add-ons/<group>/<name>/`.
- To store data per article, use the generic `#__tz_portfolio_addon_data` table through `AddOnItemModel` / `AddOnAdminModel`, or your own tables created by an install SQL.
- Style your output with your own CSS or with the `tp-*` classes of TZ Portfolio (see [Overriding Layouts](./overriding-layouts.md#from-uikit-to-tp-classes)). UIkit is no longer loaded since TZ Portfolio 5.
- Media type add-ons extend the same `AddOn` class with `group="mediatype"`; they render in `onContentDisplayMediaType()` and provide the article form tab from `admin/tmpl/default.php`. See the core **Image** add-on.
- **Data Manager.** An add-on with its own records shows a **Data Manager** link when its `getDataManager()` returns an array, for example `['addon_view' => 'items']`. The add-on's admin model can check and shape a record before it is stored with `prepareSaveData(array $item, array $data)`, which returns the row to store or `false` (with `setError()`) to stop the save, and clean up what belongs to a record (files, for example) in `beforeDeleteData($table)`. Return `'toolbar' => false` in the array to hide the default **New / Edit / Delete** buttons when your manager is not a list of records. The Data Manager checks the form token and only lets an add-on change and delete its own records.
- Let users override your templates: see [Overriding Layouts](./overriding-layouts.md).

## Add-ons in modules

Since TZ Portfolio 5.0.1 add-ons also work in the TZ Portfolio modules that ship with the component (Articles, Carousel, Flex Grid, Infinite Carousel and Single Article). The article and menu item options are passed to the models of your add-on, so an add-on can read the options saved on an article or a menu item.

A module can ship its own add-on layout in:

```text
modules/<module>/tmpl/ado_<group>_<name>/<layout>.php
```

If the module has no such file, any `mod_tz_portfolio_*` module falls back to the layout of the add-on and to the module options defined for `mod_tz_portfolio`. An add-on therefore works in these modules without extra layouts.
