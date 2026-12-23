import styled, { css } from 'styled-components';

import { colors, radius } from '../../theme';

export const StyledCardContainer = styled.button`
  display: block;
  width: 100%;
  aspect-ratio: 5 / 3;
  padding: 0;
  border: none;
  background: none;
  perspective: 600px;
  border-radius: ${radius};
  cursor: pointer;

  &:focus-visible {
    outline: 3px solid ${colors.primary};
    outline-offset: 3px;
  }
`;

export const StyledCard = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
  transform-style: preserve-3d;
  transform-origin: center right;
  transition: transform 1s;

  &.flipped {
    transform: translateX(-100%) rotateY(-180deg);
  }
`;

// top and left: a <button> centers its content, so the <img> would start in the middle.
const side = css`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backface-visibility: hidden;
  border-radius: ${radius};
  object-fit: cover;
`;

export const StyledFront = styled.div`
  ${side}

  background: linear-gradient(
    135deg,
    ${colors.cardPatternLight} 25%,
    ${colors.cardPatternDark} 25%,
    ${colors.cardPatternDark} 50%,
    ${colors.cardPatternLight} 50%,
    ${colors.cardPatternLight} 75%,
    ${colors.cardPatternDark} 75%,
    ${colors.cardPatternDark} 100%
  );
  background-size: 56px 56px;
  border: 1px solid ${colors.cardPatternDark};
`;

export const StyledBack = styled.img`
  ${side}
  border: 1px solid ${colors.border};
  transform: rotateY(180deg);
`;
