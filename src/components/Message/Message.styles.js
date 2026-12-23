import styled from 'styled-components';

import { colors, radius } from '../../theme';

export const StyledMessage = styled.div`
  margin: 1em 0;
  padding: 1em 1.5em;
  border-radius: ${radius};
  box-shadow: inset 0 0 0 1px ${colors.messageBorder};
  color: ${colors.text};
  background: ${colors.messageBackground};
`;
