import styled from 'styled-components';

import { colors } from '../../theme';

const fontSizes = {
  medium: '1.2857em',
  large: '1.7143rem',
};

export const StyledTitle = styled.h1`
  margin: 0 0 1rem;
  font-size: ${({ $size }) => fontSizes[$size]};
  font-weight: 700;
  line-height: 1.2857em;
  text-align: center;
  overflow-wrap: anywhere;
  color: ${colors.primary};
`;
