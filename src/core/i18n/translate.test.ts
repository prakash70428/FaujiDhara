// Unit test (runs in Node, not in the app): npm test
/// <reference types="node" />
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { en } from './messages/en';
import { hi } from './messages/hi';
import { hinglish } from './messages/hinglish';
import { pickLocalized, translate } from './translate';

describe('dictionaries', () => {
  it('have the same keys in all three languages', () => {
    const keys = Object.keys(hinglish).sort();
    assert.deepEqual(Object.keys(en).sort(), keys);
    assert.deepEqual(Object.keys(hi).sort(), keys);
  });

  it('keep the same {placeholders} in every language', () => {
    const vars = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');
    for (const key of Object.keys(hinglish) as (keyof typeof hinglish)[]) {
      assert.equal(vars(en[key]), vars(hinglish[key]), `en ${key}`);
      assert.equal(vars(hi[key]), vars(hinglish[key]), `hi ${key}`);
    }
  });

  it('Hindi text is written in Devanagari', () => {
    // Tabs and titles must not fall back to Roman script by mistake.
    for (const key of ['tab.khet', 'tab.fasal', 'title.fasal', 'fasal.seasonsTitle'] as const) {
      assert.match(hi[key], /[ऀ-ॿ]/, key);
    }
  });
});

describe('translate', () => {
  it('fills placeholders', () => {
    assert.equal(translate('en', 'fasal.sectionStates', { count: 28 }), 'States (28)');
    assert.equal(translate('hi', 'fasal.sectionStates', { count: 28 }), 'राज्य (28)');
  });

  it('leaves unknown placeholders visible instead of crashing', () => {
    assert.equal(translate('hinglish', 'fasal.sectionStates'), 'Rajya ({count})');
  });
});

describe('pickLocalized', () => {
  it('falls back to Hinglish when a language is empty', () => {
    assert.equal(pickLocalized({ en: '', hi: 'नमस्ते', hinglish: 'Namaste' }, 'en'), 'Namaste');
  });
});
