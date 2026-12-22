import { useEffect, useId, useRef } from 'react';

import {
  StyledOverlay,
  StyledDialog,
  StyledHeader,
  StyledContent,
  StyledActions,
} from './Modal.styles';

// This dialog is always open. To hide it, do not render it.
export const Modal = ({ title, actions, children }) => {
  const titleId = useId();
  const dialogRef = useRef(null);

  // Move the keyboard focus into the dialog when it opens, so keyboard and
  // screen reader users do not stay on the page behind it.
  useEffect(() => {
    dialogRef.current.focus();
  }, []);

  return (
    <StyledOverlay>
      <StyledDialog
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <StyledHeader id={titleId}>{title}</StyledHeader>
        <StyledContent>{children}</StyledContent>
        <StyledActions>{actions}</StyledActions>
      </StyledDialog>
    </StyledOverlay>
  );
};
