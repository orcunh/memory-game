import { StyledButton } from './Button.styles';

// variant: 'default', 'primary' or 'positive'
// size: 'mini', 'medium' or 'large'
// fluid: if true, the button is as wide as its parent.
// For a link that looks like a button, use <Button as={Link} to="/">.
// A button does not submit a form unless you pass type="submit".
export const Button = ({
  variant = 'default',
  size = 'medium',
  fluid = false,
  as,
  type,
  ...props
}) => (
  <StyledButton
    as={as}
    type={as ? type : type ?? 'button'}
    $variant={variant}
    $size={size}
    $fluid={fluid}
    {...props}
  />
);
