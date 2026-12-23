import styled from 'styled-components';

import { colors, radius } from '../../theme';

export const StyledPanel = styled.div`
  padding: 1em;
  border: 1px solid ${colors.border};
  border-radius: ${radius};
  box-shadow: 0 1px 2px 0 ${colors.border};
  background: ${colors.surface};
`;
