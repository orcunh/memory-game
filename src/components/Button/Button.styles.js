import styled from 'styled-components';

import { colors, radius } from '../../theme';

const variants = {
  default: { background: colors.greyButton, color: colors.mutedText },
  primary: { background: colors.primary, color: '#fff' },
  positive: { background: colors.positive, color: '#fff' },
};

const fontSizes = {
  mini: '0.7857rem',
  medium: '1rem',
  large: '1.1429rem',
};

export const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ $fluid }) => ($fluid ? '100%' : 'auto')};
  margin: 0;
  padding: 0.7857em 1.5em;
  border: none;
  border-radius: ${radius};
  font-family: inherit;
  font-size: ${({ $size }) => fontSizes[$size]};
  font-weight: 700;
  line-height: 1em;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  background: ${({ $variant }) => variants[$variant].background};
  color: ${({ $variant }) => variants[$variant].color};

  /* A finger needs a bigger target than a mouse. */
  @media (pointer: coarse) {
    min-height: 44px;
  }

  &:hover,
  &:focus-visible {
    filter: brightness(0.93);
    color: ${({ $variant }) => variants[$variant].color};
  }
`;
