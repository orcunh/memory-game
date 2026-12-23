import { createGlobalStyle } from 'styled-components';

import { colors, lightVariables, darkVariables } from '../../theme';

export const StyledGlobalStyle = createGlobalStyle`
  :root {
    color-scheme: light;
    ${lightVariables}
  }

  @media (prefers-color-scheme: dark) {
    :root {
      color-scheme: dark;
      ${darkVariables}
    }
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    font-size: 14px;
    line-height: 1.4285em;
    color: ${colors.text};
    background: ${colors.background};
  }
`;
