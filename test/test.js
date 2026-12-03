'use strict';
const assert = require('assert');
const { gramsToCups, cupsToGrams, gramsPerCup } = require('../src/cooking');
const { meltValue } = require('../src/gold');
const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, a + ' != ' + b);

near(gramsToCups(200, 'all-purpose flour'), 1.6);
near(gramsToCups(250, 'granulated sugar'), 1.25);
near(cupsToGrams(0.5, 'honey'), 170);
near(gramsPerCup('all-purpose flour', 'metric'), 132.0860261790742, 1e-6);
near(meltValue(20, 'g', 14, 3600).value, 1350.3313558823754, 1e-6);
near(meltValue(20, 'g', 14, 3600, 80).offer, 1080.2650847059003, 1e-6);
near(meltValue(15, 'dwt', 14, 3600).grams, 23.3276076, 1e-9);
console.log('All tests passed');
