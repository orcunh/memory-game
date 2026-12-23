const lightColors = {
  background: '#fff',
  surface: '#fff',
  primary: '#2185d0',
  title: '#2185d0',
  positive: '#21ba45',
  text: 'rgba(0, 0, 0, 0.87)',
  mutedText: 'rgba(0, 0, 0, 0.6)',
  border: 'rgba(34, 36, 38, 0.15)',
  focusBorder: '#85b7d9',
  lightBackground: '#f9fafb',
  messageBackground: '#f8f8f9',
  messageBorder: 'rgba(34, 36, 38, 0.22)',
  greyButton: '#e0e1e2',
  error: '#9f3a38',
  errorBackground: '#fff6f6',
  errorBorder: '#e0b4b4',
  cardPatternLight: '#1fa5ff',
  cardPatternDark: '#1053ff',
};

const darkColors = {
  ...lightColors,
  background: '#18191b',
  surface: '#242629',
  title: '#5eb0ec',
  text: 'rgba(255, 255, 255, 0.9)',
  mutedText: 'rgba(255, 255, 255, 0.75)',
  border: 'rgba(255, 255, 255, 0.18)',
  focusBorder: '#5eb0ec',
  lightBackground: '#2c2f33',
  messageBackground: '#242629',
  messageBorder: 'rgba(255, 255, 255, 0.22)',
  greyButton: '#3b3e43',
  error: '#ff9c99',
  errorBackground: '#3a2323',
  errorBorder: '#8c4a48',
  cardPatternLight: '#1a7fc4',
  cardPatternDark: '#123fb5',
};

const toCssVariables = (palette) =>
  Object.entries(palette)
    .map(([name, value]) => `--color-${name}: ${value};`)
    .join('\n');

export const lightVariables = toCssVariables(lightColors);
export const darkVariables = toCssVariables(darkColors);

// { text: 'var(--color-text)', ... }
export const colors = Object.fromEntries(
  Object.keys(lightColors).map((name) => [name, `var(--color-${name})`])
);

export const radius = '4px';
