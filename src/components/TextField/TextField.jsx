import { useId } from 'react';

import {
  StyledField,
  StyledHiddenLabel,
  StyledInput,
  StyledErrorText,
} from './TextField.styles';

// A text input with an error message under it. Other props are passed to the <input>.
// label is read by screen readers but is not shown on the screen,
// so also pass a placeholder that tells the user what to type.
export const TextField = ({ id, label, error, ...inputProps }) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <StyledField>
      <StyledHiddenLabel htmlFor={inputId}>{label}</StyledHiddenLabel>
      <StyledInput
        id={inputId}
        $hasError={Boolean(error)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <StyledErrorText id={errorId} role="alert">
          {error}
        </StyledErrorText>
      )}
    </StyledField>
  );
};
