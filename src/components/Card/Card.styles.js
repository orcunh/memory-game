import styled from 'styled-components';

import { colors, radius } from '../../theme';

export const StyledCardContainer = styled.button`
  display: block;
  width: 200px;
  height: 120px;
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

  @media (max-width: 850px) {
    width: 160px;
    height: 100px;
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

// top and left are needed because the card is a <button>. A button centers its
// content, so without them the <img> would start from the middle of the card.
const side = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backfaceVisibility: 'hidden',
  borderRadius: radius,
  objectFit: 'cover',
};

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
