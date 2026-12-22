import styled from 'styled-components';

import { colors, radius } from '../../theme';

export const StyledSelect = styled.select`
  min-width: 100px;
  padding: 0.4em 0.8em;
  border: 1px solid ${colors.border};
  border-radius: ${radius};
  font-family: inherit;
  font-size: 0.8571em;
  color: ${colors.text};
  background: #fff;
  cursor: pointer;
`;
