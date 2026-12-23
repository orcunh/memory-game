import styled from 'styled-components';

import { colors, radius } from '../../theme';

export const StyledTable = styled.table`
  width: 100%;
  margin: 1em 0;
  border: 1px solid ${colors.border};
  border-radius: ${radius};
  border-spacing: 0;
  color: ${colors.text};

  th,
  td {
    padding: 0.7857em;
    text-align: left;
    overflow-wrap: anywhere;
    border-top: 1px solid ${colors.border};
  }

  td + td,
  th + th {
    border-left: 1px solid ${colors.border};
  }

  th {
    border-top: none;
    font-weight: 700;
    background: ${colors.lightBackground};
  }
`;
