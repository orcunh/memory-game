## Memory Game

Demo: https://stackblitz.com/github/orcunh/memory-game

A flag matching game. Each game uses 8 random flags, and every flag is on two cards.
The score is the number of card flips, so a lower score is better.
The theme (light or dark) follows the browser setting.

### Tech stack

- React 19
- Redux Toolkit
- React Router
- i18next (English and Turkish)
- styled-components
- Formik and Yup
- Vite, Vitest, ESLint and Prettier

### Getting started

You need Node.js 22.22 or newer (see `.nvmrc`).

```bash
nvm use        # optional, if you use nvm
npm install
npm start      # opens the app on http://localhost:3000
```

### Scripts

| Command           | What it does                        |
| ----------------- | ----------------------------------- |
| `npm start`       | Starts the dev server on port 3000. |
| `npm run build`   | Builds the app into `dist/`.        |
| `npm run preview` | Serves the built app from `dist/`.  |
| `npm test`        | Runs the tests with Vitest.         |
| `npm run lint`    | Checks the code with ESLint.        |
| `npm run format`  | Formats the code with Prettier.     |

### Project structure

```
public/flags/      Flag images (SVG). The list of flags is in src/utils/index.js.
src/app/           Redux store and game logic (gameSlice.js)
src/components/    Shared components. Each one has its own folder, for example Card/.
src/locales/       Translations (en.json, tr.json)
src/pages/         Login, Game, ScoreBoard and NotFound pages
src/theme.js       Light and dark colors and other style values
```

### Task details

- Can you develop a 3-page mini-memory game by targeting mobile and desktop browser with React & redux?<br />
- You can determine the UI, game concept and scoring mechanism yourself.<br />
- Attention will be paid to details.<br />

Requirements:<br />

- Page 1 initial page with the game start button and ui.<br />
- Page 2 game page (with card flip animation)<br />
- The 3rd page will show the score and the game cycle will be refreshed by returning to the main menu with a button and resetting the game.<br />

Extras:<br />

- To start the game, select username on the first page and create your scoreboard using these procedures on the last page.<br />
