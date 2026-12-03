/**
 * Gold melt value from weight, karat and spot price.
 * 1 troy ounce = 31.1034768 g exactly; 1 pennyweight = 1.55517384 g.
 */
'use strict';

const GRAMS_PER = {
  g: 1,
  ozt: 31.1034768,      // troy ounce
  dwt: 1.55517384,      // pennyweight
  oz: 28.349523125,     // standard (avoirdupois) ounce
  kg: 1000
};

function purityFromKarat(karat) {
  if (!(karat > 0 && karat <= 24)) throw new Error('Karat must be between 0 and 24');
  return karat / 24;
}

/**
 * @param {number} weight      amount of metal
 * @param {string} unit        'g' | 'ozt' | 'dwt' | 'oz' | 'kg'
 * @param {number} karat       e.g. 14 for 14K
 * @param {number} spotPerOzt  spot price per troy ounce of pure gold
 * @param {number} [payoutPct] optional buyer payout as % of melt value
 */
function meltValue(weight, unit, karat, spotPerOzt, payoutPct) {
  const grams = weight * GRAMS_PER[unit];
  if (Number.isNaN(grams)) throw new Error('Unknown unit: ' + unit);
  const value = grams * purityFromKarat(karat) * spotPerOzt / GRAMS_PER.ozt;
  const out = { grams, pureGrams: grams * purityFromKarat(karat), value };
  if (payoutPct !== undefined) out.offer = value * payoutPct / 100;
  return out;
}

module.exports = { GRAMS_PER, purityFromKarat, meltValue };
