/**
 * Grams <-> cups conversions for common baking ingredients.
 * Weights are grams per 1 US customary cup (236.5882365 mL), spoon-and-level.
 * Source of cup sizes: NIST (US customary cup), FDA 21 CFR 101.9 (US legal cup).
 */
'use strict';

const CUP_ML = {
  us: 236.5882365,     // US customary cup
  legal: 240,          // US nutrition-label cup
  metric: 250,         // UK, Canada, Australia, New Zealand
  imperial: 284.130625 // older British recipes
};

const GRAMS_PER_US_CUP = {
  water: 236.6,
  'all-purpose flour': 125,
  'bread flour': 130,
  'whole wheat flour': 120,
  'almond flour': 96,
  cornstarch: 128,
  'granulated sugar': 200,
  'brown sugar (packed)': 220,
  'powdered sugar': 120,
  butter: 227,
  'vegetable oil': 218,
  honey: 340,
  'maple syrup': 313,
  'whole milk': 245,
  'rolled oats': 90,
  'uncooked rice': 185,
  'cocoa powder': 100,
  'chocolate chips': 170,
  'peanut butter': 258,
  raisins: 150
};

function gramsPerCup(ingredient, cup = 'us') {
  const g = GRAMS_PER_US_CUP[ingredient];
  if (g === undefined) throw new Error('Unknown ingredient: ' + ingredient);
  const ml = CUP_ML[cup];
  if (ml === undefined) throw new Error('Unknown cup size: ' + cup);
  return g * ml / CUP_ML.us;
}

function gramsToCups(grams, ingredient, cup = 'us') {
  return grams / gramsPerCup(ingredient, cup);
}

function cupsToGrams(cups, ingredient, cup = 'us') {
  return cups * gramsPerCup(ingredient, cup);
}

module.exports = { CUP_ML, GRAMS_PER_US_CUP, gramsPerCup, gramsToCups, cupsToGrams };
