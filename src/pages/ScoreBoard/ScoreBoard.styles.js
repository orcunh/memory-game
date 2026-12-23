import styled from 'styled-components';

export const StyledWrapper = styled.div`
  max-width: 432px;
  margin: clamp(24px, 10vh, 100px) auto 0;
  padding: 0 16px;
`;

export const StyledEmptyCell = styled.td`
  && {
    text-align: center;
  }
`;

export const StyledButtons = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 16px;
`;
