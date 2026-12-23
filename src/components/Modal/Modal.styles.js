import styled, { keyframes } from 'styled-components';

import { colors, radius } from '../../theme';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const StyledOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.85);
  animation: ${fadeIn} 0.3s ease;
`;

export const StyledDialog = styled.div`
  width: 100%;
  max-width: 360px;
  border-radius: ${radius};
  background: ${colors.surface};
  overflow: hidden;

  &:focus {
    outline: none;
  }
`;

export const StyledHeader = styled.h2`
  margin: 0;
  padding: 1.25rem 1.5rem;
  font-size: 1.4286rem;
  border-bottom: 1px solid ${colors.border};
`;

export const StyledContent = styled.div`
  padding: 1.5rem;
  font-size: 1em;
`;

export const StyledActions = styled.div`
  padding: 1rem;
  text-align: right;
  border-top: 1px solid ${colors.border};
  background: ${colors.lightBackground};
`;
