// Unit test (runs in Node, not in the app): npm test
/// <reference types="node" />
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { STATES } from './states';
import { matchesState, stateText } from './statesText';

const byId = (id: string) => STATES.find((s) => s.id === id)!;

describe('matchesState (search in any language)', () => {
  it('finds Punjab by English, Hindi and partial name', () => {
    const punjab = byId('punjab');
    for (const q of ['Punjab', 'punj', 'पंजाब']) assert.ok(matchesState(punjab, q), q);
  });

  it('finds by region in English and Hindi', () => {
    const kerala = byId('kerala');
    assert.ok(matchesState(kerala, 'South'));
    assert.ok(matchesState(kerala, 'दक्षिण'));
    assert.ok(!matchesState(kerala, 'North-East'));
  });

  it('finds Delhi by its Hinglish name "Dilli"', () => {
    assert.ok(matchesState(byId('delhi'), 'dilli'));
  });
});

describe('stateText', () => {
  it('gives every state a Devanagari name', () => {
    for (const s of STATES) assert.match(stateText(s).name.hi, /[ऀ-ॿ]/, s.id);
  });
});
