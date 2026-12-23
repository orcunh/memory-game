import styled from 'styled-components';

// About the height of the title, buttons, language select and page padding.
// If the header gets taller, make this bigger.
const HEADER_HEIGHT = '200px';

// On short screens the page scrolls instead of making the cards smaller.
const MIN_GRID_WIDTH = '320px';

// The widest grid whose 5:3 cards still fit in the height under the header.
const widthForHeight = (unit) =>
  `max(${MIN_GRID_WIDTH}, (100${unit} - ${HEADER_HEIGHT} - 3 * var(--gap)) * 5 / 3 + 3 * var(--gap))`;

export const StyledGame = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  min-height: 100dvh;
  padding: 16px 8px;
`;

export const StyledWrapper = styled.div`
  width: 100%;
  max-width: 848px;
`;

export const StyledGrid = styled.div`
  --gap: 8px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--gap);
  /* dvh leaves out the browser bars on phones. Old browsers skip it and use vh. */
  width: min(100%, ${widthForHeight('vh')});
  width: min(100%, ${widthForHeight('dvh')});
  margin: 0 auto;

  @media (min-width: 700px) {
    --gap: 16px;
  }
`;

export const StyledRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 16px;
`;
