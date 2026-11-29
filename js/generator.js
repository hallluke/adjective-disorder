"use strict";

// ================================================================
// 1. SEEDING: a text seed always starts the same random sequence.
// ================================================================
function hashSeed(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  return function () {
    let value = (seed += 0x6d2b79f5);
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function withSeededRandom(seed, callback) {
  const originalRandom = Math.random;
  Math.random = mulberry32(hashSeed(seed));
  try {
    return callback(); // Synchronous: restores Math.random afterwards.
  } finally {
    Math.random = originalRandom;
  }
}

// ================================================================
// 2. TRACERY MODIFIERS
// ================================================================

function addIndefiniteArticle(text) {
  const phrase = String(text).trim();
  if (!phrase) return phrase;
  // Additional exception not handled by indefinite-article.js.
  const firstWord = phrase.match(/[A-Za-z]+/)?.[0] ?? "";
  const article = /^ukrainian$/i.test(firstWord) ? "a" : window.indefiniteArticle(phrase);
  return `${article} ${phrase}`;
}

function toTitleCase(text) {
  const value = String(text);
  const wordPattern = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;
  let previousWord = "";
  let previousEnd = 0;
  return value.replace(wordPattern, (word, offset) => {
    const separator = value.slice(previousEnd, offset);
    // Preserve lowercase suffixes attached to acronyms.
    const afterAcronymHyphen = /^[-‐‑–—]$/.test(separator) && /^[A-Z]{2,}$/.test(previousWord);
    previousWord = word;
    previousEnd = offset + word.length;
    // Preserve acronyms and existing internal capitalisation.
    const isAcronym = /^[A-Z]{2,}$/.test(word);
    const isMixedCase = /\p{Ll}.*\p{Lu}/u.test(word);
    if (afterAcronymHyphen || isAcronym || isMixedCase) {
      return word;
    }
    // Capitalise the first letter without changing the rest.
    return word[0].toLocaleUpperCase("en-GB") + word.slice(1);
  });
}

// ================================================================
// 3. GENERATION: one Tracery expansion for the entire edition.
// ================================================================
function generateEdition(seed) {
  return withSeededRandom(seed, () => {
    const grammar = tracery.createGrammar(zineGrammar);
    grammar.modifiers.a = addIndefiniteArticle;
    grammar.modifiers.title = toTitleCase;
    grammar.modifiers.json = (value) =>
      JSON.stringify(String(value).replaceAll("§", ",").replaceAll("¶", "."));

    // Tracery sets choose all connected words, phrase orders and answer.
    const output = grammar.flatten("#origin#");
    let edition;
    try {
      edition = JSON.parse(output);
    } catch (error) {
      console.error("Tracery produced invalid edition JSON:", output);
      throw new Error("Cannot parse generated edition", { cause: error });
    }

    // The edition is a regular JavaScript object from this point onward.
    edition.seed = seed;
    return edition;
  });
}
