---
sidebar_position: 23
---

# Pricing (Extra Fields)

The **Pricing** add-on adds a **Pricing** field type: a price for each article, shown with a currency symbol and searched by a price range. Use it for real estate, cars, products or any portfolio where visitors filter by price.

## Creating a pricing field

1. Go to **TZ Portfolio → Fields → New** (see [Fields](../../custom-fields/fields.md)) and choose the **Type** *Pricing*.
2. Choose how visitors search with this field in **Search With**:
   - *Two lists* – a **Lowest price** and a **Highest price** list. Enter the prices to choose from in **Min Values** and **Max Values**, separated by commas: `10,20,30`.
   - *Slider* – a range slider from **Min Value** to **Max Value**.
3. Set how prices are written:
   - **Symbol Text** – the currency symbol, for example `$`, and **Symbol Placement** (*Before Numbers* or *After Numbers*),
   - **Decimal** – *None*, *Dot* or *Comma*, and **Digits after decimal**,
   - **Thousands Separator** – *None*, *Space*, *Dot* or *Comma*.
4. Assign the field to a field group and save.
5. Enter the price in each article.

Turn on **Advanced Search** in the field so that visitors can filter by price in the [Search](../../menu-items/search.md) view and the [TZ Portfolio - Filter](../../modules/tz-portfolio-filter.md) module.
