import { createSlice } from '@reduxjs/toolkit';

import { generateCards, addToScoreBoard, storage, CONSTANTS } from '../utils';

export const gameSlice = createSlice({
  name: 'game',
  initialState: {
    user: storage.get(CONSTANTS.USER) || null,
    cards: null,
    clickCount: 0,
    isCompleted: false,
  },
  reducers: {
    setUser: (state, { payload }) => {
      storage.set(CONSTANTS.USER, payload);
      state.user = payload;
    },
    removeUser: (state) => {
      storage.remove(CONSTANTS.USER);
      state.user = null;
    },
    setCards: (state, { payload }) => {
      state.cards = payload;
    },
    flipCard: (state, { payload }) => {
      const index = state.cards?.findIndex((x) => x.id === payload.id) ?? -1;

      if (index === -1) return;

      const newCards = [...state.cards];
      newCards[index] = payload;

      if (state.clickCount > 0) {
        const index = newCards.findIndex((x) => x.isLocked === false);
        if (index === -1) {
          // all flags are matched
          state.isCompleted = true;
        }
      }

      state.cards = newCards;
    },
    increaseCount: (state) => {
      state.clickCount += 1;
    },
    resetGame: (state) => {
      state.clickCount = 0;
      state.isCompleted = false;
    },
  },
});

export const { setCards, setUser, removeUser, flipCard, increaseCount, resetGame } =
  gameSlice.actions;

export const user = (state) => state.game.user;
export const cardList = (state) => state.game.cards;
export const clickCount = (state) => state.game.clickCount;
export const isCompleted = (state) => state.game.isCompleted;

let timers = [];

export const shuffleCards = () => (dispatch) => {
  timers.forEach((timer) => clearTimeout(timer));

  const cards = generateCards();
  dispatch(setCards(cards));
  dispatch(resetGame());

  timers = cards.map((card, index) =>
    setTimeout(
      () => dispatch(flipCard({ ...card, isFlipped: false, isLocked: false })),
      3000 + index * 50
    )
  );
};

export const lockCards = (firstCard, secondCard) => (dispatch, getState) => {
  dispatch(flipCard({ ...firstCard, isFlipped: true, isLocked: true }));
  dispatch(flipCard({ ...secondCard, isFlipped: true, isLocked: true }));

  const { user, clickCount, isCompleted } = getState().game;
  if (isCompleted) addToScoreBoard(user, clickCount);
};

export default gameSlice.reducer;
