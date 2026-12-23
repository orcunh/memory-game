import styled from 'styled-components';

import { colors, radius } from '../../theme';

export const StyledSelect = styled.select`
  min-width: 100px;
  padding: 0.4em 0.8em;
  border: 1px solid ${colors.border};
  border-radius: ${radius};
  font-family: inherit;
  font-size: 1rem;
  color: ${colors.text};
  background: ${colors.surface};
  cursor: pointer;

  @media (pointer: coarse) {
    min-height: 44px;
  }
`;
