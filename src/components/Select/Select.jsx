import { StyledSelect } from './Select.styles';

// A normal HTML <select>, so it works well with the keyboard and on phones.
// options is a list like [{ value: 'en', text: 'English' }].
// label is read by screen readers. Other props are passed to the <select>.
export const Select = ({ options, label, ...props }) => (
  <StyledSelect aria-label={label} {...props}>
    {options.map(({ value, text }) => (
      <option key={value} value={value}>
        {text}
      </option>
    ))}
  </StyledSelect>
);
