import { configureStore } from '@reduxjs/toolkit';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import gameReducer, {
  shuffleCards,
  flipCard,
  lockCards,
  increaseCount,
  setUser,
  removeUser,
} from './gameSlice';
import { addToScoreBoard, getScoreBoard, storage, CONSTANTS } from '../utils';

const createStore = () => configureStore({ reducer: { game: gameReducer } });
const getGame = (store) => store.getState().game;
const countFlipped = (store) =>
  getGame(store).cards.filter((card) => card.isFlipped).length;

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllTimers();
  localStorage.clear();
});

describe('shuffleCards', () => {
  test('uses 8 different flags, each on two cards', () => {
    const store = createStore();
    store.dispatch(shuffleCards());

    const codes = getGame(store).cards.map((card) => card.code);
    const uniqueCodes = new Set(codes);

    expect(uniqueCodes.size).toBe(8);
    uniqueCodes.forEach((code) => {
      expect(codes.filter((c) => c === code)).toHaveLength(2);
    });
  });

  test('shows all cards locked for 3 seconds, then hides them one by one', () => {
    const store = createStore();
    store.dispatch(shuffleCards());

    vi.advanceTimersByTime(2999);
    expect(countFlipped(store)).toBe(16);
    expect(getGame(store).cards.every((card) => card.isLocked)).toBe(true);

    vi.advanceTimersByTime(1);
    expect(countFlipped(store)).toBe(15);

    vi.runAllTimers();
    expect(countFlipped(store)).toBe(0);
    expect(getGame(store).isCompleted).toBe(false);
  });

  test('a restart cancels the timers of the old game', () => {
    const store = createStore();
    store.dispatch(shuffleCards());
    vi.advanceTimersByTime(3100);

    store.dispatch(shuffleCards());
    expect(vi.getTimerCount()).toBe(16);

    vi.advanceTimersByTime(2999);
    expect(countFlipped(store)).toBe(16);
  });
});

describe('lockCards', () => {
  test('completes the game on the last pair and saves the score once', () => {
    addToScoreBoard('slow player', 99);
    addToScoreBoard('fast player', 10);

    const store = createStore();
    store.dispatch(setUser('new player'));
    store.dispatch(shuffleCards());
    vi.runAllTimers();

    const { cards } = getGame(store);
    const codes = [...new Set(cards.map((card) => card.code))];

    codes.forEach((code, index) => {
      const pair = cards.filter((card) => card.code === code);

      pair.forEach((card) => {
        store.dispatch(increaseCount());
        store.dispatch(flipCard({ ...card, isFlipped: true }));
      });
      store.dispatch(lockCards(...pair));

      const isLastPair = index === codes.length - 1;
      expect(getGame(store).isCompleted).toBe(isLastPair);
      expect(getScoreBoard()).toHaveLength(isLastPair ? 3 : 2);
    });

    expect(getScoreBoard()).toEqual([
      { user: 'fast player', score: 10 },
      { user: 'new player', score: 16 },
      { user: 'slow player', score: 99 },
    ]);
  });
});

describe('user', () => {
  test('setUser and removeUser update localStorage', () => {
    const store = createStore();

    store.dispatch(setUser('tester'));
    expect(getGame(store).user).toBe('tester');
    expect(storage.get(CONSTANTS.USER)).toBe('tester');

    store.dispatch(removeUser());
    expect(getGame(store).user).toBe(null);
    expect(storage.get(CONSTANTS.USER)).toBe(null);
  });
});
