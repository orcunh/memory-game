export const CONSTANTS = { USER: 'USER', SCORE_BOARD: 'SCORE_BOARD' };

const FLAG_POOL = [
  'jp', // Japan
  'ca', // Canada
  'tr', // Turkey
  'ch', // Switzerland
  'cn', // China
  'us', // United States
  'gb', // United Kingdom
  'de', // Germany
  'fr', // France
  'it', // Italy
  'se', // Sweden
  'ua', // Ukraine
  'gr', // Greece
  'ar', // Argentina
  'br', // Brazil
  'jm', // Jamaica
  'in', // India
];

const FLAGS_PER_GAME = 8;

const shuffle = (items) => {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [result[i], result[randomIndex]] = [result[randomIndex], result[i]];
  }

  return result;
};

export const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// Picks 8 random flags and creates two cards for each, in a random order.
export const generateCards = () => {
  const flags = shuffle(FLAG_POOL).slice(0, FLAGS_PER_GAME);

  const cards = [...flags, ...flags].map((code) => ({
    id: uuidv4(),
    code,
    isFlipped: true,
    isLocked: true,
  }));

  return shuffle(cards);
};

export const getCountryName = (code, language) =>
  new Intl.DisplayNames([language], { type: 'region' }).of(code.toUpperCase());

export const storage = {
  get: (key) => localStorage.getItem(key),
  set: (key, value) => localStorage.setItem(key, value),
  remove: (key) => localStorage.removeItem(key),
};

export const getScoreBoard = () => {
  try {
    const scores = JSON.parse(storage.get(CONSTANTS.SCORE_BOARD));

    return Array.isArray(scores) ? scores.sort((a, b) => a.score - b.score) : [];
  } catch {
    return [];
  }
};

export const addToScoreBoard = (user, score) => {
  const scores = getScoreBoard();
  scores.push({ user, score });
  storage.set(CONSTANTS.SCORE_BOARD, JSON.stringify(scores));
};
