import styled, { css } from 'styled-components';

import { colors, radius } from '../../theme';

export const StyledField = styled.div`
  margin-bottom: 1em;
`;

// Hidden on the screen, but screen readers still read it.
export const StyledHiddenLabel = styled.label`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 0.6786em 1em;
  border: 1px solid ${colors.border};
  border-radius: ${radius};
  font-family: inherit;
  font-size: 1rem;
  color: ${colors.text};
  background: ${colors.background};
  outline: none;

  &:focus {
    border-color: ${colors.focusBorder};
  }

  ${({ $hasError }) =>
    $hasError &&
    css`
      border-color: ${colors.errorBorder};
      background: ${colors.errorBackground};
      color: ${colors.error};
    `}
`;

export const StyledErrorText = styled.div`
  margin-top: 0.5em;
  font-size: 0.9em;
  font-weight: 700;
  color: ${colors.error};
`;
