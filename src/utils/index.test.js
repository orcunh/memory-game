import { beforeEach, describe, expect, test } from 'vitest';

import { getScoreBoard, addToScoreBoard, getCountryName } from '.';

beforeEach(() => {
  localStorage.clear();
});

describe('getScoreBoard', () => {
  test('returns an empty list when nothing is saved', () => {
    expect(getScoreBoard()).toEqual([]);
  });

  test('returns an empty list when the saved data is broken', () => {
    localStorage.setItem('SCORE_BOARD', '{broken');
    expect(getScoreBoard()).toEqual([]);

    localStorage.setItem('SCORE_BOARD', '{"a":1}');
    expect(getScoreBoard()).toEqual([]);
  });

  test('addToScoreBoard replaces broken data with a new list', () => {
    localStorage.setItem('SCORE_BOARD', '{broken');
    addToScoreBoard('tester', 20);

    expect(getScoreBoard()).toEqual([{ user: 'tester', score: 20 }]);
  });
});

describe('getCountryName', () => {
  test('gives the country name in the chosen language', () => {
    expect(getCountryName('de', 'en')).toBe('Germany');
    expect(getCountryName('de', 'tr')).toBe('Almanya');
  });
});
