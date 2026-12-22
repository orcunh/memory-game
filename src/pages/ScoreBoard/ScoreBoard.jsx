import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import { getScoreBoard } from '../../utils';
import { Button, Message, Table, Title } from '../../components';

import { StyledWrapper, StyledButtons, StyledEmptyCell } from './ScoreBoard.styles';

export const ScoreBoardPage = () => {
  const { t } = useTranslation();
  const [scores] = useState(getScoreBoard);

  return (
    <StyledWrapper>
      <Title size="medium">{t('scoreBoard.title')}</Title>
      <StyledButtons>
        <Button as={Link} to="/" size="mini">
          {t('scoreBoard.playAgain')}
        </Button>
      </StyledButtons>
      <Message>{t('scoreBoard.info')}</Message>

      <Table>
        <thead>
          <tr>
            <th>{t('scoreBoard.user')}</th>
            <th>{t('scoreBoard.score')}</th>
          </tr>
        </thead>

        <tbody>
          {scores.length > 0 ? (
            scores.map(({ user, score }, k) => (
              <tr key={k}>
                <td>{user}</td>
                <td>{score}</td>
              </tr>
            ))
          ) : (
            <tr>
              <StyledEmptyCell colSpan="2">{t('scoreBoard.noScore')}</StyledEmptyCell>
            </tr>
          )}
        </tbody>
      </Table>
    </StyledWrapper>
  );
};
