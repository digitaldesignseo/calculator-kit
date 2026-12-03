# Calculator Kit

Small, dependency-free JavaScript helpers for two everyday calculations:

- **Cooking:** convert grams to cups and back for 20 common baking ingredients, with US, US legal, metric and imperial cup sizes.
- **Gold:** work out the melt value of gold from weight, karat and spot price, in grams, troy ounces, pennyweight, ounces or kilograms.

Every constant is documented and the test file checks the maths against exact values.

## Install

Copy the files from `src/` into your project, or clone the repo:

```bash
git clone https://github.com/digitaldesignseo/calculator-kit.git
```

## Usage

```js
const { gramsToCups, cupsToGrams } = require('./src/cooking');
const { meltValue } = require('./src/gold');

gramsToCups(200, 'all-purpose flour');            // 1.6 US cups
gramsToCups(200, 'all-purpose flour', 'metric');  // 1.514 metric cups
cupsToGrams(0.5, 'honey');                        // 170 g

meltValue(20, 'g', 14, 3600);
// { grams: 20, pureGrams: 11.667, value: 1350.33 }

meltValue(15, 'dwt', 18, 3600, 80);
// value at 18K, plus the offer at 80% of melt value
```

## Cup sizes

| Key | Volume | Used in |
|---|---|---|
| `us` | 236.59 mL | American recipes |
| `legal` | 240 mL | US nutrition labels (FDA) |
| `metric` | 250 mL | UK, Canada, Australia, New Zealand |
| `imperial` | 284.13 mL | Older British recipes |

## Gold units

| Key | Grams |
|---|---|
| `g` | 1 |
| `ozt` | 31.1034768 (troy ounce) |
| `dwt` | 1.55517384 (pennyweight) |
| `oz` | 28.349523125 (standard ounce) |
| `kg` | 1000 |

Purity is `karat / 24`, so 14K is 0.5833 and 18K is 0.75.

## Run the tests

```bash
node test/test.js
```

## Live calculators

If you want these as ready-made tools with step-by-step working, the same formulas power the free calculators on [All in Calculators](https://allincalculators.com/):

- [Grams to Cups Converter](https://allincalculators.com/grams-to-cups-conversion-calculator/)
- [Gold Price Calculator](https://allincalculators.com/gold-price-calculator/)

You can also embed a calculator on your own page. See [`examples/embed.html`](examples/embed.html).

## License

MIT
