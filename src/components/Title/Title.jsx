import { StyledTitle } from './Title.styles';

// size: 'large' for a page title, 'medium' for a smaller title.
// Use `as` to choose the HTML tag, for example <Title as="div" size="medium">.
export const Title = ({ size = 'large', ...props }) => (
  <StyledTitle $size={size} {...props} />
);
