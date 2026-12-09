// Unit test (runs in Node, not in the app): npm test
/// <reference types="node" />
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { formatMonths } from '../domain/format';
import { stagesFor } from '../domain/growth';
import type { Month } from '../domain/types';

import { monthLabel, plantNames } from './labels';
import { PLANTS_BY_ID } from './plants';

const plant = (id: string) => PLANTS_BY_ID.get(id)!;

describe('formatMonths in each language', () => {
  const run = (months: Month[], lang: 'en' | 'hi' | 'hinglish', allYear = 'All year') =>
    formatMonths(months, (m) => monthLabel(m, lang), allYear);

  it('groups consecutive months into ranges', () => {
    assert.equal(run([10, 11, 12], 'en'), 'Oct–Dec');
    assert.equal(run([2, 6], 'hinglish'), 'Feb, Jun');
    assert.equal(run([10, 11, 12], 'hi'), 'अक्टूबर–दिसंबर');
  });

  it('uses the caller text for all 12 months', () => {
    const all = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as Month[];
    assert.equal(run(all, 'hi', 'साल भर'), 'साल भर');
  });
});

describe('plantNames', () => {
  it('leads with the name in the app language', () => {
    const tomato = plant('tomato');
    assert.deepEqual(plantNames(tomato, 'hinglish'), { primary: 'Tamatar', secondary: 'Tomato' });
    assert.deepEqual(plantNames(tomato, 'en'), { primary: 'Tomato', secondary: 'Tamatar' });
    assert.deepEqual(plantNames(tomato, 'hi'), { primary: 'टमाटर', secondary: 'Tomato' });
  });
});

describe('growth stages carry data, not text', () => {
  it('seasonal crops have four named stages', () => {
    assert.deepEqual(
      stagesFor(plant('tomato')).map((s) => s.kind),
      ['seedling', 'vegetative', 'flowering', 'harvest'],
    );
  });

  it('perennials end with a mature stage that knows its age', () => {
    const stages = stagesFor(plant('mango'));
    const last = stages[stages.length - 1]!;
    assert.equal(last.kind, 'mature');
    assert.ok((last.years ?? 0) > 1);
    assert.ok(stages.slice(0, -1).every((s) => s.kind === 'years' && typeof s.years === 'number'));
  });
});
