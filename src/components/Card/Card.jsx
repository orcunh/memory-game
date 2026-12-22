import { StyledCardContainer, StyledCard, StyledBack, StyledFront } from './Card.styles';

// label is read by screen readers, for example the country name when the card
// is face up, or "Hidden card" when it is face down.
export const Card = ({ code, isFlipped, label, onClick }) => (
  <StyledCardContainer type="button" onClick={onClick} aria-label={label}>
    <StyledCard className={isFlipped ? 'flipped' : ''}>
      <StyledFront />
      <StyledBack
        src={`/flags/${code}.svg`}
        alt=""
        draggable={false}
      />
    </StyledCard>
  </StyledCardContainer>
);
